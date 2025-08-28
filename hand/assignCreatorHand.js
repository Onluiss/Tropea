"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { getTransformSet } from '../utils/getTransformSet.js';
import { publish } from '../utils/publish.js';
import { initializeMyCards } from './initializeMyCards.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { getCallerTag } from '../callerTag.js';

export async function assignCreatorHand(hand) {
  if (!isBrowser()) return;
  console.log(getCallerTag());
  
  if (state.userRole !== 'creator') return;

  state.playerHands[state.userName] = hand;

  const creatorCards      = document.querySelectorAll('.creator-card1, .creator-card2, .creator-card3');
  const creatorTransforms = getTransformSet('creator', 'bottom', 3);

  for (let i = 0; i < hand.length; i++) {
    const card       = hand[i];
    const wrapper    = creatorCards[i];
    const img        = wrapper.querySelector('img');
    const deckCard   = document.querySelector(`.deck-card${state.deckIndex}`);

    if (deckCard) deckCard.style.display = 'none';

    img.src           = `/carte-napoletane/${card}`;
    img.alt           = `Carta Creatore ${i + 1}: ${card}`;
    img.dataset.front = 'true';

    wrapper.style.display    = 'block';
    wrapper.style.transition = 'none';
    wrapper.style.transform  = creatorTransforms[i];
    state.deckIndex--;

    publish(state.ablyChannel, 'cards-distributed', {
      type               : 'assignSingleCreatorCard',
      cardAssigned       : card,
      deckIndex          : state.deckIndex + 1,
      initialDistribution: true
    });
  }

  const playerCards      = document.querySelectorAll('.player-card1, .player-card2, .player-card3');
  const playerTransforms = getTransformSet('player', 'top', 3);
  const playerHand       = Object.values(state.playerHands)
                                   .find(h => h !== state.playerHands[state.userName]) || [];

  for (let i = 0; i < playerHand.length; i++) {
    const card     = playerHand[i];
    const wrapper  = playerCards[i];
    const img      = wrapper.querySelector('img');
    const deckCard = document.querySelector(`.deck-card${state.deckIndex}`);

    if (deckCard) deckCard.style.display = 'none';

    img.src           = '/carte-napoletane/asssss.png';
    img.alt           = 'Carta Giocatore (retro)';
    img.dataset.front = 'false';

    wrapper.style.display    = 'block';
    wrapper.style.transition = 'none';
    wrapper.style.transform  = playerTransforms[i];
    state.deckIndex--;

    publish(state.ablyChannel, 'cards-distributed', {
      type               : 'assignSinglePlayerCard',
      cardAssigned       : card,
      deckIndex          : state.deckIndex + 1,
      initialDistribution: true
    });
  }

  initializeMyCards();
  updateTalonCounter();
}

if (typeof window !== 'undefined') window.assignCreatorHand = assignCreatorHand;
