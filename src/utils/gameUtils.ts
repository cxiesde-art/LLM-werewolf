import { Role, Player } from '../store/gameStore';

export function dealRoles(): Role[] {
  const deck: Role[] = [
    Role.WOLF, Role.WOLF, Role.WOLF,
    Role.SEER, Role.WITCH, Role.HUNTER,
    Role.VILLAGER, Role.VILLAGER, Role.VILLAGER
  ];
  
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  
  return deck;
}

export type WinCondition = 'WOLVES_WIN' | 'TOWN_WIN' | 'NONE';

export function checkWinCondition(alivePlayers: Player[]): WinCondition {
  const wolvesCount = alivePlayers.filter(p => p.role === Role.WOLF).length;
  const townCount = alivePlayers.length - wolvesCount;

  if (wolvesCount === 0) {
    return 'TOWN_WIN';
  }
  
  if (wolvesCount >= townCount) {
    return 'WOLVES_WIN';
  }

  return 'NONE';
}

export function parseAiResponse<T>(response: string, fallback: T): T {
  try {
    const cleanStr = response.replace(/^```(json)?/, '').replace(/```$/, '').trim();
    return JSON.parse(cleanStr) as T;
  } catch (error) {
    console.error("Failed to parse AI response:", response, error);
    return fallback;
  }
}
