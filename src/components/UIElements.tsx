/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface StatBoxProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  color: string;
}

export const StatBox = ({ label, value, icon, color }: StatBoxProps) => (
  <motion.div 
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center min-w-[120px] relative overflow-hidden group"
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
    <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1 flex items-center gap-1">
      {icon} {label}
    </div>
    <div className={`text-3xl font-black tracking-tight ${color.replace('from-', 'text-').split(' ')[0]}`}>
      {value}
    </div>
    <div className={`h-1 w-full absolute bottom-0 left-0 bg-gradient-to-r ${color}`} />
  </motion.div>
);

export const NeonButton = ({ children, onClick, active, color = "from-cyan-500 to-blue-600" }: any) => (
  <button
    onClick={onClick}
    className={`
      relative px-6 py-3 rounded-lg font-bold transition-all duration-300
      ${active ? 'scale-105' : 'hover:scale-105'}
      group
    `}
  >
    <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-lg blur-md opacity-20 group-hover:opacity-60 transition-opacity`} />
    <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-lg ${active ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'} transition-opacity`} />
    <span className="relative text-white flex items-center gap-2">{children}</span>
  </button>
);
