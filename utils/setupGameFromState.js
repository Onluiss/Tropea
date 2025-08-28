// utils/setupGameFromState.js
"use strict";

import { isBrowser } from './isBrowser.js';
import { state } from '../state.js';
import { updateTalonCounter } from '../contatore/updateTalonCounter.js';
import { renderDeckForCurrentState } from '../deck/renderDeckForCurrentState.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { ensureSlots } from './ensureSlots.js';
import { resetPlayedCardsDisplay } from '../animations/resetPlayedCardsDisplay.js';
import { showCreatorHand } from '../hand/showCreatorHand.js';
import { showPlayerHand } from '../hand/showPlayerHand.js';
import { displayAllCardsForViewer } from '../deck/displayAllCardsForViewer.js';
import { riposizionaTutteLeManiPerViewer } from '../animations/riposizionaTutteLeManiPerViewer.js';
import { updateBriscolaDisplay } from '../deck/updateBriscolaDisplay.js';
import { displayPlayedCard } from '../ui-utils/displayPlayedCard.js';
import { ensureRoleClientIds } from '../connection/ensureRoleClientIds.js';
import { updateHandSlotsDisplay } from '../hand/updateHandSlotsDisplay.js';
import { initializeMyCards } from '../hand/initializeMyCards.js';

export async function setupGameFromState() {
  if (!isBrowser()) return;

  // Esci se già inizializzato o senza snapshot
  if (state.initialGameSetupDone || !window.gameStateMessage) {
    return;
  }

  // 1. Carica in blocco lo stato salvato
  Object.assign(state, window.gameStateMessage.data);

  // 2. Normalizza booleani e default, e imposta turnTimer
  state.placeholdersSwapped = Boolean(state.placeholdersSwapped);
  state.isBusy              = Boolean(state.isBusy);
  state.briscolaDrawn       = Boolean(state.briscolaDrawn);
  state.deckIndex           = Number.isFinite(state.deckIndex) ? state.deckIndex : 40;
  state.currentTurn         = state.currentTurn || 'creator';
  state.turnTimer           = window.gameStateMessage.data.turnTimer || 'off';

  // Aggiornamenti UI di base
  updateTalonCounter();
  renderDeckForCurrentState();
  updatePlaceholderBars();
  // 3. Assicura 3 carte nella mano del giocatore
  state.playerHands[state.userName] = ensureSlots(
    state.playerHands[state.userName],
    3,
    'asssss.png'
  );

  // 4. Determina chi gioca se c’è una sola carta sul tavolo
  if (state.creatorPlayedCard && !state.playerPlayedCard && state.userRole === 'player') {
    state.currentTurn = 'player';
  } else if (state.playerPlayedCard && !state.creatorPlayedCard && state.userRole === 'creator') {
    state.currentTurn = 'creator';
  }

  // 5. Reset display carte giocate
  resetPlayedCardsDisplay();

  // 6. Ridisegna mani e mazzo
  showCreatorHand();
  showPlayerHand();
  updateTalonCounter();

  // 7. Se viewer, mostra tutto e riallinea
  if (state.userRole === 'viewer') {
    displayAllCardsForViewer();
    riposizionaTutteLeManiPerViewer();
  }

  // 8. Visualizza briscola
  updateBriscolaDisplay();

  // 9. Forza visualizzazione carte già giocate
  if (state.creatorPlayedCard != null && typeof state.creatorPlayedIndex === 'number') {
    displayPlayedCard('creator', state.creatorPlayedCard, state.creatorPlayedIndex);
  }
  if (state.playerPlayedCard != null && typeof state.playerPlayedIndex === 'number') {
    displayPlayedCard('player', state.playerPlayedCard, state.playerPlayedIndex);
  }

  // 10. Recupera o ricalcola creatorId / playerId
  const { creatorId, playerId } = await ensureRoleClientIds();

  // 11. Aggiorna visibilità slot vuoti/pieni
  updateHandSlotsDisplay('creator', creatorId);
  updateHandSlotsDisplay('player',  playerId);

  // 12. Imposta flag di turno e classe CSS
  const isMyTurn = (
    (state.currentTurn === 'creator' && state.userRole === 'creator') ||
    (state.currentTurn === 'player'  && state.userRole === 'player')
  );
  state.isMyTurn = isMyTurn;
  document.body.classList.toggle('my-turn-active', isMyTurn);

  // 13. (Ri)inizializza click & timer sulle mie carte
  initializeMyCards();

  // 14. Marca setup completato
  state.initialGameSetupDone = true;
}

if (typeof window !== 'undefined') window.setupGameFromState = setupGameFromState;
