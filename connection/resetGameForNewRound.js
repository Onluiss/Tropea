// connection/resetGameForNewRound.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { publish } from '../utils/publish.js';
import { state } from '../state.js';

export function resetGameForNewRound() {
  if (!isBrowser()) return;

  // 1. niente più snapshot da ricaricare
  window.gameStateMessage = null;

  // 2. RESET globale
  publish(state.ablyChannel, 'reset-game');

  // 3. piccolo delay per dare tempo al reset di propagarsi
  setTimeout(() => {
    if (!isBrowser()) return;
    publish(state.ablyChannel, 'game-started');
  }, 50);
}

if (typeof window !== 'undefined') window.resetGameForNewRound = resetGameForNewRound;