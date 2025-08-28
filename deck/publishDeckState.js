// deck/publishDeckState.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { publish } from '../utils/publish.js';
import { state } from '../state.js';

export function publishDeckState() {
  if (!isBrowser()) return;

  publish(state.ablyChannel,'deck-update',{
      shuffledDeck: state.shuffledCards,
      card:         state.briscolaImage,
      deckIndex:    state.deckIndex
    }
  );
}

if (typeof window !== 'undefined') window.publishDeckState = publishDeckState;
