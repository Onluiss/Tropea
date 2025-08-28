// deck/prepareDeck.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { ensureTalonCounter } from '../contatore/ensureTalonCounter.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { getCallerTag } from '../callerTag.js';

export function prepareDeck() {
  // Protezione SSR / Node
  if (!isBrowser()) return;
  console.log(getCallerTag());
  const gameBoard = document.getElementById('game-board');
  if (!gameBoard) return;

  const totalDeckCards = 40;
  for (let i = 1; i <= totalDeckCards; i++) {
    const deckCard = document.createElement('div');
    deckCard.classList.add('deck-card', `deck-card${i}`);
    const img = document.createElement('img');
    img.src = '/carte-napoletane/asssss.png';
    img.alt = 'Carta Mazzo';
    deckCard.appendChild(img);
    gameBoard.appendChild(deckCard);
  }

  // crea e posiziona subito il contatore
  const counter = ensureTalonCounter();
  if (counter) updateTalonCounter();
}

if (typeof window !== "undefined") window.prepareDeck = prepareDeck;