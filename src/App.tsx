/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Settings as SettingsIcon, 
  Zap, 
  Target, 
  Flame, 
  Gamepad2, 
  Clock, 
  Layout, 
  ChevronLeft,
  RotateCcw,
  BarChart3,
  Award
} from 'lucide-react';

import { useGameEngine } from './hooks/useGameEngine';
import { usePersistentStore } from './hooks/usePersistentStore';
import { TypingArea } from './components/TypingArea';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { StatBox, NeonButton } from './components/UIElements';
import { GAME_MODES, RANKS, BADGES } from './constants';
import { GameMode, Difficulty } from './types';
import { SOUNDS } from './utils/audio';

export default function App() {
  const [view, setView] = useState<'home' | 'game' | 'results' | 'stats'>('home');
  const [selectedMode, setSelectedMode] = useState<GameMode>('classic');
  const { progress, settings, setSettings, updateProgress } = usePersistentStore();
  
  const {
    text,
    userInput,
    isActive,
    isFinished,
    stats,
    handleInput,
    restart,
    mistakeIndices
  } = useGameEngine(selectedMode, settings.difficulty);

  const inputRef = useRef<HTMLInputElement>(null);

  // Play sound on input
  useEffect(() => {
    if (userInput.length > 0 && settings.soundEnabled) {
      const lastChar = userInput[userInput.length - 1];
      const correctChar = text[userInput.length - 1];
      if (lastChar === correctChar) {
        SOUNDS.KEYPRESS();
      } else {
        SOUNDS.ERROR();
      }
    }
  }, [userInput, settings.soundEnabled, text]);

  // Handle Game Finish
  useEffect(() => {
    if (isFinished && view === 'game') {
      const xp = Math.floor((stats.wpm * 2) + (stats.accuracy * 5) + (stats.maxCombo));
      updateProgress({
        wpm: stats.wpm,
        accuracy: stats.accuracy,
        xp,
        mistakes: stats.mistakes,
        mode: selectedMode
      });
      if (settings.soundEnabled) SOUNDS.SUCCESS();
      setTimeout(() => setView('results'), 1000);
    }
  }, [isFinished, stats, view, selectedMode, updateProgress, settings.soundEnabled]);

  const currentRank = RANKS.find(r => progress.totalXp >= r.minXp) || RANKS[0];
  const nextRank = RANKS[RANKS.indexOf(currentRank) + 1] || currentRank;
  const rankProgress = ((progress.totalXp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp || 1)) * 100;

  const startLevel = (mode: GameMode) => {
    setSelectedMode(mode);
    setView('game');
    restart();
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div className={`min-h-screen bg-grid ${settings.theme === 'dark' ? 'bg-[#0a0a0c]' : 'bg-slate-50 text-slate-900'} transition-colors duration-500`}>
      {/* Navbar */}
      <nav className="border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)]">
              <Zap className="text-white fill-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black italic tracking-tighter uppercase leading-none">Typing <span className="text-cyan-400">God</span></h1>
              <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Elite Trainer</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className={`text-xs font-bold uppercase tracking-widest ${currentRank.color}`}>{currentRank.title}</span>
              <div className="w-48 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${rankProgress}%` }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-600"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setView('stats')}
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-all"
              >
                <BarChart3 size={20} />
              </button>
              <button 
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-all"
              >
                <SettingsIcon size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <motion.h2 
                  className="text-6xl md:text-8xl font-black tracking-tighter leading-none"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                >
                  ASCEND ABOVE <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">THE MORTALS</span>
                </motion.h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                  Master the art of the keystroke. Train with futuristic precision and unlock the potential of your fingers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {GAME_MODES.map((mode) => (
                  <motion.div
                    key={mode.id}
                    whileHover={{ y: -8, scale: 1.02 }}
                    onClick={() => startLevel(mode.id as GameMode)}
                    className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl cursor-pointer group transition-all hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-cyan-500 transition-colors">
                      <Layout className="text-slate-400 group-hover:text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">{mode.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{mode.desc}</p>
                  </motion.div>
                ))}
              </div>
              
              {/* Practice Booster Recommendation */}
              {progress.history.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-widest text-xs">
                      <Zap size={14} /> AI Recommendation
                    </div>
                    <h4 className="text-2xl font-bold">Weak Spot Detected</h4>
                    <p className="text-slate-400 max-w-lg">
                      Your precision drops when typing special characters. We suggest 20 minutes of <strong>Symbols Mode</strong> to sharpen your accuracy.
                    </p>
                  </div>
                  <NeonButton onClick={() => startLevel('symbols')}>Start Recommendation</NeonButton>
                </motion.div>
              )}
            </motion.div>
          )}

          {view === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              {/* Stats Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatBox label="WPM" value={stats.wpm} color="from-cyan-500 to-cyan-400" icon={<Zap size={14}/>} />
                <StatBox label="Accuracy" value={`${stats.accuracy}%`} color="from-green-500 to-green-400" icon={<Target size={14}/>} />
                <StatBox label="Combo" value={stats.combo} color="from-orange-500 to-red-500" icon={<Flame size={14}/>} />
                <StatBox label="Mistakes" value={stats.mistakes} color="from-red-500 to-pink-500" icon={<Clock size={14}/>} />
              </div>

              {/* Game Area */}
              <div className="space-y-8 relative">
                <div className="flex items-center justify-between px-2">
                   <button onClick={() => setView('home')} className="text-slate-400 hover:text-white flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors">
                     <ChevronLeft size={16} /> Exit Game
                   </button>
                   <div className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Press any key to start</div>
                   <button onClick={restart} className="text-slate-400 hover:text-white flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors">
                     <RotateCcw size={16} /> Restart
                   </button>
                </div>

                <div className="relative group">
                  <TypingArea text={text} userInput={userInput} mistakeIndices={mistakeIndices} />
                  
                  {/* Invisible Input for better mobile support and focus control */}
                  <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onChange={handleInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-default"
                    autoFocus
                  />
                  
                  {!isActive && userInput.length === 0 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-slate-950/40 backdrop-blur-[2px] rounded-2xl pointer-events-none"
                    >
                      <div className="px-6 py-3 bg-cyan-500 rounded-full text-white font-black uppercase text-sm shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                        Start Typing...
                      </div>
                    </motion.div>
                  )}
                  
                  {stats.combo > 10 && (
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
                    >
                       <span className="text-orange-500 font-black text-4xl animate-bounce drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]">
                         {stats.combo >= 20 ? '🔥 SUPER COMBO' : 'STREAKING!'}
                       </span>
                    </motion.div>
                  )}
                </div>
              </div>

              {settings.showKeyboard && (
                <VirtualKeyboard 
                  activeKey={userInput.length < text.length ? text[userInput.length] : ""} 
                  mistakeKeys={new Set(Array.from(mistakeIndices).map(idx => text[idx].toLowerCase()))} 
                />
              )}
            </motion.div>
          )}

          {view === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto bg-slate-900 shadow-2xl rounded-[2.5rem] border border-white/5 overflow-hidden"
            >
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-12 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.2)_0%,transparent_70%)]" />
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Trophy className="mx-auto text-amber-400 mb-6 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]" size={64} />
                  <h3 className="text-5xl font-black uppercase tracking-tighter italic">Mission <span className="text-cyan-400">Complete</span></h3>
                  <p className="text-slate-400 mt-2 font-bold tracking-widest uppercase text-xs">Ascension recorded</p>
                </motion.div>
              </div>

              <div className="p-12 space-y-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-6 rounded-3xl border border-white/5 flex flex-col items-center">
                    <span className="text-4xl font-black text-cyan-400">{stats.wpm}</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Final WPM</span>
                  </div>
                  <div className="bg-slate-950 p-6 rounded-3xl border border-white/5 flex flex-col items-center">
                    <span className="text-4xl font-black text-green-400">{stats.accuracy}%</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Accuracy</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm font-bold uppercase">
                    <span className="text-slate-400">XP Gained</span>
                    <span className="text-cyan-400">+{Math.floor((stats.wpm * 2) + (stats.accuracy * 5))}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 w-2/3" />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button 
                    onClick={() => startLevel(selectedMode)} 
                    className="flex-1 bg-white text-black py-4 rounded-2xl font-black uppercase text-sm hover:scale-105 transition-transform"
                  >
                    Play Again
                  </button>
                  <button 
                    onClick={() => setView('home')} 
                    className="flex-1 bg-slate-800 text-white py-4 rounded-2xl font-black uppercase text-sm hover:bg-slate-700 transition-colors"
                  >
                    Dashboard
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'stats' && (
            <motion.div 
               key="stats"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="space-y-12"
            >
               <div className="flex items-center gap-4">
                  <button onClick={() => setView('home')} className="p-3 bg-slate-900 rounded-xl text-slate-400 hover:text-white border border-slate-800 transition-all">
                    <ChevronLeft size={20} />
                  </button>
                  <h2 className="text-4xl font-black uppercase tracking-tight italic">Global <span className="text-cyan-400">Archives</span></h2>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Career Stats */}
                  <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] space-y-8">
                     <h3 className="text-xl font-bold flex items-center gap-2 uppercase tracking-tight">
                       <Award className="text-amber-400" size={20} /> Career Metrics
                     </h3>
                     <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5">
                           <span className="text-xs font-bold uppercase text-slate-500">Best WPM</span>
                           <span className="text-2xl font-black text-cyan-400">{progress.bestWpm}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5">
                           <span className="text-xs font-bold uppercase text-slate-500">Best accuracy</span>
                           <span className="text-2xl font-black text-green-400">{progress.bestAccuracy}%</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5">
                           <span className="text-xs font-bold uppercase text-slate-500">Total XP</span>
                           <span className="text-2xl font-black text-purple-400">{progress.totalXp}</span>
                        </div>
                     </div>
                  </div>

                  {/* Badges */}
                  <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] space-y-8">
                     <h3 className="text-xl font-bold flex items-center gap-2 uppercase tracking-tight">
                       <Trophy className="text-cyan-400" size={20} /> Achievements
                     </h3>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {BADGES.map(badge => {
                          const isUnlocked = progress.bestWpm >= (badge.id === 'wpm_50' ? 50 : badge.id === 'wpm_100' ? 100 : 0);
                          return (
                            <div key={badge.id} className={`p-4 rounded-2xl border flex flex-col items-center text-center gap-2 transition-all ${isUnlocked ? 'bg-cyan-500/10 border-cyan-500/50 grayscale-0' : 'bg-white/5 border-white/5 grayscale pointer-events-none'}`}>
                               <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isUnlocked ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-500'} shadow-[0_0_15px_rgba(6,182,212,0.3)]`}>
                                 <Gamepad2 size={20} />
                               </div>
                               <span className="text-xs font-black uppercase tracking-tighter">{badge.title}</span>
                            </div>
                          );
                        })}
                     </div>
                  </div>
               </div>

               {/* Recent History */}
               <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem]">
                  <h3 className="text-xl font-bold flex items-center gap-2 uppercase tracking-tight mb-8">
                    <BarChart3 className="text-purple-400" size={20} /> Performance Log
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-white/5 pb-4">
                          <th className="pb-4">Date</th>
                          <th className="pb-4">Mode</th>
                          <th className="pb-4">WPM</th>
                          <th className="pb-4">Acc</th>
                          <th className="pb-4">XP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {progress.history.slice().reverse().map((h, i) => (
                          <tr key={i} className="group">
                             <td className="py-4 text-xs font-medium text-slate-400">{new Date(h.date).toLocaleDateString()}</td>
                             <td className="py-4 text-xs font-black uppercase tracking-tight text-white">{h.mode}</td>
                             <td className="py-4 font-black text-cyan-400">{h.wpm}</td>
                             <td className="py-4 text-green-400 font-bold">{h.accuracy}%</td>
                             <td className="py-4 text-purple-400 font-bold">+{h.xpEarned}</td>
                          </tr>
                        ))}
                        {progress.history.length === 0 && (
                          <tr>
                            <td colSpan={5} className="py-12 text-center text-slate-500 text-sm italic font-medium">No missions recorded yet. Take your first flight.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Motivation Ticker */}
      {view === 'game' && isActive && stats.combo > 5 && (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="bg-cyan-500 text-white px-8 py-3 rounded-full font-black uppercase text-sm shadow-[0_0_50px_rgba(34,211,238,0.5)] animate-pulse">
            {stats.wpm > 80 ? 'BEAST MODE ACTIVATED! ⚡' : 'KEEP GOING CHAMPION! ✨'}
          </div>
        </motion.div>
      )}
    </div>
  );
}
