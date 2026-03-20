import { useGameStore, GamePhase, Role } from '../store/gameStore';
import { getNightActionPrompt, getDayDiscussionPrompt, getVotingPrompt, getSheriffElectionPrompt, getSheriffWithdrawPrompt, getSheriffVotePrompt, getSheriffOrderPrompt, getHunterShootPrompt } from './prompts';
import { generateAgentAction } from '../services/llm';
import { checkWinCondition } from '../utils/gameUtils';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function processDayStart() {
  const store = useGameStore.getState();
  const lang = store.language;
  const alivePlayers = store.players.filter(p => p.isAlive);
  const aliveIds = alivePlayers.map(p => p.id);
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);
  
  let startId = aliveIds[0];
  let isDesc = false;

  const sheriff = store.players.find(p => p.id === store.sheriffId);
  if (sheriff && sheriff.isAlive) {
    store.addLog("👑 警长正在决定今天的发言顺序...");
    if (sheriff.isHuman) {
      const startStr = window.prompt(`👑 你是警长！存活玩家有：${aliveIds.join(', ')}\n请输入从几号玩家开始发言：`);
      const target = Number(startStr);
      if (aliveIds.includes(target)) startId = target;
      isDesc = !window.confirm("顺时针发言请按【确定】(例如1,2,3)\n逆时针发言请按【取消】(例如9,8,7)");
    } else {
      const chatHistory = store.logs.slice(-15).map(l => l.message);
      const prompt = getSheriffOrderPrompt(sheriff.role, sheriff.id, aliveIds, chatHistory, store.gameLedger, sheriff.memory, wolfIds, lang);
      const res = await generateAgentAction<{start_player: number, direction: 'asc'|'desc'}>(prompt, "警长归票顺序（JSON）", sheriff.role);
      if (res?.start_player && aliveIds.includes(res.start_player)) startId = res.start_player;
      if (res?.direction === 'desc') isDesc = true;
    }
  } else {
    startId = aliveIds.sort((a,b)=>a-b)[0];
  }

  let queue = [...aliveIds];
  queue.sort((a,b) => a-b);
  if (isDesc) queue.reverse();
  const startIndex = queue.indexOf(startId);
  if (startIndex !== -1) {
    queue = [...queue.slice(startIndex), ...queue.slice(0, startIndex)];
  }
  
  store.setSpeakingQueue(queue);
  if (store.sheriffId && aliveIds.includes(store.sheriffId)) {
    store.addLog(`📢 警长决定：从 【${startId} 号】 开始，【${isDesc ? '逆' : '顺'}】时针发言！`);
  } else {
    store.addLog(`📢 系统决定：从 【${startId} 号】 开始，顺时针发言！`);
  }
  
  store.setPhase(GamePhase.DAY_DISCUSSION);
}

export async function processNightPhase() {
  const store = useGameStore.getState();
  const lang = store.language;
  store.addLog(`🌙 第 ${store.dayCount} 夜降临，所有人请闭眼...`);
  await delay(2000);

  const alivePlayers = store.players.filter(p => p.isAlive);
  const aliveIds = alivePlayers.map(p => p.id);
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);
  
  const wolves = alivePlayers.filter(p => p.role === Role.WOLF);
  let wolfTarget: number | null = null;
  const humanWolf = wolves.find(p => p.isHuman);
  
  if (humanWolf) {
    const targetStr = window.prompt(`🐺 【你的行动】你是狼人！\n你的狼队友是：${wolfIds.filter(id => id !== humanWolf.id).join(', ')}\n存活玩家：${aliveIds.join(', ')}\n请输入你要暗杀的玩家座号：`);
    const target = Number(targetStr);
    if (aliveIds.includes(target)) wolfTarget = target;
    store.addLog("🐺 狼人阵营已完成暗杀行动。");
  } else if (wolves.length > 0) {
    store.addLog("🐺 狼人 AI 正在秘密推演暗杀目标...");
    const wolfVotes: Record<number, number> = {};
    const promises = wolves.map(async aiWolf => {
      const prompt = getNightActionPrompt('WOLF', aiWolf.id, aliveIds, {}, wolfIds, lang);
      const res = await generateAgentAction<{target: number, reason: string}>(prompt, "决定击杀目标（JSON）", 'WOLF');
      if (res?.target && aliveIds.includes(res.target)) {
        wolfVotes[res.target] = (wolfVotes[res.target] || 0) + 1;
        console.log(`[上帝视角] 🐺 AI狼人 ${aiWolf.id} 号决定击杀 ${res.target} 号，理由：${res.reason}`);
      }
    });
    await Promise.all(promises);
    
    let maxVotes = 0;
    Object.entries(wolfVotes).forEach(([targetStr, votes]) => {
      if (votes > maxVotes) {
        maxVotes = votes;
        wolfTarget = Number(targetStr);
      }
    });
    store.addLog("🐺 狼人阵营已完成暗杀行动。");
  }
  await delay(1000);

  const seer = alivePlayers.find(p => p.role === Role.SEER);
  if (seer && seer.isHuman) {
    const targetStr = window.prompt(`👁️ 【你的行动】你是预言家！\n存活玩家：${aliveIds.join(', ')}\n请输入你要查验的玩家座号：`);
    const target = Number(targetStr);
    if (aliveIds.includes(target)) {
      const targetPlayer = store.players.find(p => p.id === target);
      window.alert(`👁️ 查验结果：【${target} 号】玩家的身份是【${targetPlayer?.role === Role.WOLF ? '狼人' : '好人'}】！`);
    }
    store.addLog("👁️ 预言家已完成查验。");
  } else if (seer && !seer.isHuman) {
    store.addLog("👁️ 预言家 AI 正在查验目标...");
    const prompt = getNightActionPrompt('SEER', seer.id, aliveIds, {}, wolfIds, lang);
    const res = await generateAgentAction<{target: number, reason: string}>(prompt, "决定查验目标（JSON）", 'SEER');
    if (res?.target) {
      const targetPlayer = store.players.find(p => p.id === res.target);
      const isWolf = targetPlayer?.role === Role.WOLF;
      store.addPlayerMemory(seer.id, `昨晚我查验了 ${res.target} 号，他是${isWolf ? '狼人' : '好人'}。`);
      console.log(`[上帝视角] 👁️ AI预言家决定查验 ${res.target} 号，结果：${isWolf ? '狼人' : '好人'}，理由：${res.reason}`);
    }
    store.addLog("👁️ 预言家已完成查验。");
  }
  await delay(1000);

  const witch = alivePlayers.find(p => p.role === Role.WITCH);
  let witchSave: number | null = null;
  let witchPoison: number | null = null;
  
  if (witch && witch.isHuman) {
    if (!store.witchHasUsedSave) {
      const wantSave = window.confirm(`🧪 【你的行动】你是女巫！\n昨晚【${wolfTarget || '没有'}】号玩家被暗杀。\n你要使用解药吗？`);
      if (wantSave) {
        witchSave = wolfTarget;
        store.setWitchUsedSave();
      }
    } else {
      window.alert(`🧪 【你的行动】你是女巫！\n昨晚【${wolfTarget || '没有'}】号玩家被暗杀。\n你的解药已用完。`);
    }

    if (!witchSave && !store.witchHasUsedPoison) {
      const poisonStr = window.prompt(`🧪 你要使用毒药吗？如果用，请输入毒杀的座号 (留空不使用)：\n存活玩家：${aliveIds.join(', ')}`);
      const pTarget = Number(poisonStr);
      if (aliveIds.includes(pTarget)) {
        witchPoison = pTarget;
        store.setWitchUsedPoison();
      }
    }
    store.addLog("🧪 女巫已完成药剂调配。");
  } else if (witch && !witch.isHuman) {
    store.addLog("🧪 女巫 AI 正在决定是否用药...");
    const prompt = getNightActionPrompt('WITCH', witch.id, aliveIds, { killedByWolf: wolfTarget, hasSave: !store.witchHasUsedSave, hasPoison: !store.witchHasUsedPoison }, wolfIds, lang);
    const res = await generateAgentAction<{action: string, target: number | null, reason: string}>(prompt, "决定用药（JSON）", 'WITCH');
    if (res?.action === 'SAVE' && !store.witchHasUsedSave && wolfTarget) {
      witchSave = wolfTarget;
      store.setWitchUsedSave();
    }
    if (res?.action === 'POISON' && !store.witchHasUsedPoison && res.target && aliveIds.includes(res.target)) {
      witchPoison = res.target;
      store.setWitchUsedPoison();
    }
    if (res) console.log(`[上帝视角] 🧪 AI女巫：${res.action} 目标：${res.target}，理由：${res.reason}`);
    store.addLog("🧪 女巫已完成药剂调配。");
  }
  await delay(1000);

  store.addLog("🌅 天亮了！");
  await delay(1500);

  const deadThisNight: number[] = [];
  if (wolfTarget && witchSave !== wolfTarget) deadThisNight.push(wolfTarget);
  if (witchPoison && !deadThisNight.includes(witchPoison)) deadThisNight.push(witchPoison);

  let hunterShotTriggeredByWolf = false;

  if (deadThisNight.length === 0) {
    store.addLog("昨夜是平安夜，没有人死亡。");
    store.addLedgerRecord(`[第 ${store.dayCount} 夜] 死亡: 无(平安夜)`);
  } else {
    deadThisNight.forEach(id => {
       const p = store.players.find(pl => pl.id === id);
       store.killPlayer(id);
       store.addLog(`💀 昨夜，【${id} 号】惨死！`);
       if (p?.role === Role.HUNTER && id === wolfTarget && id !== witchPoison) {
         hunterShotTriggeredByWolf = true;
       }
    });
    store.addLedgerRecord(`[第 ${store.dayCount} 夜] 死亡: ${deadThisNight.join(', ')}号`);
  }

  if (hunterShotTriggeredByWolf && wolfTarget) {
     await processHunterShoot(wolfTarget);
  }

  const finalState = useGameStore.getState();
  const currentAlivePlayers = finalState.players.filter(p => p.isAlive);
  const currentAliveIds = currentAlivePlayers.map(p => p.id);
  const deadIds = finalState.players.filter(p => !p.isAlive).map(p => p.id);
  
  for (const player of currentAlivePlayers) {
    if (!player.isHuman) {
      store.addPlayerMemory(player.id, `[Day ${store.dayCount}] Alive: ${currentAliveIds.join(', ')}. Dead: ${deadIds.join(', ') || 'none'}.`);
    }
  }

  const winState = checkWinCondition(currentAlivePlayers);
  if (winState !== 'NONE') {
    store.addLog(`🎉 游戏结束！${winState === 'WOLVES_WIN' ? '狼人阵营' : '好人阵营'} 获得胜利！`);
    store.setPhase(GamePhase.GAME_OVER);
    return;
  }

  if (store.dayCount === 1) {
    store.setPhase(GamePhase.SHERIFF_ELECTION);
  } else {
    await processDayStart();
  }
}

export async function processSheriffElection(humanRuns: boolean, humanSpeech: string) {
  const store = useGameStore.getState();
  const lang = store.language;
  store.addLog("📢 开始【警长竞选】环节！");
  const alivePlayers = store.players.filter(p => p.isAlive);
  const candidates: number[] = [];
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);

  for (const player of alivePlayers) {
    if (player.isHuman) {
      if (humanRuns) {
        candidates.push(player.id);
        store.addLog(`✋ 【${player.id} 号】(你)上警发言：${humanSpeech}`);
      } else {
        store.addLog(`退水 【${player.id} 号】(你)不上警。`);
      }
      continue;
    }

    store.addLog(`⏳ 等待 ${player.id} 号决定是否上警...`);
    const prompt = getSheriffElectionPrompt(player.role, player.id, alivePlayers.map(p => p.id), store.gameLedger, player.memory, wolfIds, lang);
    const res = await generateAgentAction<{run_for_sheriff: boolean, speech: string, memory_update?: string}>(prompt, "是否上警及发言（JSON）", player.role);
    
    if (res?.memory_update) store.addPlayerMemory(player.id, res.memory_update);

    if (res?.run_for_sheriff) {
      candidates.push(player.id);
      store.addLog(`✋ 【${player.id} 号】上警发言：${res.speech}`);
    } else {
      store.addLog(`退水 【${player.id} 号】不上警。`);
    }
  }

  store.setSheriffCandidates(candidates);
  
  if (candidates.length === 0) {
    store.addLog("无人上警，本局无警长。");
    store.addLedgerRecord(`[竞选] 无人上警`);
    await processDayStart();
  } else if (candidates.length === 1) {
    store.addLog(`仅 ${candidates[0]} 号上警，自动当选警长！`);
    store.setSheriff(candidates[0]);
    store.addLedgerRecord(`[竞选] ${candidates[0]}号自动当选`);
    await processDayStart();
  } else {
    store.setPhase(GamePhase.SHERIFF_WITHDRAW);
  }
}

export async function processSheriffWithdraw(humanWithdraws: boolean) {
  const store = useGameStore.getState();
  const lang = store.language;
  store.addLog("📢 开始【警长退水】环节！候选人可以选择退水。");
  const alivePlayers = store.players.filter(p => p.isAlive);
  const candidates = [...store.sheriffCandidates];
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);
  const chatHistory = store.logs.slice(-30).map(l => l.message);
  
  const withdrawIds: number[] = [];

  const human = alivePlayers.find(p => p.isHuman && candidates.includes(p.id));
  if (human) {
    if (humanWithdraws) {
      withdrawIds.push(human.id);
      store.addLog(`退水 【${human.id} 号】(你)选择退水。`);
    } else {
      store.addLog(`✋ 【${human.id} 号】(你)坚持竞选。`);
    }
  }

  const aiCandidates = alivePlayers.filter(p => !p.isHuman && candidates.includes(p.id));
  for (const player of aiCandidates) {
    store.addLog(`⏳ 等待 ${player.id} 号决定是否退水...`);
    const prompt = getSheriffWithdrawPrompt(player.role, player.id, candidates, chatHistory, store.gameLedger, player.memory, wolfIds, lang);
    const res = await generateAgentAction<{withdraw: boolean, reason: string}>(prompt, "是否退水（JSON）", player.role);
    
    if (res?.withdraw) {
      withdrawIds.push(player.id);
      store.addLog(`退水 【${player.id} 号】选择退水。理由：${res.reason}`);
    } else {
      store.addLog(`✋ 【${player.id} 号】坚持竞选。理由：${res?.reason || '继续竞选'}`);
    }
  }

  const remainingCandidates = candidates.filter(id => !withdrawIds.includes(id));
  store.setSheriffCandidates(remainingCandidates);

  if (remainingCandidates.length === 0) {
    store.addLog("所有候选人都退水了，本局无警长。");
    store.addLedgerRecord(`[退水] 所有人退水，无警长`);
    await processDayStart();
  } else if (remainingCandidates.length === 1) {
    store.addLog(`仅 ${remainingCandidates[0]} 号还在竞选，自动当选警长！`);
    store.setSheriff(remainingCandidates[0]);
    store.addLedgerRecord(`[退水] ${remainingCandidates[0]}号自动当选`);
    await processDayStart();
  } else {
    store.addLog(`剩余候选人：${remainingCandidates.join(', ')}号。进入投票环节！`);
    store.setPhase(GamePhase.SHERIFF_VOTE);
  }
}

export async function processSheriffVote(humanVote: number) {
  const store = useGameStore.getState();
  const lang = store.language;
  store.addLog("🗳️ 开始警长投票！");
  const alivePlayers = store.players.filter(p => p.isAlive);
  const candidates = store.sheriffCandidates;
  const voters = alivePlayers.filter(p => !candidates.includes(p.id));
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);

  const votes: Record<number, number> = {};
  const chatHistory = store.logs.slice(-30).map(l => l.message);

  const humanVoter = voters.find(p => p.isHuman);
  if (humanVoter) votes[humanVoter.id] = humanVote;

  const votePromises = voters.filter(p => !p.isHuman).map(async (voter) => {
    const prompt = getSheriffVotePrompt(voter.role, voter.id, candidates, chatHistory, store.gameLedger, voter.memory, wolfIds, lang);
    const res = await generateAgentAction<{vote_for: number, memory_update?: string}>(prompt, "警长投票（JSON）", voter.role);
    if (res?.memory_update) store.addPlayerMemory(voter.id, res.memory_update);
    if (res?.vote_for && candidates.includes(res.vote_for)) votes[voter.id] = res.vote_for;
    else votes[voter.id] = 0;
  });

  await Promise.all(votePromises);

  const tally: Record<number, number> = {};
  let maxVotes = 0;
  let electedId: number | null = null;
  let isTie = false;
  let voteLog = "";

  Object.entries(votes).forEach(([voter, target]) => {
    if (target === 0) return;
    tally[target] = (tally[target] || 0) + 1;
    if (tally[target] > maxVotes) {
      maxVotes = tally[target];
      electedId = target;
      isTie = false;
    } else if (tally[target] === maxVotes) {
      isTie = true;
    }
    store.addLog(`👉 ${voter}号 投给 ${target}号`);
    voteLog += `${voter}->${target} `;
  });

  if (electedId === null || maxVotes === 0 || isTie) {
    store.addLog("🕊️ 警徽流失。");
    store.addLedgerRecord(`[竞选投票] 警徽流失。票型: ${voteLog || '弃票'}`);
  } else {
    store.setSheriff(electedId);
    store.addLog(`🌟 恭喜【${electedId} 号】当选警长！(1.5票)`);
    store.addLedgerRecord(`[竞选投票] 警长: ${electedId}号。票型: ${voteLog}`);
  }
  
  await processDayStart();
}

export function processHumanSpeech(text: string) {
  const store = useGameStore.getState();
  const human = store.players.find(p => p.isHuman);
  if (human && human.isAlive) store.addLog(`🗣️ 【${human.id} 号】(你)发言：${text}`);
}

export async function processAiSpeech(playerId: number) {
  const store = useGameStore.getState();
  const lang = store.language;
  const player = store.players.find(p => p.id === playerId);
  if (!player || !player.isAlive || player.isHuman) return;

  const aliveIds = store.players.filter(p => p.isAlive).map(p => p.id);
  const chatHistory = store.logs.slice(-15).map(l => l.message);
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);

  store.addLog(`⏳ 等待 ${playerId} 号发言...`);
  const prompt = getDayDiscussionPrompt(player.role, player.id, aliveIds, chatHistory, store.gameLedger, player.memory, wolfIds, lang);
  const res = await generateAgentAction<{speech: string, memory_update?: string}>(prompt, "白天发言（JSON）", player.role);
  
  if (res?.memory_update) store.addPlayerMemory(playerId, res.memory_update);
  if (res?.speech) store.addLog(`🗣️ 【${playerId} 号】发言：${res.speech}`);
  else store.addLog(`🗣️ 【${playerId} 号】发言：过！`);
}

export async function processVotingPhase(humanVote: number) {
  const store = useGameStore.getState();
  const lang = store.language;
  store.addLog("⚖️ 进入公投阶段！(警长算1.5票)");
  
  const alivePlayers = store.players.filter(p => p.isAlive);
  const aliveIds = alivePlayers.map(p => p.id);
  const chatHistory = store.logs.slice(-15).map(l => l.message);
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);
  const votes: Record<number, number> = {};

  const human = alivePlayers.find(p => p.isHuman);
  if (human) votes[human.id] = humanVote;

  const votePromises = alivePlayers.filter(p => !p.isHuman).map(async (aiPlayer) => {
    const prompt = getVotingPrompt(aiPlayer.role, aiPlayer.id, aliveIds, chatHistory, store.gameLedger, aiPlayer.memory, wolfIds, lang);
    const res = await generateAgentAction<{vote_for: number, memory_update?: string}>(prompt, "出局投票（JSON）", aiPlayer.role);
    if (res?.memory_update) store.addPlayerMemory(aiPlayer.id, res.memory_update);
    if (res?.vote_for && aliveIds.includes(res.vote_for)) votes[aiPlayer.id] = res.vote_for;
    else votes[aiPlayer.id] = 0;
  });

  await Promise.all(votePromises);

  const tally: Record<number, number> = {};
  let maxVotes = 0;
  let exiledId: number | null = null;
  let isTie = false;
  let voteLog = "";

  Object.entries(votes).forEach(([voter, target]) => {
    if (target === 0) return;
    const voteWeight = parseInt(voter) === store.sheriffId ? 1.5 : 1;
    tally[target] = (tally[target] || 0) + voteWeight;
    
    if (tally[target] > maxVotes) {
      maxVotes = tally[target];
      exiledId = target;
      isTie = false;
    } else if (tally[target] === maxVotes) {
      isTie = true;
    }
    store.addLog(`👉 ${voter}号 投给 ${target}号 (计${voteWeight}票)`);
    voteLog += `${voter}->${target} `;
  });

  if (exiledId === null || maxVotes === 0 || isTie) {
    store.addLog(isTie ? "⚖️ 票数平局，无人出局。" : "🕊️ 弃票，无人出局。");
    store.addLedgerRecord(`[第${store.dayCount}天公投] 无人出局。票型: ${voteLog || '弃票'}`);
  } else {
    const exiledPlayer = store.players.find(p => p.id === exiledId);
    store.killPlayer(exiledId);
    store.addLog(`🔥 【${exiledId} 号】被公投出局！`);
    store.addLedgerRecord(`[第${store.dayCount}天公投] 出局:${exiledId}号。票型:${voteLog}`);
    
    if (exiledPlayer?.role === Role.HUNTER) {
      await processHunterShoot(exiledId);
    }
  }

  const finalState = useGameStore.getState();
  const winState = checkWinCondition(finalState.players.filter(p => p.isAlive));
  if (winState !== 'NONE') {
    store.addLog(`🎉 游戏结束！${winState === 'WOLVES_WIN' ? '狼人阵营' : '好人阵营'} 获得胜利！`);
    store.setPhase(GamePhase.GAME_OVER);
    return;
  }

  const currentAlivePlayers = finalState.players.filter(p => p.isAlive);
  const currentAliveIds = currentAlivePlayers.map(p => p.id);
  const deadIds = finalState.players.filter(p => !p.isAlive).map(p => p.id);
  
  for (const player of currentAlivePlayers) {
    if (!player.isHuman) {
      store.addPlayerMemory(player.id, `[Day ${store.dayCount} end] Alive: ${currentAliveIds.join(', ')}. Dead: ${deadIds.join(', ') || 'none'}.`);
    }
  }

  store.incrementDay();
  store.setPhase(GamePhase.NIGHT);
}

export async function processHunterShoot(hunterId: number) {
  const store = useGameStore.getState();
  const lang = store.language;
  const hunter = store.players.find(p => p.id === hunterId);
  if (!hunter) return;

  const alivePlayers = store.players.filter(p => p.isAlive);
  const aliveIds = alivePlayers.map(p => p.id);
  const wolfIds = store.players.filter(p => p.role === Role.WOLF).map(p => p.id);

  if (hunter.isHuman) {
    const targetStr = window.prompt(`🏹 【你的行动】你是猎人！你已经阵亡，可以开枪带走一个人。你要带走谁？(输入座号，留空或0放弃)`);
    const target = Number(targetStr);
    if (target && aliveIds.includes(target)) {
      store.addLog(`💥 砰！猎人 【${hunterId} 号】 开枪带走了 【${target} 号】！`);
      store.addLedgerRecord(`[猎人开枪] ${hunterId}号带走${target}号`);
      store.killPlayer(target);
    } else {
      store.addLog(`🏹 猎人 【${hunterId} 号】 倒地，没有开枪。`);
    }
  } else {
    store.addLog(`⏳ 等待猎人 【${hunterId} 号】 决定是否开枪...`);
    const prompt = getHunterShootPrompt(hunter.role, hunter.id, aliveIds, store.gameLedger, hunter.memory, wolfIds, lang);
    const res = await generateAgentAction<{target: number, reason: string}>(prompt, "猎人开枪（JSON）", hunter.role);
    
    if (res?.target && aliveIds.includes(res.target)) {
      store.addLog(`💥 砰！猎人 【${hunterId} 号】 开枪带走了 【${res.target} 号】！`);
      store.addLedgerRecord(`[猎人开枪] ${hunterId}号带走${res.target}号`);
      store.killPlayer(res.target);
    } else {
      store.addLog(`🏹 猎人 【${hunterId} 号】 倒地，没有开枪。`);
    }
  }
}

