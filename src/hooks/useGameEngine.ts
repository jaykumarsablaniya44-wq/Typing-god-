/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { WORDS, SENTENCES, NUMBERS, SYMBOLS } from '../constants';
import { GameMode, GameStats, Difficulty } from '../types';

export const useGameEngine = (mode: GameMode, difficulty: Difficulty, wordLimit: number = 25) => {
  const [text, setText] = useState<string>("");
  const [userInput, setUserInput] = useState<string>("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [stats, setStats] = useState<GameStats>({
    wpm: 0,
    cpm: 0,
    accuracy: 0,
    mistakes: 0,
    combo: 0,
    maxCombo: 0,
    xp: 0,
    level: 1
  });
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const mistakeIndices = useRef<Set<number>>(new Set());

  const generateText = useCallback(() => {
    let source: string[] = [];
    switch (mode) {
      case 'classic': source = WORDS; break;
      case 'sentence': source = SENTENCES; break;
      case 'rush': source = WORDS; break;
      case 'accuracy': source = WORDS; break;
      case 'numbers': source = NUMBERS; break;
      case 'symbols': source = SYMBOLS; break;
      default: source = WORDS;
    }

    if (mode === 'sentence') {
      const sentence = source[Math.floor(Math.random() * source.length)];
      setText(sentence);
    } else {
      const selected = [];
      for (let i = 0; i < wordLimit; i++) {
        selected.push(source[Math.floor(Math.random() * source.length)]);
      }
      setText(selected.join(" "));
    }
    setUserInput("");
    setStartTime(null);
    setEndTime(null);
    setIsActive(false);
    setIsFinished(false);
    mistakeIndices.current.clear();
    setStats(s => ({ ...s, combo: 0, wpm: 0, accuracy: 0, mistakes: 0 }));
  }, [mode, wordLimit]);

  useEffect(() => {
    generateText();
  }, [generateText]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!isActive && !isFinished) {
      setIsActive(true);
      setStartTime(Date.now());
    }

    if (isFinished) return;

    // Prevent backspace if mode is Survival/Hardcore? (optional feature)
    // For now, let typical typing
    
    const lastCharIndex = value.length - 1;
    if (lastCharIndex >= 0) {
      const isCorrect = value[lastCharIndex] === text[lastCharIndex];
      
      if (!isCorrect) {
        mistakeIndices.current.add(lastCharIndex);
        setStats(prev => ({
          ...prev,
          mistakes: mistakeIndices.current.size,
          combo: 0
        }));
        
        // Survival Mode Check
        if (mode === 'survival') {
          setIsActive(false);
          setIsFinished(true);
          setEndTime(Date.now());
        }
      } else {
        setStats(prev => ({
          ...prev,
          combo: prev.combo + 1,
          maxCombo: Math.max(prev.maxCombo, prev.combo + 1)
        }));
      }
    }

    setUserInput(value);

    // Calculate real-time stats
    if (startTime) {
      const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
      const charsTyped = value.length;
      const wpm = Math.floor((charsTyped / 5) / timeElapsed) || 0;
      const accuracy = Math.floor(((charsTyped - mistakeIndices.current.size) / charsTyped) * 100) || 100;
      
      setStats(prev => ({ ...prev, wpm, accuracy }));
    }

    if (value.length === text.length) {
      setIsActive(false);
      setIsFinished(true);
      setEndTime(Date.now());
    }
  };

  const restart = () => {
    generateText();
  };

  return {
    text,
    userInput,
    isActive,
    isFinished,
    stats,
    handleInput,
    restart,
    mistakeIndices: mistakeIndices.current
  };
};
