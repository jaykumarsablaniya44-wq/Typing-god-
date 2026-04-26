/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const WORDS = [
  "algorithm", "binary", "compiler", "database", "encryption", "framework", "gateway", "hardware", "interface", "javascript",
  "kernel", "latency", "metadata", "network", "object", "protocol", "quantum", "runtime", "software", "terminal",
  "variable", "workflow", "explorer", "developer", "infinity", "universe", "galactic", "nebula", "starlight", "cosmic",
  "velocity", "physics", "geometry", "chemistry", "biology", "history", "freedom", "justice", "courage", "victory",
  "balance", "harmony", "silence", "echoing", "shadow", "radiant", "vibrant", "fragile", "ancient", "mystery",
  "system", "logic", "module", "string", "boolean", "integer", "float", "array", "pointer", "syntax",
  "dynamic", "static", "public", "private", "protected", "abstract", "virtual", "constant", "function", "method"
];

export const SENTENCES = [
  "The quick brown fox jumps over the lazy dog.",
  "Programming is the art of telling a computer what to do.",
  "Coding is a superpower that allows you to build anything.",
  "Type your way to victory and become the ultimate typing god.",
  "Accuracy is more important than speed when you are starting out.",
  "A journey of a thousand miles begins with a single keystroke.",
  "In the world of code, logic is the only law that matters.",
  "Mastering the keyboard is the first step to digital enlightenment.",
  "Keep your eyes on the screen and your fingers on the home row.",
  "The neon glow of the terminal reflects the ambition of the coder."
];

export const NUMBERS = "0123456789".split("");
export const SYMBOLS = "!@#$%^&*()_+-=[]{}|;':\",./<>?".split("");

export const RANKS = [
  { minXp: 0, title: "Beginner", color: "text-slate-400" },
  { minXp: 1000, title: "Fast Learner", color: "text-cyan-400" },
  { minXp: 5000, title: "Speed Master", color: "text-purple-400" },
  { minXp: 15000, title: "Keyboard King", color: "text-amber-400" },
  { minXp: 50000, title: "Typing Legend", color: "text-red-500" },
  { minXp: 100000, title: "TYPING GOD", color: "text-white font-black animate-pulse shadow-white" }
];

export const BADGES = [
  { id: "first_game", title: "Initiation", description: "Complete your first game", icon: "LucideGamepad2" },
  { id: "wpm_50", title: "Steady Hand", description: "Reach 50 WPM", icon: "LucideWind" },
  { id: "wpm_100", title: "Sonic Boom", description: "Reach 100 WPM", icon: "LucideZap" },
  { id: "acc_100", title: "Sniper", description: "100% Accuracy in a game", icon: "LucideTarget" },
  { id: "streak_50", title: "Unstoppable", description: "Reach a 50 combo streak", icon: "LucideFlame" }
];

export const GAME_MODES = [
  { id: 'classic', title: 'Classic', desc: 'Type random words fast', icon: 'LucideKeyboard' },
  { id: 'sentence', title: 'Sentence', desc: 'Full semantic sentences', icon: 'LucideType' },
  { id: 'rush', title: 'Speed Rush', desc: '60 second challenge', icon: 'LucideTimer' },
  { id: 'accuracy', title: 'Accuracy', desc: 'Mistakes reduce score', icon: 'LucideCheckCircle' },
  { id: 'survival', title: 'Survival', desc: 'One mistake = Game Over', icon: 'LucideHeart' },
  { id: 'hardcore', title: 'Hardcore', desc: 'Speed increases over time', icon: 'LucideSkull' },
  { id: 'numbers', title: 'Numbers', desc: 'Numeric practice', icon: 'LucideHash' },
  { id: 'symbols', title: 'Symbols', desc: 'Special character practice', icon: 'LucideCode2' },
];
