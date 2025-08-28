// utils/playSafe.js
"use strict";

import { isBrowser } from './isBrowser.js';

export function playSafe(audioObj, { volume = 1, reset = true } = {}) {
  if (!isBrowser()) return;

  if (!audioObj) return;
  if (reset) audioObj.currentTime = 0;
  audioObj.volume = volume;
  return audioObj.play().catch(() => {});
}

if (typeof window !== 'undefined') window.playSafe = playSafe;
