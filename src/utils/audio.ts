/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Realistic Mechanical Keyboard Sounds (Synthesized)
export const playSound = (freq: number, type: OscillatorType = 'sine', duration: number = 0.1, gainValue: number = 0.1) => {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(freq * 2, ctx.currentTime);

  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + duration);
};

export const SOUNDS = {
  // Mechanical "Clack"
  KEYPRESS: () => {
    playSound(400, 'square', 0.05, 0.05);
    playSound(800, 'sine', 0.03, 0.02);
  },
  
  // Lower "Thud" for backspace
  BACKSPACE: () => {
    playSound(150, 'sawtooth', 0.1, 0.05);
  },

  // "Ping" for Enter
  ENTER: () => {
    playSound(600, 'sine', 0.2, 0.05);
    playSound(1200, 'sine', 0.1, 0.02);
  },

  // Error buzz
  ERROR: () => {
    playSound(80, 'sawtooth', 0.15, 0.1);
  },

  // Success chime
  SUCCESS: () => {
    const freqs = [523.25, 659.25, 783.99, 1046.50];
    freqs.forEach((f, i) => {
      setTimeout(() => playSound(f, 'sine', 0.15, 0.05), i * 100);
    });
  }
};
