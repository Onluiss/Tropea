"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { setBusy } from '../utils/setBusy.js';
import { playSafe } from '../utils/playSafe.js';
import { animateCardsOut } from './animateCardsOut.js';
import { enableMyCards } from '../hand/enableMyCards.js';
import { disableMyCards } from '../hand/disableMyCards.js';
import { resetPlayedSlot } from '../utils/resetPlayedSlot.js';
import { endGame } from '../utils/endGame.js';
import { clearBusy } from '../utils/clearBusy.js';
import { processEndOfBusy } from '../connection/processEndOfBusy.js';
import { assignSingleCreatorCard } from '../hand/assignSingleCreatorCard.js';
import { assignSinglePlayerCard } from '../hand/assignSinglePlayerCard.js';
import { checkForGameEnd } from '../utils/checkForGameEnd.js';

export async function animateWinningCards(winner, playedCards) {
  if (!isBrowser()) return;

  // 1) Rimuovo le carte giocate dallo stato, con guardia su undefined
  if (typeof state.creatorPlayedIndex === 'number' && state.roleToClientId.creator) {
    const cid = state.roleToClientId.creator;
    if (state.playerHands[cid]) {
      state.playerHands[cid][state.creatorPlayedIndex] = null;
    }
  }
  if (typeof state.playerPlayedIndex === 'number' && state.roleToClientId.players?.[0]) {
    const pid = state.roleToClientId.players[0];
    if (state.playerHands[pid]) {
      state.playerHands[pid][state.playerPlayedIndex] = null;
    }
  }

  // 2) Segnalo inizio animazione
  setBusy();

  // 3) Calcolo direzione dello scarto
  const playedCardElements = document.querySelectorAll('.card-played');
  const winnerIsAtBottom = state.userRole === 'viewer'
    ? ((winner === 'player') ? state.placeholdersSwapped : !state.placeholdersSwapped)
    : (winner === state.userRole);
  const translateDirection = winnerIsAtBottom
    ? ' translateY(500vh)'
    : ' translateY(-500vh)';

  // 4) Suono di vittoria + animazione dei mazzi
  try { await playSafe(state.cardWinAudio); } catch {}
  await animateCardsOut(playedCardElements, translateDirection);

  // 5) Se il mazzo è finito ma il turno non è concluso, riabilito le carte
  if (state.deckIndex <= 0 && state.briscolaDrawn) {
    state.isMyTurn ? enableMyCards() : disableMyCards();
  }

  // 6) Verifico se il gioco è finito (tutte le mani vuote + mazzo vuoto)
  const allHandsEmpty = Object.values(state.playerHands)
    .every(hand => hand.every(c => c === null));
  const deckEmptyAndDrawn = state.deckIndex <= 0 && state.briscolaDrawn;

  if (deckEmptyAndDrawn && allHandsEmpty) {
    // Reset dei slot e chiusura partita
    playedCardElements.forEach(slot =>
      resetPlayedSlot(slot, { keepVisible: state.userRole === 'viewer' })
    );
    endGame();

    // Sblocco e fine
    clearBusy();
    processEndOfBusy();
    return;
  }

  // 7) Ridistribuisco una carta a creator e player (se non sono viewer)
  if (state.userRole !== 'viewer') {
    if (winner === 'creator') {
      await assignSingleCreatorCard(true);
      await assignSinglePlayerCard(true);
    } else {
      await assignSinglePlayerCard(true);
      await assignSingleCreatorCard(true);
    }
  }

  // 8) Verifico fine round, sblocco lo stato e notifico
  checkForGameEnd();
  clearBusy();
  processEndOfBusy();
}

if (typeof window !== 'undefined') {
  window.animateWinningCards = animateWinningCards;
}