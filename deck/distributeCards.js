// deck/distributeCards.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { setupGameFromState } from '../utils/setupGameFromState.js';
import { setupBriscolaCard } from '../connection/setupBriscolaCard.js';

export function distributeCards() {
  if (!isBrowser()) return;

  if (state.gameStarted || window.gameStateMessage) {
    setupGameFromState();
  } else {
    setupBriscolaCard();
  }
}

if (typeof window !== 'undefined') window.distributeCards = distributeCards;