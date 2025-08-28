// connection/handleRequestCardsPlayer.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { showConfirmationAlert } from '../chat/showConfirmationAlert.js';
import { sendRequestedCards } from '../chat/sendRequestedCards.js';
import { publish } from '../utils/publish.js';

export function handleRequestCardsPlayer(message) {
  if (!isBrowser()) return;

  const { role, requester } = message.data;
  if (state.userRole === 'player' && role === 'player') {
    showConfirmationAlert(
      `${requester} richiede di visualizzare le tue carte. Accetti?`,
      () => { sendRequestedCards('player', requester); },
      () => { publish(state.ablyChannel, 'cards-refused', { requester }); }
    );
  }
}

if (typeof window !== 'undefined') window.handleRequestCardsPlayer = handleRequestCardsPlayer;