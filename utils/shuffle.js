"use strict";

import { isBrowser } from './isBrowser.js';

export function shuffle(array) {
  if (!isBrowser()) return;

  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

if (typeof window !== 'undefined') window.shuffle = shuffle;
