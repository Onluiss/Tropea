"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { findFreeSlotIndex } from '../utils/findFreeSlotIndex.js';

export function handleDrawCard(msg) {
  if (!isBrowser()) return;

  const { role, card } = msg.data || {};
  if (role !== state.userRole || !card) return;

  state.playerHands[state.userName].push(card);
  state.deckIndex--;
  updateTalonCounter();

  const slots = Array.from(document.querySelectorAll(
    role === 'creator'
      ? '.creator-card1, .creator-card2, .creator-card3'
      : '.player-card1, .player-card2, .player-card3'
  ));
  const freeIndex = findFreeSlotIndex(slots);
  if (freeIndex < 0) return;

  const wrapper = slots[freeIndex];
  const img     = wrapper.querySelector('img');
  img.src       = `/carte-napoletane/${card}`;
  img.dataset.front = 'true';
}

if (typeof window !== 'undefined') window.handleDrawCard = handleDrawCard;