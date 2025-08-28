// utils/evaluateRoundIfNeeded.js
"use strict";

import { isBrowser } from './isBrowser.js';
import { state } from '../state.js';
import { getBriscolaSuit } from './getBriscolaSuit.js';
import { determineRoundWinner } from './determineRoundWinner.js';
import { calculatePoints } from './calculatePoints.js';
import { updateScores } from './updateScores.js';
import { resetTimers } from '../timer/resetTimers.js';
import { setBusy } from './setBusy.js';
import { animateWinningCards } from '../animations/animateWinningCards.js';
import { clearBusy } from './clearBusy.js';

export function evaluateRoundIfNeeded() {
  if (!isBrowser()) return;

  if (state.creatorPlayedCard && state.playerPlayedCard) {
    const briscolaSuit  = getBriscolaSuit(state.briscolaImage);
    const creatorCard   = state.creatorPlayedCard;
    const playerCard    = state.playerPlayedCard;
    const leader        = state.currentTurn === 'player' ? 'creator' : 'player';

    const winner = leader === 'creator'
      ? determineRoundWinner(creatorCard, playerCard, briscolaSuit, leader)
      : determineRoundWinner(playerCard, creatorCard, briscolaSuit, leader);

    const pointsWon = calculatePoints(creatorCard, playerCard);

    updateScores(winner, pointsWon);
    
    resetTimers();

    state.currentTurn = winner;
    state.isMyTurn    = (state.currentTurn === state.userRole);
    
    // 🚩 1) Blocca lo stato e notifica l’inizio animazione
    setBusy();
    
    setTimeout(() => {
      // esegui animazione
      animateWinningCards(winner, [creatorCard, playerCard]);

      // 🔄 al termine dell’animazione, pulisci lo stato delle carte
      state.creatorPlayedCard  = null;
      state.playerPlayedCard   = null;
      state.creatorPlayedIndex = null;
      state.playerPlayedIndex  = null;

      // 2) Sblocca lo stato e notifica la fine dell’animazione
      clearBusy();

    }, 1000);
  }
}

if (typeof window !== 'undefined') window.evaluateRoundIfNeeded = evaluateRoundIfNeeded;
