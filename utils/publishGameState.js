// utils/publishGameState.js
"use strict";

import { isBrowser } from './isBrowser.js';
import { state } from '../state.js';
import { getGameStateSnapshot } from './getGameStateSnapshot.js';

export function publishGameState(overrides = {}) {
  if (!isBrowser()) return;

  // Se non abbiamo canale Ably, esci subito
  if (!state?.ablyChannel) return;

  // Costruisci snapshot dal singleton
  const snapshot = getGameStateSnapshot();

  const payload = {
    ...snapshot,
    turnTimer: state.turnTimer,
    ...overrides
  };

  state.ablyChannel.publish('game-state', payload);
}

if (typeof window !== 'undefined') window.publishGameState = publishGameState;
