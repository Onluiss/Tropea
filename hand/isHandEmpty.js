"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';

export function isHandEmpty() {
  if (!isBrowser()) return;

  const hand = state.playerHands[state.userName];
  return !hand || hand.every(card => card === null);
}

if (typeof window !== 'undefined') window.isHandEmpty = isHandEmpty;
