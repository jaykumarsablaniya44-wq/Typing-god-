/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Simple synthesizer for feedback sounds
export const playSound = (freq: number, type: OscillatorType = 'sine', duration: number = 0.1) => {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  
  gain.gain.setValueAtTime(0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + duration);
};

export const SOUNDS = {
  KEYPRESS: () => playSound(440, 'sine', 0.05),
  ERROR: () => playSound(110, 'sawtooth', 0.1),
  SUCCESS: () => {
    playSound(523.25, 'sine', 0.1);
    setTimeout(() => playSound(659.25, 'sine', 0.1), 100);
    setTimeout(() => playSound(783.99, 'sine', 0.2), 200);
  }
};
