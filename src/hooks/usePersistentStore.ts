/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { UserProgress, Settings } from '../types';

const INITIAL_PROGRESS: UserProgress = {
  totalXp: 0,
  bestWpm: 0,
  bestAccuracy: 0,
  rank: "Beginner",
  badges: [],
  history: [],
  weakKeys: {}
};

const DEFAULT_SETTINGS: Settings = {
  soundEnabled: true,
  theme: 'dark',
  difficulty: 'medium',
  fontSize: 24,
  showKeyboard: true
};

export const usePersistentStore = () => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('typing_god_progress');
    return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
  });

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('typing_god_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem('typing_god_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('typing_god_settings', JSON.stringify(settings));
  }, [settings]);

  const updateProgress = (result: { wpm: number, accuracy: number, xp: number, mistakes: number, mode: any }) => {
    setProgress(prev => {
      const newXp = prev.totalXp + result.xp;
      const newHistory = [...prev.history, { 
        date: new Date().toISOString(), 
        mode: result.mode, 
        wpm: result.wpm, 
        accuracy: result.accuracy, 
        xpEarned: result.xp 
      }].slice(-50); // Keep last 50

      return {
        ...prev,
        totalXp: newXp,
        bestWpm: Math.max(prev.bestWpm, result.wpm),
        bestAccuracy: Math.max(prev.bestAccuracy, result.accuracy),
        history: newHistory
      };
    });
  };

  return { progress, setProgress, settings, setSettings, updateProgress };
};
