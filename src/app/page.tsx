"use client";
import { useState, useEffect, useRef } from 'react';
import { useGameStore, GamePhase, Role, Language } from '@/store/gameStore';
import { t } from '@/utils/i18n';
import GameBoard from '@/components/GameBoard';
import ChatLog from '@/components/ChatLog';
import SettingsPanel from '@/components/SettingsPanel';
import HumanPanel from '@/components/HumanPanel';
import { Settings, Play, Moon, Sun, AlertCircle, ShieldAlert, FastForward, Globe } from 'lucide-react';
import { processNightPhase, processAiSpeech, processVotingPhase, processSheriffElection, processSheriffWithdraw, processSheriffVote, processHumanSpeech } from '@/engine/gameLoop';

export default function Home() {
  const [showSettings, setShowSettings] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | 'RANDOM'>('RANDOM');
  const [isAutoSpeaking, setIsAutoSpeaking] = useState(false);
  
  const phase = useGameStore(s => s.phase);
  const speakingQueue = useGameStore(s => s.speakingQueue);
  const players = useGameStore(s => s.players);
  const startGame = useGameStore(s => s.startGame);
  const language = useGameStore(s => s.language);
  const setLanguage = useGameStore(s => s.setLanguage);
  
  const humanPlayer = players.find(p => p.isHuman);
  const isHumanAlive = humanPlayer?.isAlive;

  const autoSpeak = async (id: number) => {
    if (isAutoSpeaking) return;
    setIsAutoSpeaking(true);
    await processAiSpeech(id);
    useGameStore.getState().shiftSpeakingQueue();
    setIsAutoSpeaking(false);
  };

  useEffect(() => {
    if (phase !== GamePhase.DAY_DISCUSSION || speakingQueue.length === 0 || isAutoSpeaking) return;
    
    const nextId = speakingQueue[0];
    const nextPlayer = players.find(p => p.id === nextId);
    
    if (nextPlayer && !nextPlayer.isHuman) {
      const timer = setTimeout(() => autoSpeak(nextId), 1500);
      return () => clearTimeout(timer);
    }
  }, [phase, speakingQueue, isAutoSpeaking, players]);

  useEffect(() => {
    if (phase === GamePhase.DAY_DISCUSSION && speakingQueue.length === 0 && !isAutoSpeaking) {
      const timer = setTimeout(() => {
        useGameStore.getState().setPhase(GamePhase.VOTING);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [phase, speakingQueue, isAutoSpeaking]);

  const getPhaseIcon = () => {
    switch(phase) {
      case GamePhase.NIGHT: return <Moon className="w-5 h-5 text-blue-400" />;
      case GamePhase.DAY_DISCUSSION: return <Sun className="w-5 h-5 text-amber-400" />;
      case GamePhase.VOTING: return <AlertCircle className="w-5 h-5 text-rose-400" />;
      case GamePhase.SHERIFF_ELECTION: return <ShieldAlert className="w-5 h-5 text-amber-500" />;
      case GamePhase.SHERIFF_WITHDRAW: return <ShieldAlert className="w-5 h-5 text-orange-500" />;
      case GamePhase.SHERIFF_VOTE: return <ShieldAlert className="w-5 h-5 text-amber-500" />;
      default: return null;
    }
  };

  const getPhaseName = () => {
    switch(phase) {
      case GamePhase.NIGHT: return t('nightPhase', language);
      case GamePhase.SHERIFF_ELECTION: return t('sheriffElection', language);
      case GamePhase.SHERIFF_WITHDRAW: return t('sheriffWithdraw', language);
      case GamePhase.SHERIFF_VOTE: return t('sheriffVote', language);
      case GamePhase.DAY_DISCUSSION: return t('dayDiscussion', language);
      case GamePhase.VOTING: return t('votingPhase', language);
      case GamePhase.GAME_OVER: return t('gameOver', language);
      default: return t('waitingToStart', language);
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto p-6 flex flex-col gap-6">
        
        {/* Header */}
        <header className="flex justify-between items-center border-b border-slate-800 pb-5">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-black tracking-tight bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t('gameTitle', language)}
            </h1>
            {phase !== GamePhase.LOBBY && (
              <div className="flex items-center gap-2 bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700">
                {getPhaseIcon()}
                <span className="font-bold text-slate-300 tracking-wide">{getPhaseName()}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
              <Globe className="w-4 h-4 text-slate-400" />
              <select
                value={language}
                onChange={e => setLanguage(e.target.value as Language)}
                className="bg-transparent border-none text-slate-300 font-medium outline-none cursor-pointer text-sm"
              >
                <option value="zh">中文</option>
                <option value="en">English</option>
                <option value="ko">한국어</option>
              </select>
            </div>
            <button 
              onClick={() => setShowSettings(true)}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors border border-slate-700 shadow-sm"
            >
              <Settings className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </header>

        {/* Content */}
        {phase === GamePhase.LOBBY ? (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-800/30 rounded-3xl border border-slate-800 mt-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
            <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 mb-8 shadow-xl shadow-black/40">
               <Play className="w-16 h-16 text-indigo-400 ml-1" />
            </div>
            <h2 className="text-3xl font-bold mb-3 text-white">{t('ninePlayerStandard', language)}</h2>
            <p className="text-slate-400 mb-8 text-center max-w-md leading-relaxed">
              {t('playerConfig', language)}<br/>
              {language === 'zh' && '加入【全麦克风语音交互】与【不同角色不同模型定制】。'}
              {language === 'en' && 'Featuring voice interaction and role-specific AI models.'}
              {language === 'ko' && '음성 상호작용 및 역할별 AI 모델을 특징으로 합니다.'}
            </p>

            <div className="mb-8 flex items-center gap-3 bg-slate-900 p-2 rounded-2xl border border-slate-700">
              <span className="text-slate-300 font-bold pl-4">{t('myRole', language)}</span>
              <select
                value={selectedRole}
                onChange={e => setSelectedRole(e.target.value as Role | 'RANDOM')}
                className="bg-slate-800 border-none rounded-xl p-3 text-indigo-300 font-bold outline-none cursor-pointer hover:bg-slate-700 transition-colors"
              >
                <option value="RANDOM">{t('randomRole', language)}</option>
                <option value={Role.WOLF}>{t('wolfRole', language)}</option>
                <option value={Role.SEER}>{t('seerRole', language)}</option>
                <option value={Role.WITCH}>{t('witchRole', language)}</option>
                <option value={Role.HUNTER}>{t('hunterRole', language)}</option>
                <option value={Role.VILLAGER}>{t('villagerRole', language)}</option>
              </select>
            </div>
            
            <button 
              onClick={() => {
                startGame(selectedRole);
                useGameStore.getState().addLog(language === 'zh' ? "游戏开始！即将进入第一个黑夜..." : language === 'en' ? "Game starts! Entering first night..." : "게임 시작! 첫 번째 밤으로...");
              }}
              className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-black text-xl tracking-wider transition-all shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] hover:shadow-[0_0_40px_-5px_rgba(79,70,229,0.7)] hover:-translate-y-1 z-10"
            >
              {t('startGame', language)}
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <GameBoard />
            </div>
            
            <div className="flex flex-col gap-5 sticky top-6">
              <ChatLog />
              
              {/* 人类控制台 (如果活着的话) */}
              <HumanPanel 
                onSpeech={(text) => {
                  processHumanSpeech(text);
                  useGameStore.getState().shiftSpeakingQueue(); // 发言完自动移出队列
                }}
                onVote={(targetId) => {
                  if (phase === GamePhase.SHERIFF_VOTE) processSheriffVote(targetId);
                  else processVotingPhase(targetId);
                }}
                onSheriffElection={(runs, speech) => processSheriffElection(runs, speech)}
                onSheriffWithdraw={(withdraws) => processSheriffWithdraw(withdraws)}
              />

              {/* 游戏进程上帝控制器 (防卡死 GM 面板) */}
              <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow-lg">
                 <h3 className="font-bold mb-3 text-indigo-400 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                   {t('gameProgressGM', language)}
                 </h3>
                 <div className="flex flex-col gap-2">
                   
                   {phase === GamePhase.NIGHT && (
                     <button onClick={() => processNightPhase()} className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all">
                       <Moon className="w-4 h-4"/> {t('settleNight', language)}
                     </button>
                   )}

                   {phase === GamePhase.SHERIFF_ELECTION && (
                     <button onClick={() => processSheriffElection(false, "")} className={`w-full py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all ${isHumanAlive ? 'bg-amber-600/50 hover:bg-amber-600' : 'bg-amber-600 hover:bg-amber-500'}`}>
                       <FastForward className="w-4 h-4"/> {isHumanAlive ? t('skipElectionGM', language) : t('aiSettleElection', language)}
                     </button>
                   )}

                   {phase === GamePhase.SHERIFF_WITHDRAW && (
                     <button onClick={() => processSheriffWithdraw(false)} className={`w-full py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all ${isHumanAlive ? 'bg-orange-600/50 hover:bg-orange-600' : 'bg-orange-600 hover:bg-orange-500'}`}>
                       <FastForward className="w-4 h-4"/> {isHumanAlive ? t('stayAndSettle', language) : t('settleWithdraw', language)}
                     </button>
                   )}

                   {phase === GamePhase.SHERIFF_VOTE && (
                     <button onClick={() => processSheriffVote(0)} className={`w-full py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all ${isHumanAlive ? 'bg-indigo-600/50 hover:bg-indigo-600' : 'bg-indigo-600 hover:bg-indigo-500'}`}>
                       <FastForward className="w-4 h-4"/> {isHumanAlive ? t('settleSheriffVote', language) : t('settleSheriffVote', language)}
                     </button>
                   )}

                   {phase === GamePhase.DAY_DISCUSSION && speakingQueue.length > 0 && (() => {
                     const nextId = speakingQueue[0];
                     const isNextHuman = players.find(p => p.id === nextId)?.isHuman;
                     
                     if (isNextHuman) {
                       return (
                         <div className="text-center p-3 bg-emerald-900/30 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm font-bold">
                           {language === 'zh' ? '🎤 现在轮到您发言了！请在上方输入框发言。' : language === 'en' ? '🎤 Your turn to speak! Use the input above.' : '🎤 발언 순서입니다! 위 입력창을 사용하세요.'}
                           <button onClick={() => useGameStore.getState().shiftSpeakingQueue()} className="block w-full mt-2 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg">
                             {t('skipSpeech', language)}
                           </button>
                         </div>
                       );
                     } else {
                       return (
                         <div className="w-full bg-amber-600/50 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2">
                           <Sun className="w-4 h-4 animate-pulse"/> 
                           {language === 'zh' ? `⏳ ${nextId} 号 AI 正在发言...` : language === 'en' ? `⏳ Player ${nextId} AI is speaking...` : `⏳ ${nextId}번 AI 발언 중...`}
                         </div>
                       );
                     }
                   })()}

                   {phase === GamePhase.DAY_DISCUSSION && speakingQueue.length === 0 && (
                     <div className="w-full bg-rose-600/50 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2">
                       <AlertCircle className="w-4 h-4 animate-pulse"/>
                       {language === 'zh' ? '⏳ 所有人发言完毕，即将进入公投...' : language === 'en' ? '⏳ All finished, entering voting...' : '⏳ 모두 완료, 투표로...'}
                     </div>
                   )}

                   {phase === GamePhase.VOTING && (
                     <button onClick={() => processVotingPhase(0)} className={`w-full py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all ${isHumanAlive ? 'bg-rose-600/50 hover:bg-rose-600' : 'bg-rose-600 hover:bg-rose-500'}`}>
                       <FastForward className="w-4 h-4"/> {isHumanAlive ? t('settleVoting', language) : t('abstainVote', language)}
                     </button>
                   )}

                 </div>
                 {phase === GamePhase.GAME_OVER && (
                   <div className="flex flex-col gap-3">
                     <button onClick={() => startGame(selectedRole)} className="w-full bg-indigo-600 hover:bg-indigo-500 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all">
                       {t('playAgain', language)}
                     </button>
                     <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                       <h4 className="text-sm font-bold text-slate-300 mb-3">
                         {language === 'zh' ? '🎭 身份揭晓' : language === 'en' ? '🎭 Roles Revealed' : '🎭 신분 공개'}
                       </h4>
                       <div className="grid grid-cols-3 gap-2 text-xs">
                         {players.map(p => (
                           <div key={p.id} className={`p-2 rounded-lg text-center ${
                             p.role === Role.WOLF ? 'bg-red-900/30 text-red-300' :
                             p.role === Role.VILLAGER ? 'bg-emerald-900/30 text-emerald-300' :
                             'bg-purple-900/30 text-purple-300'
                           }`}>
                             <div className="font-bold">{p.id}号</div>
                             <div>{p.role}</div>
                           </div>
                         ))}
                       </div>
                     </div>
                   </div>
                 )}
              </div>
            </div>
          </div>
        )}

        {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
      </div>
    </main>
  );
}
