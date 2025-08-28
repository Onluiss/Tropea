"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { getTransformSet } from '../utils/getTransformSet.js';
import { publish } from '../utils/publish.js';
import { initializeMyCards } from './initializeMyCards.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { getCallerTag } from '../callerTag.js';

export async function assignPlayerHand(hand) {
  if (!isBrowser()) return;
  console.log(getCallerTag());
  
  if (state.userRole !== 'player') return;

  state.playerHands[state.userName] = hand;

  // Carte del creatore (retro)
  const creatorCards     = document.querySelectorAll('.creator-card1, .creator-card2, .creator-card3');
  let creatorHand        = state.playerHands[state.roleToClientId.creator] || [];
  if (creatorHand.length === 0) {
    // piccolo ritardo in caso arrivi dopo
    await new Promise(resolve => setTimeout(resolve, 5));
    creatorHand = state.playerHands[state.roleToClientId.creator] || [];
  }
  const creatorTransforms = getTransformSet('creator', 'top', 3);

  for (let i = 0; i < creatorCards.length; i++) {
    const wrapper = creatorCards[i];
    const img     = wrapper.querySelector('img');
    if (!img) continue;

    img.src           = '/carte-napoletane/asssss.png';
    img.alt           = 'Carta Creatore (retro)';
    img.dataset.front = 'false';

    const deckIndexForThisCard = state.deckIndex;
    const deckCard             = document.querySelector(`.deck-card${deckIndexForThisCard}`);
    if (deckCard) deckCard.style.display = 'none';

    wrapper.style.display    = 'block';
    wrapper.style.transition = 'none';
    wrapper.style.transform  = creatorTransforms[i];
    state.deckIndex--;

    if (creatorHand[i]) {
      publish(state.ablyChannel, 'cards-distributed', {
        type               : 'assignSingleCreatorCard',
        cardAssigned       : creatorHand[i],
        deckIndex          : deckIndexForThisCard,
        initialDistribution: true
      });
    }
  }

  // Carte del player (front)
  const playerCards      = document.querySelectorAll('.player-card1, .player-card2, .player-card3');
  const playerTransforms = getTransformSet('player', 'bottom', 3);

  for (let i = 0; i < hand.length; i++) {
    const card    = hand[i];
    const wrapper = playerCards[i];
    const img     = wrapper.querySelector('img');

    img.src           = `/carte-napoletane/${card}`;
    img.alt           = `Carta Giocatore ${i + 1}: ${card}`;
    img.dataset.front = 'true';

    const deckIndexForThisCard = state.deckIndex;
    const deckCard             = document.querySelector(`.deck-card${deckIndexForThisCard}`);
    if (deckCard) deckCard.style.display = 'none';

    wrapper.style.display    = 'block';
    wrapper.style.transition = 'none';
    wrapper.style.transform  = playerTransforms[i];
    state.deckIndex--;

    publish(state.ablyChannel, 'cards-distributed', {
      type               : 'assignSinglePlayerCard',
      cardAssigned       : card,
      deckIndex          : deckIndexForThisCard,
      initialDistribution: true
    });
  }

  initializeMyCards();
  updateTalonCounter();
}

if (typeof window !== 'undefined') window.assignPlayerHand = assignPlayerHand;
