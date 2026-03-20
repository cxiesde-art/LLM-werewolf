import { create } from 'zustand';

export enum GamePhase {
  LOBBY = 'LOBBY',
  NIGHT = 'NIGHT',
  SHERIFF_ELECTION = 'SHERIFF_ELECTION',
  SHERIFF_WITHDRAW = 'SHERIFF_WITHDRAW',
  SHERIFF_VOTE = 'SHERIFF_VOTE',
  DAY_DISCUSSION = 'DAY_DISCUSSION',
  VOTING = 'VOTING',
  GAME_OVER = 'GAME_OVER',
}

export enum Role {
  WOLF = 'WOLF',
  SEER = 'SEER',
  WITCH = 'WITCH',
  HUNTER = 'HUNTER',
  VILLAGER = 'VILLAGER',
}

export type Language = 'zh' | 'en' | 'ko';

export interface Player {
  id: number;
  name: string;
  role: Role;
  isAlive: boolean;
  isHuman: boolean;
  memory: string[];
}

export interface LogMessage {
  id: string;
  message: string;
  timestamp: number;
}

export interface NightActions {
  wolfTargetId: number | null;
  seerTargetId: number | null;
  witchSaveTargetId: number | null;
  witchPoisonTargetId: number | null;
}

export interface GameState {
  phase: GamePhase;
  dayCount: number;
  sheriffId: number | null;
  sheriffCandidates: number[];
  speakingQueue: number[];
  players: Player[];
  logs: LogMessage[];
  gameLedger: string[];
  nightActions: NightActions;
  witchHasUsedSave: boolean;
  witchHasUsedPoison: boolean;
  language: Language;
  
  startGame: (preferredRole?: Role | 'RANDOM') => void;
  setPhase: (phase: GamePhase) => void;
  killPlayer: (id: number) => void;
  setNightAction: (role: Role, targetId: number, actionType?: 'SAVE' | 'POISON') => void;
  addLog: (message: string) => void;
  addLedgerRecord: (record: string) => void;
  addPlayerMemory: (id: number, note: string) => void;
  setSheriff: (id: number | null) => void;
  setSheriffCandidates: (ids: number[]) => void;
  setSpeakingQueue: (queue: number[]) => void;
  shiftSpeakingQueue: () => number | undefined;
  setWitchUsedSave: () => void;
  setWitchUsedPoison: () => void;
  incrementDay: () => void;
  setLanguage: (lang: Language) => void;
}

const generateInitialPlayers = (preferredRole?: Role | 'RANDOM'): Player[] => {
  const deck = [
    Role.WOLF, Role.WOLF, Role.WOLF,
    Role.SEER, Role.WITCH, Role.HUNTER,
    Role.VILLAGER, Role.VILLAGER, Role.VILLAGER
  ];

  let humanRole = deck[Math.floor(Math.random() * deck.length)];
  if (preferredRole && preferredRole !== 'RANDOM') {
    humanRole = preferredRole;
    deck.splice(deck.indexOf(preferredRole), 1);
  } else {
    deck.splice(deck.indexOf(humanRole), 1);
  }

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  const finalRoles = [humanRole, ...deck];
  return Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    name: `Player ${i + 1}`,
    role: finalRoles[i],
    isAlive: true,
    isHuman: i === 0,
    memory: []
  }));
};

export const useGameStore = create<GameState>((set) => ({
  phase: GamePhase.LOBBY,
  dayCount: 1,
  sheriffId: null,
  sheriffCandidates: [],
  speakingQueue: [],
  players: generateInitialPlayers(),
  logs: [],
  gameLedger: [],
  nightActions: {
    wolfTargetId: null,
    seerTargetId: null,
    witchSaveTargetId: null,
    witchPoisonTargetId: null,
  },
  witchHasUsedSave: false,
  witchHasUsedPoison: false,
  language: 'zh',

  startGame: (preferredRole?: Role | 'RANDOM') => set({ 
    phase: GamePhase.NIGHT, 
    dayCount: 1, 
    sheriffId: null, 
    sheriffCandidates: [],
    speakingQueue: [],
    logs: [],
    gameLedger: [],
    witchHasUsedSave: false,
    witchHasUsedPoison: false,
    players: generateInitialPlayers(preferredRole)
  }),

  setPhase: (phase: GamePhase) => set({ phase }),

  killPlayer: (id: number) => set((state) => ({
    players: state.players.map(p => p.id === id ? { ...p, isAlive: false } : p),
    sheriffId: state.sheriffId === id ? null : state.sheriffId
  })),

  setNightAction: (role: Role, targetId: number, actionType?: 'SAVE' | 'POISON') => set((state) => {
    const newActions = { ...state.nightActions };
    if (role === Role.WOLF) newActions.wolfTargetId = targetId;
    else if (role === Role.SEER) newActions.seerTargetId = targetId;
    else if (role === Role.WITCH) {
      if (actionType === 'SAVE') newActions.witchSaveTargetId = targetId;
      else if (actionType === 'POISON') newActions.witchPoisonTargetId = targetId;
    }
    return { nightActions: newActions };
  }),

  addLog: (message: string) => set((state) => ({
    logs: [...state.logs, { id: Date.now().toString() + Math.random().toString(36).substring(2), message, timestamp: Date.now() }]
  })),

  addLedgerRecord: (record: string) => set((state) => ({
    gameLedger: [...state.gameLedger, record]
  })),

  addPlayerMemory: (id: number, note: string) => set((state) => ({
    players: state.players.map(p => p.id === id ? { ...p, memory: [...p.memory, note] } : p)
  })),

  setSheriff: (id: number | null) => set({ sheriffId: id }),
  setSheriffCandidates: (ids: number[]) => set({ sheriffCandidates: ids }),
  
  setSpeakingQueue: (queue: number[]) => set({ speakingQueue: queue }),
  shiftSpeakingQueue: () => {
    let nextId: number | undefined;
    set(state => {
      const queue = [...state.speakingQueue];
      nextId = queue.shift();
      return { speakingQueue: queue };
    });
    return nextId;
  },
  setWitchUsedSave: () => set({ witchHasUsedSave: true }),
  setWitchUsedPoison: () => set({ witchHasUsedPoison: true }),

  incrementDay: () => set((state) => ({ dayCount: state.dayCount + 1 })),
  setLanguage: (lang: Language) => set({ language: lang }),
}));
