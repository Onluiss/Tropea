"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';

export function handleGameState(message) {
  if (!isBrowser()) return;

  const data = message.data;
  if (!data) return;

  const viewerPerspectiveSwapped = state.placeholdersSwapped;

  if (state.userRole === 'viewer') {
    if (data.isBusy || data.turnTimer === 'off') {
      state.turnTimer = 'off';
    } else {
      const currentTurn = data.currentTurn;
      state.turnTimer = viewerPerspectiveSwapped
        ? (currentTurn === 'creator' ? 'top' : 'bottom')
        : (currentTurn === 'creator' ? 'bottom' : 'top');
    }
  } else {
    state.turnTimer = data.turnTimer || 'off';
  }

  if (state.userRole !== 'viewer') {
    state.placeholdersSwapped = !!data.placeholdersSwapped;
  }

  state.isBusy              = !!data.isBusy;
  state.deckIndex           = data.deckIndex;
  state.currentTurn         = data.currentTurn || 'creator';
  state.creatorPlayedCard   = data.creatorPlayedCard;
  state.playerPlayedCard    = data.playerPlayedCard;
  state.creatorPlayedIndex  = data.creatorPlayedIndex;
  state.playerPlayedIndex   = data.playerPlayedIndex;
  state.playerHands         = data.playerHands || state.playerHands;

  updateTalonCounter();
  updatePlaceholderBars();
}

if (typeof window !== 'undefined') window.handleGameState = handleGameState;
