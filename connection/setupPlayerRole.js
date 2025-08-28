// connection/setupPlayerRole.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { sub } from '../utils/sub.js';
import { handlePlayerHand } from './handlePlayerHand.js';
import { handleRequestCardsPlayer } from './handleRequestCardsPlayer.js';

export function setupPlayerRole() {
  if (!isBrowser()) return;

  if (!state.playerHandSubscribed) {
    sub(state.ablyChannel, 'player-hand', handlePlayerHand);
    state.playerHandSubscribed = true;
  }

  if (!state.requestCardsSubscribedPlayer) {
    sub(state.ablyChannel, 'request-cards', handleRequestCardsPlayer);
    state.requestCardsSubscribedPlayer = true;
  }
}

if (typeof window !== 'undefined') window.setupPlayerRole = setupPlayerRole;