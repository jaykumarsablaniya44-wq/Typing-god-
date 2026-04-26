/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface TypingAreaProps {
  text: string;
  userInput: string;
  mistakeIndices: Set<number>;
}

export const TypingArea = ({ text, userInput, mistakeIndices }: TypingAreaProps) => {
  const hasRecentMistake = mistakeIndices.has(userInput.length - 1);

  return (
    <motion.div 
      animate={hasRecentMistake ? { x: [-4, 4, -4, 4, 0] } : {}}
      transition={{ duration: 0.2 }}
      className="relative font-mono text-2xl leading-relaxed select-none overflow-hidden max-h-[400px] p-10 bg-slate-900/30 rounded-[2rem] border border-white/5 backdrop-blur-md shadow-2xl"
    >
      <div className="flex flex-wrap gap-y-3">
        {text.split("").map((char, i) => {
          let colorClass = "text-slate-600";
          let isCurrent = userInput.length === i;
          let hasMistake = mistakeIndices.has(i);
          let isTyped = i < userInput.length;

          if (isTyped) {
            if (hasMistake) colorClass = "text-red-500 bg-red-500/10";
            else colorClass = "text-cyan-400 font-bold";
          }

          return (
            <span
              key={i}
              className={`
                relative px-[0.5px] rounded transition-all duration-75
                ${colorClass}
                ${isCurrent ? 'text-white' : ''}
              `}
            >
              {char === " " ? "\u00A0" : char}
              {isCurrent && (
                <motion.div
                  layoutId="caret"
                  className="absolute -bottom-1 left-0 w-full h-[3px] bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,1)] z-10"
                  initial={false}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                />
              )}
            </span>
          );
        })}
      </div>
    </motion.div>
  );
};
