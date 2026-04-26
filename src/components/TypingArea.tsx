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
  return (
    <div className="relative font-mono text-2xl leading-relaxed select-none overflow-hidden max-h-[300px] p-8 bg-slate-900/20 rounded-2xl border border-slate-800/30">
      <div className="flex flex-wrap gap-y-2">
        {text.split("").map((char, i) => {
          let colorClass = "text-slate-500";
          let isCurrent = userInput.length === i;
          let hasMistake = mistakeIndices.has(i);
          let isTyped = i < userInput.length;

          if (isTyped) {
            if (hasMistake) colorClass = "text-red-500 bg-red-500/10";
            else colorClass = "text-cyan-400";
          }

          return (
            <span
              key={i}
              className={`
                relative px-[1px] rounded transition-all duration-150
                ${colorClass}
                ${isCurrent ? 'ring-2 ring-cyan-500 ring-offset-2 ring-offset-slate-950 animate-pulse' : ''}
              `}
            >
              {char === " " ? "\u00A0" : char}
              {isCurrent && (
                <motion.div
                  layoutId="caret"
                  className="absolute -bottom-1 left-0 w-full h-[3px] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  initial={false}
                />
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
};
