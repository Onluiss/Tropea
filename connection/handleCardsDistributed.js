"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { getTransformSet } from '../utils/getTransformSet.js';
import { animateCard } from '../animations/animateCard.js';
import { riposizionaTutteLeManiPerViewer } from '../animations/riposizionaTutteLeManiPerViewer.js';
import { findFreeSlotIndex } from '../utils/findFreeSlotIndex.js';

export function handleCardsDistributed(msg) {
  if (!isBrowser()) return;

  const data = msg.data;
  if (!data) return;

  const key = `${data.type}:${data.deckIndex}:${data.cardAssigned}`;
  if (state.alreadyHandled[key]) return;
  state.alreadyHandled[key] = true;

  if (state.userRole !== 'viewer') return;

  const applyTransform = (wrapper, deckCardEl, role, idx, pos, initial) => {
    const final = getTransformSet(role, pos, 3)[idx];
    if (initial) {
      wrapper.style.display    = 'block';
      wrapper.style.transition = 'none';
      wrapper.style.transform  = final;
      deckCardEl.style.display = 'none';
      deckCardEl.style.transform = '';
    } else {
      wrapper.style.display   = 'none';
      wrapper.style.transform = 'none';
      animateCard(deckCardEl, wrapper, final, role)
        .then(riposizionaTutteLeManiPerViewer)
        .catch(() => {});
    }
  };

  if (data.type === 'assignSingleCreatorCard') {
    const deckEl = document.querySelector(`.deck-card${data.deckIndex}`);
    if (!deckEl) return;
    const slots = Array.from(document.querySelectorAll('.creator-card1, .creator-card2, .creator-card3'));
    const idx   = findFreeSlotIndex(slots);
    if (idx < 0) return;

    const w = slots[idx];
    const img = w.querySelector('img');
    if (state.viewerAuthorization.creator) {
      img.src           = `/carte-napoletane/${data.cardAssigned}`;
      img.alt           = 'Carta Creator (scoperta)';
      img.dataset.front = 'true';
    } else {
      img.src           = '/carte-napoletane/asssss.png';
      img.alt           = 'Carta Creator (retro)';
      img.dataset.front = 'false';
    }
    applyTransform(
      w,
      deckEl,
      'creator',
      idx,
      state.placeholdersSwapped ? 'top' : 'bottom',
      data.initialDistribution
    );

  } else if (data.type === 'assignSinglePlayerCard') {
    const deckEl = document.querySelector(`.deck-card${data.deckIndex}`);
    if (!deckEl) return;
    const slots = Array.from(document.querySelectorAll('.player-card1, .player-card2, .player-card3'));
    const idx   = findFreeSlotIndex(slots);
    if (idx < 0) return;

    const w = slots[idx];
    const img = w.querySelector('img');
    if (state.viewerAuthorization.player) {
      img.src           = `/carte-napoletane/${data.cardAssigned}`;
      img.alt           = 'Carta Player (scoperta)';
      img.dataset.front = 'true';
    } else {
      img.src           = '/carte-napoletane/asssss.png';
      img.alt           = 'Carta Player (retro)';
      img.dataset.front = 'false';
    }
    applyTransform(
      w,
      deckEl,
      'player',
      idx,
      state.placeholdersSwapped ? 'bottom' : 'top',
      data.initialDistribution
    );
  }
}

if (typeof window !== 'undefined') window.handleCardsDistributed = handleCardsDistributed;
