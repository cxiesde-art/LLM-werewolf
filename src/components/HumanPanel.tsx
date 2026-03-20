"use client";
import { useState } from 'react';
import { useGameStore, GamePhase } from '../store/gameStore';
import VoiceInput from './VoiceInput';
import { Send, Target, ShieldAlert, FastForward } from 'lucide-react';

export default function HumanPanel({ 
  onSpeech, 
  onVote, 
  onSheriffElection,
  onSheriffWithdraw
}: { 
  onSpeech: (text: string) => void, 
  onVote: (targetId: number) => void,
  onSheriffElection: (runs: boolean, speech: string) => void,
  onSheriffWithdraw: (withdraws: boolean) => void
}) {
  const [text, setText] = useState('');
  const [voteTarget, setVoteTarget] = useState<number | ''>('');
  const [runsForSheriff, setRunsForSheriff] = useState(false);
  
  const phase = useGameStore(s => s.phase);
  const players = useGameStore(s => s.players);
  const candidates = useGameStore(s => s.sheriffCandidates);
  
  const alivePlayers = players.filter(p => p.isAlive);
  const human = players.find(p => p.isHuman);

  if (!human || !human.isAlive) {
    return (
      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center text-slate-500 text-sm">
        您已阵亡，目前处于上帝观战模式。
      </div>
    );
  }

  const handleSpeechResult = (res: string) => {
    setText(prev => prev ? prev + '，' + res : res);
  };

  if (phase === GamePhase.DAY_DISCUSSION) {
    return (
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-emerald-400">🎤 您的发言</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={text} 
            onChange={e => setText(e.target.value)}
            placeholder="在这里打字，或点击右侧麦克风语音输入..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <VoiceInput onResult={handleSpeechResult} />
        </div>
        <button 
          onClick={() => { onSpeech(text); setText(''); }}
          disabled={!text.trim()}
          className="w-full bg-emerald-600 disabled:bg-slate-700 disabled:text-slate-500 hover:bg-emerald-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all"
        >
          <Send className="w-4 h-4"/> 确认发送发言
        </button>
      </div>
    );
  }

  if (phase === GamePhase.SHERIFF_ELECTION) {
    return (
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-amber-400">🛡️ 警长竞选发言</label>
        <div className="flex gap-4 items-center mb-2">
          <label className="flex items-center gap-2 cursor-pointer text-slate-200">
            <input type="checkbox" checked={runsForSheriff} onChange={e => setRunsForSheriff(e.target.checked)} className="w-5 h-5 accent-amber-500 rounded" />
            我要上警竞选
          </label>
        </div>
        {runsForSheriff && (
          <div className="flex gap-2">
            <input 
              type="text" 
              value={text} 
              onChange={e => setText(e.target.value)}
              placeholder="请输入您的竞选发言..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:ring-2 focus:ring-amber-500"
            />
            <VoiceInput onResult={handleSpeechResult} />
          </div>
        )}
        <button 
          onClick={() => { onSheriffElection(runsForSheriff, text); setText(''); }}
          className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all"
        >
          <ShieldAlert className="w-4 h-4"/> {runsForSheriff ? '发送竞选宣言并进入AI结算' : '退水并让AI进行竞选'}
        </button>
      </div>
    );
  }

  if (phase === GamePhase.SHERIFF_WITHDRAW) {
    const humanIsCandidate = candidates.includes(human.id);
    
    if (!humanIsCandidate) {
      return (
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center text-slate-400 text-sm">
          ⏳ 等待候选人决定是否退水... 您不是候选人，请等待。
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-orange-400">🤔 警长退水环节</label>
        <div className="bg-slate-800/50 p-3 rounded-xl border border-orange-500/30 text-slate-300 text-sm">
          您是候选人之一。现在可以选择退水（放弃竞选），退水后可以投票给其他候选人。
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => onSheriffWithdraw(true)}
            className="flex-1 bg-red-600 hover:bg-red-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all"
          >
            退水
          </button>
          <button 
            onClick={() => onSheriffWithdraw(false)}
            className="flex-1 bg-green-600 hover:bg-green-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all"
          >
            坚持竞选
          </button>
        </div>
      </div>
    );
  }

  if (phase === GamePhase.VOTING || phase === GamePhase.SHERIFF_VOTE) {
    const isSheriff = phase === GamePhase.SHERIFF_VOTE;
    let options = alivePlayers.filter(p => !p.isHuman);
    
    // 如果是选警长，不能投自己，只能投候选人
    if (isSheriff) {
      options = alivePlayers.filter(p => candidates.includes(p.id));
      if (candidates.includes(human.id)) {
        return (
          <div className="flex flex-col gap-3">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-amber-500/30 text-center text-amber-400 text-sm font-bold shadow-inner">
              🛡️ 您是警长竞选人，本轮无法投票。请等待其他玩家投票。
            </div>
            <button 
              onClick={() => onVote(0)} 
              className="w-full bg-indigo-600 hover:bg-indigo-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <FastForward className="w-4 h-4"/> 结算其他人的投票结果
            </button>
          </div>
        );
      }
    }

    return (
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-rose-400">🎯 选择您的投票目标：</label>
        <select 
          value={voteTarget} 
          onChange={e => setVoteTarget(e.target.value === '' ? '' : Number(e.target.value))}
          className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:ring-2 focus:ring-rose-500"
        >
          <option value="">请选择...</option>
          <option value="0">弃票</option>
          {options.map(p => (
            <option key={p.id} value={p.id}>{p.id} 号玩家 {p.id === useGameStore.getState().sheriffId ? '(警长)' : ''}</option>
          ))}
        </select>
        
        {/* 附带的语音吐槽输入框 (仅作丰富剧情用，非强制) */}
        <div className="flex gap-2 mt-2">
            <input 
              type="text" 
              value={text} 
              onChange={e => setText(e.target.value)}
              placeholder="(选填) 投票理由，可语音输入..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-3 text-white text-sm outline-none focus:ring-2 focus:ring-rose-500"
            />
            <VoiceInput onResult={handleSpeechResult} />
        </div>

        <button 
          onClick={() => { if (voteTarget !== '') onVote(Number(voteTarget)); setText(''); }}
          disabled={voteTarget === ''}
          className="w-full bg-rose-600 disabled:bg-slate-700 disabled:text-slate-500 hover:bg-rose-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all mt-2"
        >
          <Target className="w-4 h-4"/> 锁定选票并结算全体AI票数
        </button>
      </div>
    );
  }

  return null;
}
