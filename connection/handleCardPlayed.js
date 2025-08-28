"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { displayOpponentCard } from '../animations/displayOpponentCard.js';
import { removeCardFromHand } from '../hand/removeCardFromHand.js';
import { setBusy } from '../utils/setBusy.js';
import { playSafe } from '../utils/playSafe.js';
import { enableMyCards } from '../hand/enableMyCards.js';
import { processEndOfBusy } from './processEndOfBusy.js';
import { evaluateRoundIfNeeded } from '../utils/evaluateRoundIfNeeded.js';

export function handleCardPlayed(msg) {
  if (!isBrowser()) return;

  const { playerName, role, cardIndex, card } = msg.data;

  if (playerName !== state.userName) {
    displayOpponentCard(playerName, card, cardIndex);
    if (state.playerHands[playerName]?.[cardIndex]) {
      state.playerHands[playerName][cardIndex] = null;
    }
  } else {
    removeCardFromHand(cardIndex);
  }

  if (role === 'creator') {
    state.creatorPlayedCard  = card;
    state.creatorPlayedIndex = cardIndex;
  } else {
    state.playerPlayedCard   = card;
    state.playerPlayedIndex  = cardIndex;
  }

  const oneCard  = Boolean(state.creatorPlayedCard) ^ Boolean(state.playerPlayedCard);
  const twoCards = Boolean(state.creatorPlayedCard) && Boolean(state.playerPlayedCard);

  if (oneCard) {
    setBusy();
    state.currentTurn = playerName === state.roleToClientId.creator ? 'player' : 'creator';

    if (playerName !== state.userName && state.userRole !== 'viewer') {
      state.isMyTurn = true;
      setTimeout(() => {
        playSafe(state.myTurnAudio);
        enableMyCards();
        document.body.classList.add('my-turn-active');
      }, 300);
    }
    processEndOfBusy();
  } else if (twoCards) {
    setBusy();
    processEndOfBusy();
    evaluateRoundIfNeeded();
  }
}

if (typeof window !== 'undefined') window.handleCardPlayed = handleCardPlayed;