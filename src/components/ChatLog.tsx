"use client";
import { useGameStore } from '../store/gameStore';

export default function ChatLog() {
  const logs = useGameStore(s => s.logs);
  
  return (
    <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 h-[400px] overflow-y-auto flex flex-col gap-3 shadow-inner">
      {logs.map(log => (
        <div key={log.id} className="text-sm bg-slate-900/80 p-3 rounded-lg border border-slate-700/50 relative">
          <div className="text-slate-500 text-[10px] absolute top-2 right-2">
            {new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </div>
          <p className="text-slate-200 mt-1 leading-relaxed">{log.message}</p>
        </div>
      ))}
      {logs.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-slate-500 italic">
           系统消息与大家白天的发言将在此显示
        </div>
      )}
    </div>
  );
}
