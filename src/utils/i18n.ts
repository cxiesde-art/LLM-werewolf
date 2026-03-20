import { Language } from '../store/gameStore';

type TranslationKeys = {
  // Game title and common
  gameTitle: string;
  waitingToStart: string;
  
  // Phases
  nightPhase: string;
  sheriffElection: string;
  sheriffWithdraw: string;
  sheriffVote: string;
  dayDiscussion: string;
  votingPhase: string;
  gameOver: string;
  
  // Roles
  wolf: string;
  seer: string;
  witch: string;
  hunter: string;
  villager: string;
  
  // Lobby
  ninePlayerStandard: string;
  playerConfig: string;
  myRole: string;
  randomRole: string;
  wolfRole: string;
  seerRole: string;
  witchRole: string;
  hunterRole: string;
  villagerRole: string;
  startGame: string;
  
  // Night phase
  nightStart: string;
  nightSettlement: string;
  
  // Sheriff election
  sheriffElectionStart: string;
  runForSheriff: string;
  electionSpeech: string;
  submitSpeech: string;
  skipElection: string;
  
  // Sheriff withdraw
  withdrawPhaseStart: string;
  withdrawDescription: string;
  withdraw: string;
  stayInRace: string;
  waitingForCandidates: string;
  stayAndSettle: string;
  
  // Sheriff vote
  sheriffVoteStart: string;
  selectVoteTarget: string;
  abstain: string;
  youAreCandidate: string;
  waitingForVotes: string;
  settleVotes: string;
  
  // Day discussion
  yourSpeech: string;
  speechPlaceholder: string;
  confirmSpeech: string;
  skipSpeech: string;
  callAiSpeech: string;
  allFinished: string;
  enterVoting: string;
  
  // Voting
  votingStart: string;
  selectExileTarget: string;
  votingReason: string;
  lockVote: string;
  abstainVote: string;
  
  // Results
  sheriffDecide: string;
  clockwise: string;
  counterClockwise: string;
  systemDecide: string;
  noSheriff: string;
  autoElected: string;
  enterVotePhase: string;
  
  // Night results
  peacefulNight: string;
  playerDied: string;
  
  // Voting results
  voteFor: string;
  badgeLost: string;
  sheriffElected: string;
  playerExiled: string;
  noOneOut: string;
  
  // Hunter
  hunterShoot: string;
  hunterDied: string;
  
  // Game over
  gameEnd: string;
  wolvesWin: string;
  villagersWin: string;
  playAgain: string;
  
  // Dead player
  youAreDead: string;
  spectatorMode: string;
  
  // GM panel
  gameProgressGM: string;
  settleNight: string;
  skipElectionGM: string;
  aiSettleElection: string;
  settleWithdraw: string;
  settleSheriffVote: string;
  settleVoting: string;
  
  // Settings
  settings: string;
  
  // Language
  language: string;
  chinese: string;
  english: string;
  korean: string;
};

const translations: Record<Language, TranslationKeys> = {
  zh: {
    gameTitle: 'AI 狼人杀',
    waitingToStart: '等待开始',
    
    nightPhase: '天黑请闭眼',
    sheriffElection: '警长竞选发言',
    sheriffWithdraw: '警长退水环节',
    sheriffVote: '警长投票环节',
    dayDiscussion: '白天发言阶段',
    votingPhase: '公投出局阶段',
    gameOver: '游戏结束',
    
    wolf: '狼人',
    seer: '预言家',
    witch: '女巫',
    hunter: '猎人',
    villager: '平民',
    
    ninePlayerStandard: '九人标准局 (千人千面升级版)',
    playerConfig: '玩家配置：3狼、1预、1女、1猎、3平民。',
    myRole: '我的身份:',
    randomRole: '🎲 随机分配身份',
    wolfRole: '🐺 狼人 (体验隐蔽与欺骗)',
    seerRole: '👁️ 预言家 (带领好人走向胜利)',
    witchRole: '🧪 女巫 (掌握生杀大权)',
    hunterRole: '🏹 猎人 (强势的一枪)',
    villagerRole: '👨‍🌾 平民 (享受纯粹的推理)',
    startGame: '立刻开局',
    
    nightStart: '🌙 第 %day% 夜降临，所有人请闭眼...',
    nightSettlement: '结算夜晚 AI 行动',
    
    sheriffElectionStart: '📢 开始【警长竞选】环节！',
    runForSheriff: '我要上警竞选',
    electionSpeech: '请输入您的竞选发言...',
    submitSpeech: '发送竞选宣言并进入AI结算',
    skipElection: '退水并让AI进行竞选',
    
    withdrawPhaseStart: '📢 开始【警长退水】环节！候选人可以选择退水。',
    withdrawDescription: '您是候选人之一。现在可以选择退水（放弃竞选），退水后可以投票给其他候选人。',
    withdraw: '退水',
    stayInRace: '坚持竞选',
    waitingForCandidates: '⏳ 等待候选人决定是否退水... 您不是候选人，请等待。',
    stayAndSettle: '坚持竞选并由 AI 结算退水',
    
    sheriffVoteStart: '🗳️ 开始警长投票！',
    selectVoteTarget: '🎯 选择您的投票目标：',
    abstain: '弃票',
    youAreCandidate: '🛡️ 您是警长竞选人，本轮无法投票。请等待其他玩家投票。',
    waitingForVotes: '结算其他人的投票结果',
    settleVotes: '由 AI 结算全场警长投票',
    
    yourSpeech: '🎤 您的发言',
    speechPlaceholder: '在这里打字，或点击右侧麦克风语音输入...',
    confirmSpeech: '确认发送发言',
    skipSpeech: '跳过我的发言',
    callAiSpeech: '呼叫 【%id% 号 AI】 发言',
    allFinished: '所有人发言完毕，进入公投',
    enterVoting: '弃票并由 AI 结算公投',
    
    votingStart: '⚖️ 进入公投阶段！(警长算1.5票)',
    selectExileTarget: '🎯 选择您的投票目标：',
    votingReason: '(选填) 投票理由，可语音输入...',
    lockVote: '锁定选票并结算全体AI票数',
    abstainVote: '全权由 AI 结算公投',
    
    sheriffDecide: '👑 警长正在决定今天的发言顺序...',
    clockwise: '顺时针发言请按【确定】(例如1,2,3)',
    counterClockwise: '逆时针发言请按【取消】(例如9,8,7)',
    systemDecide: '📢 系统决定：从 【%id% 号】 开始，顺时针发言！',
    noSheriff: '无人上警，本局无警长。',
    autoElected: '仅 %id% 号上警，自动当选警长！',
    enterVotePhase: '剩余候选人：%candidates%号。进入投票环节！',
    
    peacefulNight: '昨夜是平安夜，没有人死亡。',
    playerDied: '💀 昨夜，【%id% 号】惨死！',
    
    voteFor: '👉 %voter%号 投给 %target%号',
    badgeLost: '🕊️ 警徽流失。',
    sheriffElected: '🌟 恭喜【%id% 号】当选警长！(1.5票)',
    playerExiled: '🔥 【%id% 号】被公投出局！',
    noOneOut: '⚖️ 票数平局，无人出局。',
    
    hunterShoot: '🏹 【你的行动】你是猎人！你已经阵亡，可以开枪带走一个人。你要带走谁？(输入座号，留空或0放弃)',
    hunterDied: '💥 砰！猎人 【%hunter% 号】 开枪带走了 【%target% 号】！',
    
    gameEnd: '🎉 游戏结束！',
    wolvesWin: '狼人阵营',
    villagersWin: '好人阵营',
    playAgain: '再来一局',
    
    youAreDead: '您已阵亡，目前处于上帝观战模式。',
    spectatorMode: '上帝观战模式',
    
    gameProgressGM: '游戏进程推进器 (GM)',
    settleNight: '结算夜晚 AI 行动',
    skipElectionGM: '弃权竞选并由 AI 结算',
    aiSettleElection: '全权由 AI 结算警长竞选',
    settleWithdraw: '全权由 AI 结算警长退水',
    settleSheriffVote: '由 AI 结算全场警长投票',
    settleVoting: '弃票并由 AI 结算公投',
    
    settings: '设置',
    
    language: '语言',
    chinese: '中文',
    english: 'English',
    korean: '한국어',
  },
  
  en: {
    gameTitle: 'AI Werewolf',
    waitingToStart: 'Waiting to Start',
    
    nightPhase: 'Night Falls',
    sheriffElection: 'Sheriff Election Speech',
    sheriffWithdraw: 'Sheriff Withdrawal Phase',
    sheriffVote: 'Sheriff Vote',
    dayDiscussion: 'Day Discussion',
    votingPhase: 'Voting Phase',
    gameOver: 'Game Over',
    
    wolf: 'Werewolf',
    seer: 'Seer',
    witch: 'Witch',
    hunter: 'Hunter',
    villager: 'Villager',
    
    ninePlayerStandard: '9-Player Standard (Enhanced Edition)',
    playerConfig: 'Config: 3 Wolves, 1 Seer, 1 Witch, 1 Hunter, 3 Villagers.',
    myRole: 'My Role:',
    randomRole: '🎲 Random Role',
    wolfRole: '🐺 Werewolf (Stealth & Deception)',
    seerRole: '👁️ Seer (Lead Village to Victory)',
    witchRole: '🧪 Witch (Power of Life & Death)',
    hunterRole: '🏹 Hunter (Powerful Shot)',
    villagerRole: '👨‍🌾 Villager (Pure Deduction)',
    startGame: 'Start Game',
    
    nightStart: '🌙 Night %day% begins, everyone close your eyes...',
    nightSettlement: 'Settle Night AI Actions',
    
    sheriffElectionStart: '📢 Sheriff Election begins!',
    runForSheriff: 'Run for Sheriff',
    electionSpeech: 'Enter your campaign speech...',
    submitSpeech: 'Submit Speech & AI Settlement',
    skipElection: 'Withdraw & Let AI Handle Election',
    
    withdrawPhaseStart: '📢 Sheriff Withdrawal Phase begins! Candidates can withdraw.',
    withdrawDescription: 'You are a candidate. You can withdraw now to vote for someone else.',
    withdraw: 'Withdraw',
    stayInRace: 'Stay in Race',
    waitingForCandidates: '⏳ Waiting for candidates to decide... You are not a candidate.',
    stayAndSettle: 'Stay & Let AI Settle Withdrawal',
    
    sheriffVoteStart: '🗳️ Sheriff Vote begins!',
    selectVoteTarget: '🎯 Select your vote:',
    abstain: 'Abstain',
    youAreCandidate: '🛡️ You are a candidate, cannot vote. Wait for others.',
    waitingForVotes: 'Settle Other Votes',
    settleVotes: 'Let AI Settle Sheriff Votes',
    
    yourSpeech: '🎤 Your Speech',
    speechPlaceholder: 'Type here or use voice input...',
    confirmSpeech: 'Confirm Speech',
    skipSpeech: 'Skip My Speech',
    callAiSpeech: 'Call Player %id% AI to Speak',
    allFinished: 'All Finished, Enter Voting',
    enterVoting: 'Abstain & AI Settle Voting',
    
    votingStart: '⚖️ Voting Phase! (Sheriff = 1.5 votes)',
    selectExileTarget: '🎯 Select who to exile:',
    votingReason: '(Optional) Voting reason...',
    lockVote: 'Lock Vote & Settle All AI Votes',
    abstainVote: 'Let AI Settle Voting',
    
    sheriffDecide: '👑 Sheriff deciding speaking order...',
    clockwise: 'Press OK for Clockwise (1,2,3)',
    counterClockwise: 'Press Cancel for Counter-clockwise (9,8,7)',
    systemDecide: '📢 System: Starting from Player %id%, clockwise!',
    noSheriff: 'No one ran, no sheriff this game.',
    autoElected: 'Only Player %id% ran, auto-elected sheriff!',
    enterVotePhase: 'Remaining candidates: %candidates%. Entering vote phase!',
    
    peacefulNight: 'Peaceful night, no one died.',
    playerDied: '💀 Last night, Player %id% died!',
    
    voteFor: '👉 Player %voter% voted for %target%',
    badgeLost: '🕊️ Sheriff badge lost.',
    sheriffElected: '🌟 Player %id% elected Sheriff! (1.5 votes)',
    playerExiled: '🔥 Player %id% was exiled!',
    noOneOut: '⚖️ Tie vote, no one exiled.',
    
    hunterShoot: '🏹 You are the Hunter! You died. Shoot someone? (Enter number, 0 to skip)',
    hunterDied: '💥 Bang! Hunter %hunter% shot Player %target%!',
    
    gameEnd: '🎉 Game Over!',
    wolvesWin: 'Werewolf Team',
    villagersWin: 'Village Team',
    playAgain: 'Play Again',
    
    youAreDead: 'You are dead. Spectator mode.',
    spectatorMode: 'Spectator Mode',
    
    gameProgressGM: 'Game Progress (GM)',
    settleNight: 'Settle Night AI',
    skipElectionGM: 'Skip Election & AI Settle',
    aiSettleElection: 'Full AI Sheriff Election',
    settleWithdraw: 'Full AI Withdrawal Settlement',
    settleSheriffVote: 'AI Settle Sheriff Vote',
    settleVoting: 'Abstain & AI Settle Voting',
    
    settings: 'Settings',
    
    language: 'Language',
    chinese: '中文',
    english: 'English',
    korean: '한국어',
  },
  
  ko: {
    gameTitle: 'AI 늑대인간',
    waitingToStart: '시작 대기 중',
    
    nightPhase: '밤이 되었습니다',
    sheriffElection: '보안관 선거 연설',
    sheriffWithdraw: '보안관 사퇴 단계',
    sheriffVote: '보안관 투표',
    dayDiscussion: '낮 토론',
    votingPhase: '투표 단계',
    gameOver: '게임 종료',
    
    wolf: '늑대인간',
    seer: '예언자',
    witch: '마녀',
    hunter: '사냥꾼',
    villager: '마을사람',
    
    ninePlayerStandard: '9인 표준 게임 (향상판)',
    playerConfig: '구성: 늑대 3, 예언자 1, 마녀 1, 사냥꾼 1, 마을사람 3.',
    myRole: '내 역할:',
    randomRole: '🎲 랜덤 역할',
    wolfRole: '🐺 늑대인간 (은신과 기만)',
    seerRole: '👁️ 예언자 (마을 승리 이끌기)',
    witchRole: '🧪 마녀 (생사의 권능)',
    hunterRole: '🏹 사냥꾼 (강력한 한 발)',
    villagerRole: '👨‍🌾 마을사람 (순수 추리)',
    startGame: '게임 시작',
    
    nightStart: '🌙 %day%번째 밤, 모두 눈을 감으세요...',
    nightSettlement: '밤 AI 행동 정산',
    
    sheriffElectionStart: '📢 보안관 선거 시작!',
    runForSheriff: '보안관 출마',
    electionSpeech: '선거 연설을 입력하세요...',
    submitSpeech: '연설 제출 및 AI 정산',
    skipElection: '사퇴 및 AI 선거 처리',
    
    withdrawPhaseStart: '📢 보안관 사퇴 단계 시작! 후보자가 사퇴할 수 있습니다.',
    withdrawDescription: '후보자입니다. 사퇴하여 다른 사람에게 투표할 수 있습니다.',
    withdraw: '사퇴',
    stayInRace: '출마 유지',
    waitingForCandidates: '⏳ 후보자 결정 대기 중... 후보자가 아닙니다.',
    stayAndSettle: '유지 및 AI 사퇴 정산',
    
    sheriffVoteStart: '🗳️ 보안관 투표 시작!',
    selectVoteTarget: '🎯 투표 대상 선택:',
    abstain: '기권',
    youAreCandidate: '🛡️ 후보자는 투표할 수 없습니다.',
    waitingForVotes: '다른 투표 정산',
    settleVotes: 'AI 보안관 투표 정산',
    
    yourSpeech: '🎤 발언',
    speechPlaceholder: '여기에 입력하거나 음성 입력...',
    confirmSpeech: '발언 확인',
    skipSpeech: '발언 건너뛰기',
    callAiSpeech: '%id%번 AI 호출',
    allFinished: '모두 완료, 투표로',
    enterVoting: '기권 및 AI 투표 정산',
    
    votingStart: '⚖️ 투표 단계! (보안관 = 1.5표)',
    selectExileTarget: '🎯 추방 대상 선택:',
    votingReason: '(선택) 투표 이유...',
    lockVote: '투표 확정 및 AI 정산',
    abstainVote: 'AI 투표 정산',
    
    sheriffDecide: '👑 보안관 발언 순서 결정 중...',
    clockwise: '확인: 시계방향 (1,2,3)',
    counterClockwise: '취소: 반시계방향 (9,8,7)',
    systemDecide: '📢 시스템: %id%번부터 시계방향!',
    noSheriff: '출마자 없음, 보안관 없음.',
    autoElected: '%id%번만 출마, 자동 당선!',
    enterVotePhase: '남은 후보: %candidates%번. 투표 단계!',
    
    peacefulNight: '평화로운 밤, 사망자 없음.',
    playerDied: '💀 지난 밤, %id%번 사망!',
    
    voteFor: '👉 %voter%번이 %target%번에게 투표',
    badgeLost: '🕊️ 보안관 배지 상실.',
    sheriffElected: '🌟 %id%번 보안관 당선! (1.5표)',
    playerExiled: '🔥 %id%번 추방!',
    noOneOut: '⚖️ 동점, 아무도 추방 안됨.',
    
    hunterShoot: '🏹 사냥꾼입니다! 사망. 누구를 쏘시겠습니까? (번호 입력, 0은 취소)',
    hunterDied: '💥 총성! 사냥꾼 %hunter%번이 %target%번 사살!',
    
    gameEnd: '🎉 게임 종료!',
    wolvesWin: '늑대팀',
    villagersWin: '마을팀',
    playAgain: '다시 플레이',
    
    youAreDead: '사망하셨습니다. 관전 모드.',
    spectatorMode: '관전 모드',
    
    gameProgressGM: '게임 진행 (GM)',
    settleNight: '밤 AI 정산',
    skipElectionGM: '선거 건너뛰기 & AI 정산',
    aiSettleElection: 'AI 보안관 선거',
    settleWithdraw: 'AI 사퇴 정산',
    settleSheriffVote: 'AI 보안관 투표 정산',
    settleVoting: '기권 & AI 투표 정산',
    
    settings: '설정',
    
    language: '언어',
    chinese: '中文',
    english: 'English',
    korean: '한국어',
  },
};

export function t(key: keyof TranslationKeys, lang: Language, params?: Record<string, string>): string {
  let text = translations[lang][key] || translations['zh'][key] || key;
  
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(`%${k}%`, v);
    });
  }
  
  return text;
}

export function getLanguageLabel(lang: Language): string {
  const labels: Record<Language, string> = {
    zh: '中文',
    en: 'English',
    ko: '한국어',
  };
  return labels[lang];
}
