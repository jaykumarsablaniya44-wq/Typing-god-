/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface KeyboardProps {
  activeKey: string;
  mistakeKeys: Set<string>;
}

const ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"]
];

export const VirtualKeyboard = ({ activeKey, mistakeKeys }: KeyboardProps) => {
  return (
    <div className="flex flex-col gap-2 p-6 bg-slate-900/40 rounded-3xl border border-slate-800/50 backdrop-blur-xl max-w-2xl mx-auto">
      {ROWS.map((row, i) => (
        <div key={i} className="flex justify-center gap-2" style={{ paddingLeft: `${i * 20}px` }}>
          {row.map(key => {
            const isActive = activeKey.toLowerCase() === key;
            const isMistake = mistakeKeys.has(key);
            
            return (
              <motion.div
                key={key}
                animate={{
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isActive ? 'rgba(6, 182, 212, 0.8)' : isMistake ? 'rgba(239, 68, 68, 0.4)' : 'rgba(30, 41, 59, 0.5)',
                  boxShadow: isActive ? '0 0 15px rgba(6, 182, 212, 0.6)' : 'none'
                }}
                className={`
                  w-12 h-12 flex items-center justify-center rounded-lg border border-slate-700/50
                  text-slate-100 font-mono text-lg uppercase transition-colors
                `}
              >
                {key}
              </motion.div>
            );
          })}
        </div>
      ))}
      <div className="flex justify-center mt-2">
        <div className={`w-64 h-10 rounded-lg border border-slate-700/50 flex items-center justify-center ${activeKey === ' ' ? 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)]' : 'bg-slate-800/50'}`}>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Space</span>
        </div>
      </div>
    </div>
  );
};
