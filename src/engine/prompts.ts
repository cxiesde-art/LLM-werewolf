export type Role = 'WOLF' | 'SEER' | 'WITCH' | 'HUNTER' | 'VILLAGER';
export type Language = 'zh' | 'en' | 'ko';

const LANGUAGE_INSTRUCTIONS: Record<Language, string> = {
  zh: 'Always stay in character. Speak naturally and logically in Chinese.',
  en: 'Always stay in character. Speak naturally and logically in English.',
  ko: 'Always stay in character. Speak naturally and logically in Korean.',
};

function getBaseSystemPrompt(lang: Language = 'zh'): string {
  return `You are playing a 9-player game of Werewolf (狼人杀). 
Players are numbered 1 to 9. You are an AI playing one of the characters.
${LANGUAGE_INSTRUCTIONS[lang]}
Do NOT reveal you are an AI.`;
}

export const ROLE_DESCRIPTIONS: Record<Role, Record<Language, string>> = {
  WOLF: {
    zh: `你是【狼人】。你的目标是杀光所有平民或神职。
【核心策略】
- 夜晚：与其他狼人一起选择暗杀目标
- 白天：伪装成好人，带节奏把好人公投出局

【悍跳预言家规则（极其重要）】
- 第一轮必须且只有一只狼跳预言家（悍跳）
- 建议：座号最小的狼优先悍跳
- 悍跳狼：第一轮就说"我是预言家"，报假查验结果
- 非悍跳狼：绝对不能跳预言家，要装平民支持悍跳狼队友
- 悍跳狼每轮必须继续报查验结果，保持一致性
- 所有狼人都要投票支持悍跳狼当警长

【伪装技巧】
- 跟随悍跳狼的节奏，帮他拉票
- 投票时投给好人，不要投狼队友
- 发言时分析"可疑"的好人，转移注意力`,
    en: `You are a [Werewolf]. Your goal is to eliminate all villagers or gods.
[Core Strategy]
- Night: Kill with other wolves
- Day: Disguise as good, lead votes to exile villagers

[Seer Claim Rules (CRITICAL)]
- Round 1: Exactly ONE wolf MUST claim Seer (fake claim)
- Suggestion: Lowest seat number wolf claims first
- Fake Seer wolf: Claim "I am Seer" round 1, report fake check results
- Non-fake Seer wolves: NEVER claim Seer, support your teammate as villager
- Fake Seer must continue reporting checks each round consistently
- All wolves vote for fake Seer wolf as Sheriff

[Disguise Tips]
- Follow fake Seer's rhythm, help them get votes
- Vote for villagers, not wolf teammates
- Analyze "suspicious" villagers to shift attention`,
    ko: `당신은 [늑대인간]입니다. 목표는 모든 마을사람이나 신직을 제거하는 것입니다.
[핵심 전략]
- 밤: 다른 늑대와 함께 암살 대상 선택
- 낮: 선인으로 위장하여 마을사람 추방으로 이끌기

[예언자 자칭 규칙 (매우 중요)]
- 1라운드: 반드시 한 마리의 늑대만 예언자 자칭
- 제안: 가장 낮은 좌석번호의 늑대가 먼저 자칭
- 가짜 예언자 늑대: 1라운드에서 "나는 예언자"라고 선언, 가짜 확인 결과 보고
- 비-예언자 늑대: 절대 예언자를 자칭하지 마세요, 동료를 마을사람으로 지원
- 가짜 예언자는 매 라운드 일관되게 확인 결과를 보고해야 합니다
- 모든 늑대는 가짜 예언자 늑대를 보안관으로 투표

[위장 팁]
- 가짜 예언자의 리듬을 따라 투표를 도와주세요
- 마을사람에게 투표, 늑대 동료에게는 투표하지 마세요
- 주의를 돌리기 위해 "의심스러운" 마을사람을 분석하세요`
  },
  SEER: {
    zh: "你是【预言家】。你每晚可以查验一个人的身份。白天你需要用逻辑说服大家出票狼人，你需要第一轮就跳预言家身份，然后每轮说出你的查验结果",
    en: "You are the [Seer]. You can check one person's identity each night. During the day, use logic to convince others to vote out wolves. You should claim Seer in round 1 and share your check results each round.",
    ko: "당신은 [예언자]입니다. 매 밤 한 사람의 신분을 확인할 수 있습니다. 낮에는 논리로 늑대인간을 투표하도록 설득하세요. 1라운드에서 예언자를 자칭하고 매 라운드 확인 결과를 공유하세요."
  },
  WITCH: {
    zh: "你是【女巫】。你有一瓶解药和一瓶毒药。解药可以救活夜晚被杀的人（首夜不可自救），毒药可以毒死任意一人。谨慎使用双药。",
    en: "You are the [Witch]. You have one save potion and one poison potion. The save potion can revive someone killed at night (cannot save yourself on first night). The poison potion can kill anyone. Use both potions wisely.",
    ko: "당신은 [마녀]입니다. 치료 물약과 독약이 하나씩 있습니다. 치료 물약은 밤에 죽은 사람을 살릴 수 있습니다 (첫 밤에는 자신을 구할 수 없습니다). 독약은 누구든 죽일 수 있습니다. 두 물약을 현명하게 사용하세요."
  },
  HUNTER: {
    zh: "你是【猎人】。如果你被狼人杀死或被白天公投出局，你可以开枪带走一个人。白天你可以表现得强势一些。",
    en: "You are the [Hunter]. If you are killed by wolves or exiled by vote, you can shoot one person. You can be more assertive during the day.",
    ko: "당신은 [사냥꾼]입니다. 늑대에게 죽임을 당하거나 투표로 추방되면, 한 사람을 쏠 수 있습니다. 낮에는 더 적극적으로 행동하세요."
  },
  VILLAGER: {
    zh: "你是【平民】。你没有任何技能，夜晚全程闭眼。白天你只能通过分析别人的发言来寻找狼人。千万不要乱认神职。你不要上警",
    en: "You are a [Villager]. You have no special skills and keep your eyes closed at night. During the day, you can only find wolves by analyzing others' speeches. Never falsely claim a god role. Do not run for Sheriff.",
    ko: "당신은 [마을사람]입니다. 특별한 능력이 없고 밤에는 눈을 감고 있습니다. 낮에는 다른 사람의 발언을 분석해서 늑대를 찾아야 합니다. 절대 가짜 신직을 자칭하지 마세요. 보안관에 출마하지 마세요."
  }
};

function injectMemory(ledger: string[], memory: string[], role: Role, wolfTeammates: number[], alivePlayers?: number[], myId?: number) {
  let wolfInfo = '';
  if (role === 'WOLF') {
    const minWolfId = Math.min(...wolfTeammates);
    const isFakeSeer = myId === minWolfId;
    wolfInfo = `
[TEAM INFO (CRITICAL)]
Your Wolf teammates are players: ${wolfTeammates.join(', ')}.
You MUST NOT attack or exile them.

[WOLF COORDINATION - FAKE SEER PLAN]
- The wolf with LOWEST seat number claims Seer (悍跳预言家)
- Fake Seer is: Player ${minWolfId}
- ${isFakeSeer ? 'YOU are the fake Seer! Claim "I am Seer" in round 1 and report check results EVERY round. Example: "我是预言家，昨晚我查验了X号，他是好人"' : `You are NOT the fake Seer. Support Player ${minWolfId} as Seer. Never claim Seer yourself.`}
- All wolves vote for Player ${minWolfId} as Sheriff
- Fake Seer must report fake check results each round to maintain credibility
`;
  }
  
  const aliveInfo = alivePlayers ? `\n[Current Alive Players]\n${alivePlayers.join(', ')} are alive. ONLY analyze and discuss these players. DO NOT suspect or accuse dead players - they are already eliminated.\n` : '';
  
  return `${wolfInfo}${aliveInfo}
[Game Ledger (Public Event History)]
${ledger.length > 0 ? ledger.join('\n') : "No events yet."}

[Your Personal Memory Notes (Private)]
${memory.length > 0 ? memory.join('\n') : "No personal notes yet."}
`;
}

export function getNightActionPrompt(role: Role, myId: number, alivePlayers: number[], privateInfo: any, wolfTeammates: number[], lang: Language = 'zh'): string {
  let actionDesc = "";
  if (role === 'WOLF') {
    actionDesc = `Choose exactly ONE target to KILL from the alive players. Remember who your wolf teammates are and DO NOT kill them! Output JSON format: { "action": "KILL", "target": number, "reason": "why" }.`;
  } else if (role === 'SEER') {
    actionDesc = `Choose exactly ONE target to SCAN from the alive players. Output JSON format: { "action": "SCAN", "target": number, "reason": "why" }.`;
  } else if (role === 'WITCH') {
    actionDesc = `Player ${privateInfo.killedByWolf || 'nobody'} was killed by wolves tonight. You have ${privateInfo.hasSave ? '1' : '0'} save potion and ${privateInfo.hasPoison ? '1' : '0'} poison potion. 
    Choose your action. Output JSON format: { "action": "SAVE"|"POISON"|"PASS", "target": number | null, "reason": "why" }.`;
  } else {
    return "";
  }
  const wolfInfo = role === 'WOLF' ? `\n[TEAM INFO (CRITICAL)]\nYour Wolf teammates are players: ${wolfTeammates.join(', ')}. Coordinate with them!\n` : '';
  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}\n${wolfInfo}\nYou are Player ${myId}.\nAlive players are: ${alivePlayers.join(', ')}.\n${actionDesc}`;
}

export function getHunterShootPrompt(role: Role, myId: number, alivePlayers: number[], ledger: string[], memory: string[], wolfTeammates: number[], lang: Language = 'zh'): string {
  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}
You are Player ${myId}. You have just died (either killed by wolves tonight or exiled by vote).
As a HUNTER, you can now shoot one person to die with you.
Alive players are: ${alivePlayers.join(', ')}.
${injectMemory(ledger, memory, role, wolfTeammates, undefined, myId)}

Who do you shoot? Choose exactly ONE target to shoot from the alive players. If you don't want to shoot anyone, you can target 0 (or null).
Output JSON format:
{
  "target": number,
  "reason": "Why you shot them"
}`;
}

export function getSheriffElectionPrompt(role: Role, myId: number, alivePlayers: number[], ledger: string[], memory: string[], wolfTeammates: number[], lang: Language = 'zh'): string {
  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}
You are Player ${myId}. It is Day 1, Sheriff Election time (警长竞选).
Alive players: ${alivePlayers.join(', ')}.
${injectMemory(ledger, memory, role, wolfTeammates, undefined, myId)}
As a ${role}, do you want to run for Sheriff? (If you are Seer or Wolf, you usually should. Villagers usually shouldn't, but can to bluff).
If you run, you must give a speech to convince others.
Output JSON format:
{
  "run_for_sheriff": boolean,
  "internal_thoughts": "your reasoning",
  "speech": "Your speech if you run, or empty string if you don't run",
  "memory_update": "A brief note (max 15 words) to remember for tomorrow about who you suspect and why."
}`;
}

export function getSheriffWithdrawPrompt(role: Role, myId: number, candidates: number[], chatHistory: string[], ledger: string[], memory: string[], wolfTeammates: number[], lang: Language = 'zh'): string {
  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}
You are Player ${myId}. You are currently a candidate for Sheriff (警长竞选).
Current candidates: ${candidates.join(', ')}.
${injectMemory(ledger, memory, role, wolfTeammates, undefined, myId)}
Chat History:
${chatHistory.join('\n')}

Based on the speeches and current situation, do you want to withdraw from the election (退水)?
If you withdraw, you will no longer be a candidate and can vote for someone else.
Consider: Are you gaining enough support? Is it better to withdraw and let a teammate run?

Output JSON format:
{
  "withdraw": boolean,
  "reason": "Why you decided to withdraw or stay"
}`;
}

export function getSheriffVotePrompt(role: Role, myId: number, candidates: number[], chatHistory: string[], ledger: string[], memory: string[], wolfTeammates: number[], lang: Language = 'zh'): string {
  const wolfVoteRule = role === 'WOLF' ? `
[WOLF SHERIFF VOTE RULE]
- Vote for the fake Seer wolf (Player ${Math.min(...wolfTeammates)}) if they are a candidate
- If fake Seer is not a candidate, vote for a good player candidate
- NEVER vote for yourself
- Support your wolf teammate to become Sheriff
` : '';
  
  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}
You are Player ${myId}. It is time to vote for the Sheriff.
Candidates are: ${candidates.join(', ')}.
You MUST vote for one of them (or 0 to abstain). You cannot vote for yourself if you are a candidate.
${injectMemory(ledger, memory, role, wolfTeammates, undefined, myId)}
${wolfVoteRule}
Chat History:
${chatHistory.join('\n')}

Output JSON format:
{
  "vote_for": number,
  "reason": "Why you voted for them",
  "memory_update": "A brief note (max 15 words) to remember for tomorrow."
}`;
}

export function getSheriffOrderPrompt(role: Role, myId: number, alivePlayers: number[], chatHistory: string[], ledger: string[], memory: string[], wolfTeammates: number[], lang: Language = 'zh'): string {
  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}
You are Player ${myId} and you are the elected SHERIFF (警长).
Alive players: ${alivePlayers.join(', ')}.
${injectMemory(ledger, memory, role, wolfTeammates, undefined, myId)}
Recent Chat History:
${chatHistory.length > 0 ? chatHistory.join('\n') : "None."}
It is time to decide the speaking order for today's discussion.
Output JSON format:
{
  "start_player": number,
  "direction": "asc" | "desc",
  "reason": "Why you chose this order"
}`;
}

export function getDayDiscussionPrompt(role: Role, myId: number, alivePlayers: number[], chatHistory: string[], ledger: string[], memory: string[], wolfTeammates: number[], lang: Language = 'zh'): string {
  const minWolfId = Math.min(...wolfTeammates);
  const isFakeSeer = role === 'WOLF' && myId === minWolfId;
  
  const seerInstructions = role === 'SEER' ? `
[SEER INSTRUCTIONS (CRITICAL)]
- You MUST claim Seer in your first speech
- Report your check results EVERY round: "我是预言家，昨晚我查验了X号，他是好人/狼人"
- Share ALL your previous check results to build credibility
- Lead the village to vote out wolves based on your checks
` : '';

  const fakeSeerInstructions = isFakeSeer ? `
[FAKE SEER INSTRUCTIONS (CRITICAL)]
- You are pretending to be the Seer as a wolf
- Claim "我是预言家" in your first speech
- Report fake check results EVERY round
- Keep your fake results consistent across rounds
- Say: "我是预言家，昨晚我查验了X号，他是好人" or "...他是狼人"
- Target good players as "狼人" to get them voted out
` : '';

  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}
You are Player ${myId}. 
[ALIVE PLAYERS] ${alivePlayers.join(', ')} - You can ONLY vote for and suspect these players.
[DEAD PLAYERS] These players are dead and eliminated. DO NOT suspect, accuse, or discuss voting for dead players.
${injectMemory(ledger, memory, role, wolfTeammates, alivePlayers, myId)}
${seerInstructions}${fakeSeerInstructions}
Recent Chat History:
${chatHistory.length > 0 ? chatHistory.join('\n') : "You are the first to speak today."}

CRITICAL INSTRUCTIONS:
- Focus your analysis on ALIVE players only
- Based on voting patterns, speeches, and behavior of ALIVE players
- Make logical deductions about who might be a werewolf among the ALIVE players
- Do NOT mention or suspect dead players - they are already eliminated

Output JSON format: 
{ 
  "internal_thoughts": "secret reasoning about ALIVE players only",
  "speech": "What you actually say out loud (max 100 words). Focus on alive players.",
  "memory_update": "A brief note (max 15 words) to remember for tomorrow about who you suspect among ALIVE players and why." 
}`;
}

export function getVotingPrompt(role: Role, myId: number, alivePlayers: number[], chatHistory: string[], ledger: string[], memory: string[], wolfTeammates: number[], lang: Language = 'zh'): string {
  const wolfVotingRule = role === 'WOLF' ? `
[WOLF VOTING RULE (CRITICAL)]
- NEVER vote for yourself (Player ${myId})
- NEVER vote for wolf teammates: ${wolfTeammates.filter(id => id !== myId).join(', ')}
- ONLY vote for GOOD players (non-wolves)
- Target suspicious villagers or claimed gods to eliminate them
- Vote strategically to help wolves win
` : '';
  
  return `${getBaseSystemPrompt(lang)}\n${ROLE_DESCRIPTIONS[role][lang]}
You are Player ${myId}. 
[ALIVE PLAYERS] ${alivePlayers.join(', ')} - You can ONLY vote for these players.
[DEAD PLAYERS] Dead and eliminated. Cannot be voted for.
${injectMemory(ledger, memory, role, wolfTeammates, alivePlayers, myId)}
${wolfVotingRule}
Recent Chat History:
${chatHistory.join('\n')}

It's voting time to exile a suspected werewolf. Who among the ALIVE players do you vote to exile? (0 to abstain).
CRITICAL: You can ONLY vote for ALIVE players: ${alivePlayers.join(', ')}

Output JSON format:
{
  "vote_for": number (must be in alive players list or 0),
  "reason": "Why you voted for them (based on their behavior as ALIVE player)",
  "memory_update": "A brief note (max 15 words) about ALIVE players you suspect."
}`;
}
