// contatore/updateTalonCounter.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { ensureTalonCounter } from './ensureTalonCounter.js';
import { state } from '../state.js';

export function updateTalonCounter() {
  if (!isBrowser()) return;

  const board = document.getElementById('game-board');
  if (!board) return;

  const counter = ensureTalonCounter();
  if (!counter) return;

  // seleziona solo le carte coperte (esclude .deck-card1, la briscola)
  const deckCards = Array.from(
    board.querySelectorAll('.deck-card')
  ).filter(c =>
    c.style.display !== 'none' &&
    !c.classList.contains('deck-card1')
  );

  if (deckCards.length === 0) {
    counter.style.display = 'none';
    return;
  }

  const topCard   = deckCards[0];
  const cardRect  = topCard.getBoundingClientRect();
  const boardRect = board.getBoundingClientRect();
  const centerX   = (cardRect.left + cardRect.width  / 2) - boardRect.left;
  const centerY   = (cardRect.top  + cardRect.height / 2) - boardRect.top;

  counter.style.left    = `${centerX}px`;
  counter.style.top     = `${centerY}px`;
  counter.textContent   = Math.max(0, state.deckIndex);
  counter.style.display = state.deckIndex > 0 ? 'block' : 'none';
}

if (typeof window !== 'undefined') window.updateTalonCounter = updateTalonCounter;
