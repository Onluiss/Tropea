"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { setBusy } from '../utils/setBusy.js';
import { initializeMyCards } from './initializeMyCards.js';
import { processEndOfBusy } from '../connection/processEndOfBusy.js';
import { checkForGameEnd } from '../utils/checkForGameEnd.js';
import { clearBusy } from '../utils/clearBusy.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { findFreeSlotIndex } from '../utils/findFreeSlotIndex.js';
import { getTransformSet } from '../utils/getTransformSet.js';
import { publish } from '../utils/publish.js';
import { animateCard } from '../animations/animateCard.js';
import { riposizionaLaMiaMano } from '../animations/riposizionaLaMiaMano.js';
import { riposizionaTutteLeMani } from '../animations/riposizionaTutteLeMani.js';
import { getCallerTag } from '../callerTag.js';

export async function assignSingleCard(role, animate = true) {
  if (!isBrowser()) return;
  console.log(getCallerTag());

  // 1️⃣ Blocca lo stato se serve animazione
  if (animate) {
    setBusy();
  }

  // 2️⃣ Mazzo finito?
  if (state.deckIndex <= 0) {
    if (state.userRole === role) {
      initializeMyCards();
      processEndOfBusy();
      checkForGameEnd();
    }
    // Sblocco lo stato
    clearBusy();
    return;
  }

  // 3️⃣ Prendo la carta (o la briscola)
  const currentDeckIndex = state.deckIndex;
  let card, deckCardElement;

  if (currentDeckIndex === 1) {
    card               = state.briscolaImage;
    deckCardElement    = document.querySelector('.deck-card1');
    state.briscolaDrawn = true;
  } else {
    if (!state.shuffledCards?.length) {
      clearBusy();
      return;
    }
    card            = state.shuffledCards.shift();
    deckCardElement = document.querySelector(`.deck-card${currentDeckIndex}`);
  }

  state.deckIndex--;
  updateTalonCounter();
  
  // 4️⃣ Trovo il clientId e preparo la mano se serve
  const isCreator = (role === 'creator');
  const clientId  = isCreator
    ? state.roleToClientId.creator
    : state.roleToClientId.players?.[0] ?? null;
  if (!clientId) {
    clearBusy();
    return;
  }
  if (!state.playerHands[clientId]) {
    state.playerHands[clientId] = [null, null, null];
  }

  // 5️⃣ Trovo slot libero
  const cardClass  = isCreator ? 'creator-card' : 'player-card';
  const cardEls    = document.querySelectorAll(`.${cardClass}1, .${cardClass}2, .${cardClass}3`);
  const indexToUse = findFreeSlotIndex(cardEls);
  if (indexToUse < 0) {
    clearBusy();
    return;
  }
  state.playerHands[clientId][indexToUse] = card;

  // 6️⃣ Aggiorno il placeholder DOM
  const cardWrapper    = cardEls[indexToUse];
  const cardImg        = cardWrapper.querySelector('img');
  cardWrapper.style.display = 'none';

  const useBottom = 
    state.userRole === role ||
    (state.userRole === 'viewer' && state.viewerAuthorization?.[role]);

  const position       = useBottom ? 'bottom' : 'top';
  const transforms     = getTransformSet(role, position, 3);
  const finalTransform = transforms[indexToUse];

  cardImg.src = useBottom
    ? `/carte-napoletane/${card}`
    : '/carte-napoletane/asssss.png';
  cardImg.alt = useBottom
    ? `Carta ${isCreator ? 'Creatore' : 'Giocatore'} ${indexToUse + 1}: ${card}`
    : `Carta ${isCreator ? 'Creatore' : 'Giocatore'} (retro)`;
  cardImg.dataset.front = useBottom ? 'true' : 'false';

  // 7️⃣ Notifico i viewer
  publish(state.ablyChannel, 'cards-distributed', {
    type:                isCreator ? 'assignSingleCreatorCard' : 'assignSinglePlayerCard',
    cardAssigned:        card,
    assignedTo:          role,
    deckIndex:           currentDeckIndex,
    playerHands:         state.playerHands,
    initialDistribution: false
  });

  // 8️⃣ Animazione (se non viewer)
  if (animate && state.userRole !== 'viewer') {
    await animateCard(deckCardElement, cardWrapper, finalTransform, role);
    processEndOfBusy();
  } else {
    cardWrapper.style.display   = 'block';
    cardWrapper.style.transform = finalTransform;
    if (animate) {
      animateCard(deckCardElement, cardWrapper, finalTransform, role)
        .then(() => processEndOfBusy());
    }
  }

  // 9️⃣ Se è la mia carta, aggiorno la mano locale
  if (state.userRole === role) {
    initializeMyCards();
    riposizionaLaMiaMano(role);
    riposizionaTutteLeMani();
  }

  // 🔟 Sblocco e invio snapshot aggiornato
  clearBusy();
}

if (typeof window !== 'undefined') window.assignSingleCard = assignSingleCard;
