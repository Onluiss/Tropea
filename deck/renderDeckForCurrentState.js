// deck/renderDeckForCurrentState.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { getCallerTag } from '../callerTag.js';

export function renderDeckForCurrentState() {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  /*  Il mazzo ha 40 DIV con class="deck-cardN".
      deck-card1 è la briscola capovolta.            */
  const cards = document.querySelectorAll('.deck-card');

  cards.forEach(card => {
    const idx = +(card.className.match(/deck-card(\d+)/)?.[1] || 0);
    const isBriscola = idx === 1;

    const shouldShow =
      (isBriscola && !state.briscolaDrawn) ||      // briscola ancora sul tavolo
      (!isBriscola && idx <= state.deckIndex);     // carte restanti nel tallone

    card.style.display = shouldShow ? 'block' : 'none';
    if (shouldShow && !(isBriscola && state.briscolaAnimated)) {
      card.style.transform = '';
    }
  });
  
  updateTalonCounter();

}

if (typeof window !== 'undefined') window.renderDeckForCurrentState = renderDeckForCurrentState;
