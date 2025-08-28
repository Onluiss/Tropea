"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { resetTimers } from '../timer/resetTimers.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { prepareDeck } from '../deck/prepareDeck.js';
import { setupBriscolaCard } from './setupBriscolaCard.js';

export function handleResetGame() {
  if (!isBrowser()) return;

  window.gameStateMessage = null;
  resetTimers(state, updatePlaceholderBars);

  state.isMyTurn           = state.userRole === 'creator';
  document.body.classList.remove('my-turn-active');

  state.deckIndex        = 40;
  state.briscolaImage    = null;
  state.shuffledCards    = [];
  state.briscolaAnimated = false;
  state.briscolaDrawn    = false;
  state.playerHands      = {};
  state.creatorPlayedCard  = null;
  state.playerPlayedCard   = null;
  state.creatorPlayedIndex = null;
  state.playerPlayedIndex  = null;

  state.creatorPoints = 0;
  state.playerPoints  = 0;

  state.placeholdersSwapped     = false;
  state.cardsDisplayedForViewer = false;
  state.hasViewerRequestedCards = false;
  state.viewerAuthorization     = { creator: false, player: false };

  document
    .querySelectorAll(
      '.creator-card1, .creator-card2, .creator-card3,' +
      '.player-card1, .player-card2, .player-card3'
    )
    .forEach(ph => {
      ph.classList.remove('card-played', 'card-disabled', 'my-card');
      ph.style.display     = 'none';
      ph.style.transform   = '';
      ph.style.transition  = '';
      const img = ph.querySelector('img');
      if (img) {
        img.src           = '';
        img.alt           = '';
        img.dataset.front = 'false';
      }
    });

  let deckCards = document.querySelectorAll('.deck-card');
  if (deckCards.length < 40) {
    deckCards.forEach(n => n.remove());
    prepareDeck();
    deckCards = document.querySelectorAll('.deck-card');
  }

  deckCards.forEach(card => {
    card.style.display   = 'block';
    card.style.transform = '';
    const img = card.querySelector('img');
    if (img) {
      img.src = '/carte-napoletane/asssss.png';
      img.alt = 'Carta Mazzo';
    }
  });

  const cps = document.getElementById('creator-points');
  const pps = document.getElementById('player-points');
  if (cps) cps.textContent = 'Creatore: 0 punti';
  if (pps) pps.textContent = 'Giocatore: 0 punti';

  state.gameStarted          = false;
  state.initialGameSetupDone = false;
  state.alreadyHandled       = {};

  updatePlaceholderBars();

  if (state.userRole === 'creator') {
    setTimeout(setupBriscolaCard, 100);
  }
}

if (typeof window !== 'undefined') window.handleResetGame = handleResetGame;
