// utils/ensureSlots.js
"use strict";

import { isBrowser } from './isBrowser.js';

export function ensureSlots(array, minSlots, placeholder) {
  if (!isBrowser()) return;

  if (!Array.isArray(array)) array = [];
  while (array.length < minSlots) {
    array.push(placeholder);
  }
  return array;
}

if (typeof window !== 'undefined') window.ensureSlots = ensureSlots;
