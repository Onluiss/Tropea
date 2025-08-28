// connection/handleRequestCardsCreator.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { showConfirmationAlert } from '../chat/showConfirmationAlert.js';
import { sendRequestedCards } from '../chat/sendRequestedCards.js';
import { publish } from '../utils/publish.js';

export function handleRequestCardsCreator(message) {
  if (!isBrowser()) return;

  const { role, requester } = message.data;
  if (state.userRole === 'creator' && role === 'creator') {
    showConfirmationAlert(
      `${requester} richiede di visualizzare le tue carte. Accetti?`,
      () => { sendRequestedCards('creator', requester); },
      () => { publish(state.ablyChannel, 'cards-refused', { requester }); }
    );
  }
}

if (typeof window !== 'undefined') window.handleRequestCardsCreator = handleRequestCardsCreator;