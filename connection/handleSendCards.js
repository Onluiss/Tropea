"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { displayRequestedCards } from '../ui-utils/displayRequestedCards.js';

export function handleSendCards(message) {
  if (!isBrowser()) return;

  if (message.data.requester === state.userName) {
    displayRequestedCards(message.data.role, message.data.cards);
  }
}

if (typeof window !== 'undefined') window.handleSendCards = handleSendCards;