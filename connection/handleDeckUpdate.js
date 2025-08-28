"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { renderDeckForCurrentState } from '../deck/renderDeckForCurrentState.js';

export function handleDeckUpdate(message) {
  if (!isBrowser()) return;

  if (message.data) {
    state.shuffledCards = Array.isArray(message.data.shuffledDeck)
      ? message.data.shuffledDeck
      : [];
    state.briscolaImage = message.data.card;
    const briscolaAncoraSulTavolo = !state.briscolaDrawn;
    state.deckIndex = (state.shuffledCards?.length || 0)
                    + (briscolaAncoraSulTavolo ? 1 : 0);
    renderDeckForCurrentState();
  }
}

if (typeof window !== 'undefined') window.handleDeckUpdate = handleDeckUpdate;