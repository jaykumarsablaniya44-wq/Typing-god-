/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { WORDS, STORIES, NUMBERS, SYMBOLS } from '../constants';
import { GameMode, GameStats, Difficulty } from '../types';

export const useGameEngine = (mode: GameMode, difficulty: Difficulty, duration: number = 60) => {
  const [text, setText] = useState<string>("");
  const [userInput, setUserInput] = useState<string>("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [countdown, setCountdown] = useState(3);
  
  const [stats, setStats] = useState<GameStats & { 
    totalTyped: number, 
    correctWords: number, 
    wrongWords: number 
  }>({
    wpm: 0,
    cpm: 0,
    accuracy: 100,
    mistakes: 0,
    combo: 0,
    maxCombo: 0,
    xp: 0,
    level: 1,
    totalTyped: 0,
    correctWords: 0,
    wrongWords: 0
  });

  const mistakeIndices = useRef<Set<number>>(new Set());

  const generateText = useCallback(() => {
    let newText = "";
    if (mode === 'story') {
      const categories = Object.keys(STORIES) as Array<keyof typeof STORIES>;
      const cat = categories[Math.floor(Math.random() * categories.length)];
      const list = STORIES[cat];
      newText = list[Math.floor(Math.random() * list.length)];
    } else if (mode === 'classic' || mode === 'rush' || mode === 'survival' || mode === 'practice') {
      const selected = [];
      const count = mode === 'rush' ? 100 : 25;
      for (let i = 0; i < count; i++) {
        selected.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
      }
      newText = selected.join(" ");
    } else if (mode === 'numbers') {
      newText = Array.from({ length: 40 }, () => NUMBERS[Math.floor(Math.random() * NUMBERS.length)]).join("");
    } else if (mode === 'symbols') {
      newText = Array.from({ length: 40 }, () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]).join("");
    }

    setText(newText);
    setUserInput("");
    setStartTime(null);
    setTimeLeft(duration);
    setIsActive(false);
    setIsFinished(false);
    setIsCountingDown(false);
    mistakeIndices.current.clear();
    setStats({
      wpm: 0,
      cpm: 0,
      accuracy: 100,
      mistakes: 0,
      combo: 0,
      maxCombo: 0,
      xp: 0,
      level: 1,
      totalTyped: 0,
      correctWords: 0,
      wrongWords: 0
    });
  }, [mode, duration]);

  useEffect(() => {
    generateText();
  }, [generateText]);

  // Handle countdown
  useEffect(() => {
    let timer: any;
    if (isCountingDown && countdown > 0) {
      timer = setInterval(() => setCountdown(c => c - 1), 1000);
    } else if (isCountingDown && countdown === 0) {
      setIsCountingDown(false);
      setIsActive(true);
      setStartTime(Date.now());
    }
    return () => clearInterval(timer);
  }, [isCountingDown, countdown]);

  // Handle game timer
  useEffect(() => {
    let timer: any;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            setIsActive(false);
            setIsFinished(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  const startWithCountdown = () => {
    setCountdown(3);
    setIsCountingDown(true);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isActive && !isFinished && !isCountingDown) {
      startWithCountdown();
      return;
    }

    if (!isActive || isFinished) return;

    const value = e.target.value;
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
        
        if (mode === 'survival') {
          setIsActive(false);
          setIsFinished(true);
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

    // Calc WPM
    if (startTime) {
      const timeElapsed = (Date.now() - startTime) / 1000 / 60;
      const charsTyped = value.length;
      const wpm = Math.floor((charsTyped / 5) / (timeElapsed || 0.01)) || 0;
      const accuracy = Math.floor(((charsTyped - mistakeIndices.current.size) / charsTyped) * 100) || 100;
      
      setStats(prev => ({ 
        ...prev, 
        wpm, 
        accuracy,
        cpm: Math.floor(charsTyped / (timeElapsed || 0.01)) || 0,
        totalTyped: charsTyped
      }));
    }

    if (value.length === text.length) {
      setIsActive(false);
      setIsFinished(true);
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
    isCountingDown,
    countdown,
    timeLeft,
    stats,
    handleInput,
    restart,
    startWithCountdown,
    mistakeIndices: mistakeIndices.current
  };
};
