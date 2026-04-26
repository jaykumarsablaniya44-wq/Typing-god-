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
  Award,
  Volume2,
  VolumeX,
  Keyboard,
  BookOpen,
  Timer as TimerIcon,
  Skull,
  Coffee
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
  const [gameDuration, setGameDuration] = useState(60);
  const { progress, settings, setSettings, updateProgress } = usePersistentStore();
  
  const {
    text,
    userInput,
    isActive,
    isFinished,
    isCountingDown,
    countdown,
    timeLeft,
    stats,
    handleInput,
    restart,
    startWithCountdown,
    mistakeIndices
  } = useGameEngine(selectedMode, settings.difficulty, gameDuration);

  const inputRef = useRef<HTMLInputElement>(null);

  // Play sound on input
  const prevInputLength = useRef(0);
  useEffect(() => {
    if (userInput.length > prevInputLength.current && settings.soundEnabled) {
      const lastChar = userInput[userInput.length - 1];
      const correctChar = text[userInput.length - 1];
      if (lastChar === correctChar) {
        SOUNDS.KEYPRESS();
      } else {
        SOUNDS.ERROR();
      }
    } else if (userInput.length < prevInputLength.current && settings.soundEnabled) {
      SOUNDS.BACKSPACE();
    }
    prevInputLength.current = userInput.length;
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

  const currentRank = RANKS.find(r => stats.wpm >= r.minWpm) || RANKS[0];
  const careerRank = RANKS.find(r => progress.bestWpm >= r.minWpm) || RANKS[0];

  const startLevel = (mode: GameMode) => {
    setSelectedMode(mode);
    setView('game');
    restart();
    // Input focused by countdown timer completion usually, but we focus on interaction
  };

  const toggleSound = () => setSettings({ ...settings, soundEnabled: !settings.soundEnabled });

  return (
    <div className={`min-h-screen bg-grid ${settings.theme === 'dark' ? 'bg-[#0a0a0c]' : 'bg-slate-50 text-slate-900'} transition-colors duration-500 overflow-x-hidden`}>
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
              <span className={`text-xs font-bold uppercase tracking-widest ${careerRank.color}`}>{careerRank.title}</span>
              <div className="w-48 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(progress.bestWpm / 120) * 100}%` }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-600"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleSound}
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-all"
              >
                {settings.soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
              </button>
              <button 
                onClick={() => setView('stats')}
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-all"
              >
                <BarChart3 size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12 pb-20"
            >
              <div className="text-center space-y-4 py-12">
                <motion.h2 
                  className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                >
                  UNLEASH YOUR <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">STRIKE SPEED</span>
                </motion.h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium">
                  Real mechanical sounds. AI-powered story changing. Pro-level results. 
                  Ascend beyond the limits of mortal speed.
                </p>
              </div>

              {/* Timer Selection */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                {[15, 30, 60, 120].map(t => (
                  <button
                    key={t}
                    onClick={() => setGameDuration(t)}
                    className={`px-6 py-2 rounded-full border border-white/5 font-black uppercase text-sm transition-all ${gameDuration === t ? 'bg-cyan-500 text-white shadow-[0_0_20px_rgba(34,211,238,0.4)]' : 'bg-slate-900/50 text-slate-400 hover:text-white'}`}
                  >
                    {t}s
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {GAME_MODES.map((mode) => {
                  const IconComp = mode.id === 'classic' ? Keyboard : mode.id === 'story' ? BookOpen : mode.id === 'rush' ? TimerIcon : mode.id === 'survival' ? Skull : Coffee;
                  return (
                    <motion.div
                      key={mode.id}
                      whileHover={{ y: -8, scale: 1.02 }}
                      onClick={() => startLevel(mode.id as GameMode)}
                      className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl cursor-pointer group transition-all hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                    >
                      <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-cyan-500 transition-colors">
                        <IconComp className="text-slate-400 group-hover:text-white" size={24} />
                      </div>
                      <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">{mode.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed font-medium">{mode.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Zap size={32} />
                  </div>
                  <h4 className="font-black uppercase tracking-tight text-xl">Mechanical Audio</h4>
                  <p className="text-sm text-slate-400">Synthesized high-fidelity key click sounds for ultimate immersion.</p>
                </div>
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <BookOpen size={32} />
                  </div>
                  <h4 className="font-black uppercase tracking-tight text-xl">Dynamic Stories</h4>
                  <p className="text-sm text-slate-400">Over 500+ unique pieces of text that load randomly every game session.</p>
                </div>
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <BarChart3 size={32} />
                  </div>
                  <h4 className="font-black uppercase tracking-tight text-xl">Pro Analytics</h4>
                  <p className="text-sm text-slate-400">Detailed breakdown of WPM, CPM, accuracy, and career rank progression.</p>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Stats Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatBox label="WPM" value={stats.wpm} color="from-cyan-500 to-cyan-400" icon={<Zap size={14}/>} />
                <StatBox label="Accuracy" value={`${stats.accuracy}%`} color="from-green-500 to-green-400" icon={<Target size={14}/>} />
                <StatBox label="Combo" value={stats.combo} color="from-orange-500 to-red-500" icon={<Flame size={14}/>} />
                <StatBox label="Time" value={`${timeLeft}s`} color="from-purple-500 to-pink-500" icon={<Clock size={14}/>} />
              </div>

              {/* Game Area */}
              <div className="space-y-6 relative">
                <div className="flex items-center justify-between px-2">
                   <button onClick={() => setView('home')} className="p-2 bg-slate-900 rounded-lg text-slate-400 hover:text-white flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all">
                     <ChevronLeft size={14} /> Exit
                   </button>
                   <div className="px-4 py-1 bg-slate-900 rounded-full text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] border border-white/5">
                     {selectedMode} Mode • {gameDuration}s
                   </div>
                   <button onClick={restart} className="p-2 bg-slate-900 rounded-lg text-slate-400 hover:text-white flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all">
                     <RotateCcw size={14} /> Reset
                   </button>
                </div>

                <div className="relative group">
                  <TypingArea text={text} userInput={userInput} mistakeIndices={mistakeIndices} />
                  
                  <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onChange={handleInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-default"
                    autoFocus
                  />
                  
                  {isCountingDown && (
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md rounded-2xl z-20"
                    >
                      <motion.span 
                        key={countdown}
                        initial={{ scale: 2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-9xl font-black text-cyan-400 text-glow"
                      >
                        {countdown}
                      </motion.span>
                      <span className="text-xl font-bold uppercase tracking-[0.5em] text-white mt-4">Get Ready</span>
                    </motion.div>
                  )}

                  {!isActive && !isCountingDown && userInput.length === 0 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-slate-950/40 backdrop-blur-[2px] rounded-2xl pointer-events-none"
                    >
                      <div className="flex flex-col items-center gap-4">
                        <div className="px-8 py-4 bg-cyan-500 rounded-full text-white font-black uppercase text-lg shadow-[0_0_30px_rgba(34,211,238,0.5)] animate-bounce">
                          Space to start
                        </div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">or any alpha key</span>
                      </div>
                    </motion.div>
                  )}
                  
                  {stats.combo > 15 && (
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center select-none"
                    >
                       <span className="text-orange-500 font-black text-2xl drop-shadow-[0_0_15px_rgba(249,115,22,0.8)] flex items-center gap-2">
                         <Flame size={24} /> STREAKING!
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
              className="max-w-2xl mx-auto bg-slate-950 shadow-2xl rounded-[3rem] border border-white/5 overflow-hidden ring-1 ring-white/10"
            >
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-12 text-center relative">
                <div className="absolute inset-0 bg-black/20" />
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="relative z-10"
                >
                  <Trophy className="mx-auto text-white mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]" size={64} />
                  <h3 className="text-5xl font-black uppercase tracking-tighter italic text-white">TEST <span className="text-cyan-200">VERIFIED</span></h3>
                  <div className="mt-4 flex items-center justify-center gap-4">
                     <span className="text-white/60 font-bold uppercase tracking-widest text-xs">Final Grade:</span>
                     <span className="text-6xl font-black text-white/90 italic drop-shadow-lg">{currentRank.grade}</span>
                  </div>
                </motion.div>
              </div>

              <div className="p-10 space-y-8">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 flex flex-col items-center">
                    <span className="text-4xl font-black text-cyan-400">{stats.wpm}</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Speed WPM</span>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 flex flex-col items-center">
                    <span className="text-4xl font-black text-blue-400">{stats.cpm}</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Chars CPM</span>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 flex flex-col items-center">
                    <span className="text-4xl font-black text-green-400">{stats.accuracy}%</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Accuracy</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 text-sm">
                   <div className="space-y-4">
                      <div className="flex items-center justify-between opacity-60">
                        <span className="font-bold uppercase tracking-widest text-[10px]">Mistakes</span>
                        <span className="font-black text-red-500">{stats.mistakes}</span>
                      </div>
                      <div className="flex items-center justify-between opacity-60">
                        <span className="font-bold uppercase tracking-widest text-[10px]">Max Combo</span>
                        <span className="font-black text-orange-500">{stats.maxCombo}</span>
                      </div>
                   </div>
                   <div className="space-y-4 font-medium">
                      <div className="flex items-center justify-between opacity-60">
                        <span className="font-bold uppercase tracking-widest text-[10px]">Typed Ratio</span>
                        <span className="font-black text-white">{stats.totalTyped} chars</span>
                      </div>
                      <div className="flex items-center justify-between opacity-60">
                        <span className="font-bold uppercase tracking-widest text-[10px]">XP EARNED</span>
                        <span className="font-black text-purple-400">+{Math.floor((stats.wpm * 2) + (stats.accuracy * 5))}</span>
                      </div>
                   </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button 
                    onClick={() => startLevel(selectedMode)} 
                    className="flex-1 bg-cyan-500 text-white py-5 rounded-2xl font-black uppercase text-sm hover:scale-[1.02] shadow-[0_10px_20px_-5px_rgba(6,182,212,0.4)] transition-all"
                  >
                    Repeat Mission
                  </button>
                  <button 
                    onClick={() => setView('home')} 
                    className="flex-1 bg-slate-800 text-white py-5 rounded-2xl font-black uppercase text-sm hover:bg-slate-700 transition-colors"
                  >
                    Return Base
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
                  <h2 className="text-4xl font-black uppercase tracking-tight italic">Mission <span className="text-cyan-400">Archives</span></h2>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Career Stats */}
                  <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] space-y-8">
                     <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight">
                       <Award className="text-amber-400" size={24} /> Elite Metrics
                     </h3>
                     <div className="space-y-6">
                        <div className="flex items-center justify-between p-6 bg-slate-950 rounded-3xl border border-white/5 ring-1 ring-white/5">
                           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Best Speed</span>
                           <span className="text-3xl font-black text-cyan-400">{progress.bestWpm} <span className="text-xs">WPM</span></span>
                        </div>
                        <div className="flex items-center justify-between p-6 bg-slate-950 rounded-3xl border border-white/5 ring-1 ring-white/5">
                           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Peak Acc</span>
                           <span className="text-3xl font-black text-green-400">{progress.bestAccuracy}%</span>
                        </div>
                        <div className="flex items-center justify-between p-6 bg-slate-950 rounded-3xl border border-white/5 ring-1 ring-white/5">
                           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Credit Score</span>
                           <span className="text-3xl font-black text-purple-400">{progress.totalXp}</span>
                        </div>
                     </div>
                  </div>

                  {/* Badges */}
                  <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] space-y-8">
                     <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight">
                       <Trophy className="text-cyan-400" size={24} /> Hall of Valor
                     </h3>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {BADGES.map(badge => {
                          const isUnlocked = progress.bestWpm >= (badge.id === 'wpm_50' ? 50 : badge.id === 'wpm_100' ? 100 : 0);
                          return (
                            <div key={badge.id} className={`p-6 rounded-3xl border text-center flex flex-col items-center gap-3 transition-all ${isUnlocked ? 'bg-cyan-500/10 border-cyan-500/50 grayscale-0' : 'bg-white/5 border-white/5 grayscale pointer-events-none'}`}>
                               <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isUnlocked ? 'bg-cyan-500 text-white shadow-[0_20px_30px_-10px_rgba(6,182,212,0.5)]' : 'bg-slate-800 text-slate-500'}`}>
                                 <Award size={28} />
                               </div>
                               <div className="space-y-1">
                                 <span className="text-xs font-black uppercase tracking-tighter block">{badge.title}</span>
                                 <span className="text-[10px] text-slate-500 uppercase font-bold leading-tight">{badge.description}</span>
                               </div>
                            </div>
                          );
                        })}
                     </div>
                  </div>
               </div>

               {/* Recent History */}
               <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem]">
                  <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight mb-8">
                    <BarChart3 className="text-purple-400" size={24} /> Flight History
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-white/5 pb-6">
                          <th className="pb-6">Timestamp</th>
                          <th className="pb-6">Operation</th>
                          <th className="pb-6">Velocity</th>
                          <th className="pb-6">Integrity</th>
                          <th className="pb-6">Earnings</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {progress.history.slice().reverse().map((h, i) => (
                          <tr key={i} className="group hover:bg-white/5 transition-colors">
                             <td className="py-6 text-[10px] font-black uppercase text-slate-500">{new Date(h.date).toLocaleString()}</td>
                             <td className="py-6 text-xs font-black uppercase tracking-tight text-white">{h.mode}</td>
                             <td className="py-6 font-black text-cyan-400 italic">{h.wpm} <span className="text-[10px] opacity-40">WPM</span></td>
                             <td className="py-6 text-green-400 font-bold">{h.accuracy}%</td>
                             <td className="py-6 text-purple-400 font-black">+{h.xpEarned} XP</td>
                          </tr>
                        ))}
                        {progress.history.length === 0 && (
                          <tr>
                            <td colSpan={5} className="py-20 text-center text-slate-500 text-sm italic font-medium">No missions recorded. Initiate training at once.</td>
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

      {/* Persistence Ticker */}
      <div className="fixed bottom-0 left-0 w-full px-6 py-3 bg-black/80 backdrop-blur-md border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] z-50 pointer-events-none">
         <div className="flex items-center gap-4">
           <span>Session Status: <span className="text-cyan-400">Stable</span></span>
           <span className="hidden sm:inline">Network: <span className="text-cyan-400">Offline Ready</span></span>
         </div>
         <div className="flex items-center gap-4">
           <span className="hidden sm:inline">System: <span className="text-cyan-400">Typing God v2.1</span></span>
           <span>Build: <span className="text-cyan-400">Ascension</span></span>
         </div>
      </div>
    </div>
  );
}

