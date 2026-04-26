/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const STORIES = {
  motivational: [
    "Your limitations are only in your imagination. Push yourself, because no one else is going to do it for you. Sometimes later becomes never. Do it now. Great things never come from comfort zones.",
    "Dream it. Wish it. Do it. Success doesn't just find you. You have to go out and get it. The harder you work for something, the greater you'll feel when you achieve it. Don't stop when you're tired. Stop when you're done.",
    "Wake up with determination. Go to bed with satisfaction. Do something today that your future self will thank you for. Little things make big days. It's going to be hard, but hard does not mean impossible."
  ],
  funny: [
    "I'm on a seafood diet. I see food and I eat it. My bed is a magical place where I suddenly remember everything I forgot to do. I told my wife she was drawing her eyebrows too high. She looked surprised.",
    "I haven't slept for ten days, because that would be too long. Parallel lines have so much in common. It’s a shame they’ll never meet. My wife told me to stop impersonating a flamingo. I had to put my foot down.",
    "I used to play piano by ear, but now I use my hands. I'm reading a book on anti-gravity. It's impossible to put down. I'd tell you a chemistry joke but I know I wouldn't get a reaction."
  ],
  action: [
    "The engines roared as the starfighter jumped into hyperspace, leaving the neon-lit city of New Tokyo far behind. Laser fire streaked through the void, illuminating the debris of the asteroid belt.",
    "He tightened his grip on the steering wheel, drifting through the tight corner of the mountain pass. The sunset reflected on the hood of his chrome-plated vehicle as the sirens wailed in the distance.",
    "The hacker's fingers danced across the holographic interface, bypassing Tier-1 security in seconds. Access granted. The mainframe hummed as the data began to dump onto his portable drive."
  ],
  gaming: [
    "The boss's health bar flickered red as the final cooldown reset. One more hit. The raid party cheered as the legendary loot dropped from the sky. Victory at last, but the grind never truly ends.",
    "He spawned in the middle of a chaotic battlefield, surrounded by smoke and the sound of distant explosions. He checked his inventory: one medkit, a handful of ammo, and a dream of being the last man standing.",
    "Level up! The golden light enveloped the character as new skills were unlocked in the talent tree. The open world awaited, filled with hidden treasures and dangerous dragons lurking in the shadows."
  ],
  horror: [
    "The floorboards creaked in the empty house, though no one had lived there for decades. A cold draft blew through the hallway, extinguishing the single candle he held. Then, a whisper touched his ear.",
    "He looked in the mirror, but his reflection didn't move. It just stood there, smiling a wide, jagged smile that reached its ears. The lights flickered, and when they came back, the reflection was gone.",
    "Every night at exactly three in the morning, the scratching starts behind the wallpaper. It sounds like long, thin fingers trying to find a way out. Tonight, the wallpaper started to tear."
  ]
};

export const WORDS = [
  "algorithm", "binary", "compiler", "database", "encryption", "framework", "gateway", "hardware", "interface", "javascript",
  "kernel", "latency", "metadata", "network", "object", "protocol", "quantum", "runtime", "software", "terminal",
  "variable", "workflow", "explorer", "developer", "infinity", "universe", "galactic", "nebula", "starlight", "cosmic",
  "velocity", "physics", "geometry", "chemistry", "biology", "history", "freedom", "justice", "courage", "victory"
];

export const NUMBERS = "0123456789".split("");
export const SYMBOLS = "!@#$%^&*()_+-=[]{}|;':\",./<>?".split("");

export const RANKS = [
  { minWpm: 0, title: "Beginner", grade: "F", color: "text-slate-400" },
  { minWpm: 20, title: "Average", grade: "D", color: "text-cyan-400" },
  { minWpm: 40, title: "Good", grade: "C", color: "text-blue-400" },
  { minWpm: 60, title: "Fast", grade: "B", color: "text-purple-400" },
  { minWpm: 80, title: "Pro", grade: "A", color: "text-amber-400" },
  { minWpm: 100, title: "Master", grade: "S", color: "text-red-500" },
  { minWpm: 120, title: "TYPING GOD", grade: "SSS", color: "text-white font-black animate-pulse" }
];

export const BADGES = [
  { id: "first_game", title: "Initiation", description: "Complete your first game", icon: "Gamepad2" },
  { id: "wpm_50", title: "Steady Hand", description: "Reach 50 WPM", icon: "Wind" },
  { id: "wpm_100", title: "Sonic Boom", description: "Reach 100 WPM", icon: "Zap" },
  { id: "acc_100", title: "Sniper", description: "100% Accuracy in a game", icon: "Target" },
  { id: "streak_50", title: "Unstoppable", description: "Reach a 50 combo streak", icon: "Flame" }
];

export const GAME_MODES = [
  { id: 'classic', title: 'Classic', desc: 'Type random words fast', icon: 'Keyboard' },
  { id: 'story', title: 'Story Mode', desc: 'Immersive themed stories', icon: 'BookOpen' },
  { id: 'rush', title: '1-Min Rush', desc: 'Speed challenge', icon: 'Timer' },
  { id: 'survival', title: 'Survival', desc: 'No mistakes allowed', icon: 'Skull' },
  { id: 'practice', title: 'Practice', desc: 'Chill typing with no pressure', icon: 'Coffee' },
];
