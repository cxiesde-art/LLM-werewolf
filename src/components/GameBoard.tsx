"use client";
import { useGameStore, GamePhase, Role } from '../store/gameStore';
import { User, Skull, Star } from 'lucide-react';

export default function GameBoard() {
  const players = useGameStore(s => s.players);
  const phase = useGameStore(s => s.phase);
  const sheriffId = useGameStore(s => s.sheriffId);
  
  const humanPlayer = players.find(p => p.isHuman);
  const isHumanWolf = humanPlayer?.role === Role.WOLF;

  return (
    <div className="grid grid-cols-3 gap-4">
      {players.map(p => {
        const canSeeRole = p.isHuman || phase === GamePhase.GAME_OVER || (isHumanWolf && p.role === Role.WOLF);

        return (
          <div 
            key={p.id} 
            className={`relative p-5 rounded-2xl border transition-all duration-300
              ${p.isAlive 
                ? 'bg-slate-800 border-slate-700 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10' 
                : 'bg-red-950/20 border-red-900/50 opacity-80'} 
              flex flex-col items-center justify-center overflow-hidden`}
          >
            {/* 座号 */}
            <div className="absolute top-3 left-3 text-xs font-bold bg-slate-900 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700 z-10">
              {p.id} 号
            </div>
            
            {/* 警长徽章 */}
            {p.id === sheriffId && (
              <div className="absolute top-3 right-3 text-xs font-bold bg-amber-500 text-amber-950 px-2 py-0.5 rounded-md shadow-sm z-10 flex items-center gap-1 animate-pulse">
                <Star className="w-3 h-3 fill-amber-900" /> 警长
              </div>
            )}

            {/* 玩家标记 */}
            {p.isHuman && p.id !== sheriffId && (
              <div className="absolute top-3 right-3 text-xs font-bold bg-indigo-600/90 text-white px-2 py-0.5 rounded-md shadow-sm z-10">
                是你
              </div>
            )}
            {p.isHuman && p.id === sheriffId && (
              <div className="absolute top-10 right-3 text-xs font-bold bg-indigo-600/90 text-white px-2 py-0.5 rounded-md shadow-sm z-10">
                是你
              </div>
            )}

            {/* 头像 */}
            <div className="mt-4 mb-3">
              {!p.isAlive ? (
                <Skull className="w-12 h-12 text-red-500 drop-shadow-md" />
              ) : (
                <User className={`w-12 h-12 ${p.isHuman ? 'text-indigo-400' : 'text-slate-400'}`} />
              )}
            </div>
            
            <div className="font-bold text-slate-200">{p.name}</div>
            
            {/* 身份展示 */}
            {canSeeRole ? (
              <div className={`text-xs mt-1.5 font-medium px-2 py-0.5 rounded
                ${p.role === 'WOLF' ? 'bg-red-900/50 text-red-300' : 
                  p.role === 'VILLAGER' ? 'bg-emerald-900/50 text-emerald-300' : 'bg-purple-900/50 text-purple-300'}`}
              >
                {p.role} {isHumanWolf && !p.isHuman && p.role === Role.WOLF ? '(狼队友)' : ''}
              </div>
            ) : (
              <div className="text-xs mt-1.5 text-slate-600 font-medium px-2 py-0.5 border border-slate-700/50 rounded">未知身份</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
