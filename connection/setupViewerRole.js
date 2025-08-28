"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { sub } from '../utils/sub.js';
import { handleDetailsClosed } from './handleDetailsClosed.js';
import { handleCardsRefused } from './handleCardsRefused.js';
import { handleSendCards } from './handleSendCards.js';
import { handleDeckUpdate } from './handleDeckUpdate.js';
import { handleGameState } from './handleGameState.js';

export function setupViewerRole() {
  if (!isBrowser()) return;

  if (!state.detailsClosedSubscribed) {
    sub(state.ablyChannel, 'details-closed', handleDetailsClosed);
    state.detailsClosedSubscribed = true;
  }

  if (!state.cardsRefusedSubscribed) {
    sub(state.ablyChannel, 'cards-refused', handleCardsRefused);
    state.cardsRefusedSubscribed = true;
  }

  if (!state.sendCardsSubscribed) {
    sub(state.ablyChannel, 'send-cards', handleSendCards);
    state.sendCardsSubscribed = true;
  }

  if (!state.deckUpdateSubscribed) {
    sub(state.ablyChannel, 'deck-update', handleDeckUpdate);
    state.deckUpdateSubscribed = true;
  }

  if (!state.gameStateSubscribed) {
    sub(state.ablyChannel, 'game-state', handleGameState);
    state.gameStateSubscribed = true;
  }
}

if (typeof window !== 'undefined') window.setupViewerRole = setupViewerRole;
