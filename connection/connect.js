// connection/connect.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { showEndGameWindow } from '../ui-utils/showEndGameWindow.js';
import { setupGameFromState } from '../utils/setupGameFromState.js';
import { updatePlaceholderBars } from '../placeholders/updatePlaceholderBars.js';
import { sub } from '../utils/sub.js';
import { animateBriscolaCard } from '../animations/animateBriscolaCard.js';
import { addMessageReceived } from '../chat/addMessageReceived.js';
import { displayAllCardsForViewer } from '../deck/displayAllCardsForViewer.js';
import { publishDeckState } from '../deck/publishDeckState.js';
import { publish } from '../utils/publish.js';
import { handleRequestCurrentDeck } from './handleRequestCurrentDeck.js';
import { handleGameStarted } from './handleGameStarted.js';
import { updateUserList } from './updateUserList.js';
import { handleCardPlayed } from './handleCardPlayed.js';
import { handleDrawCard } from './handleDrawCard.js';
import { handleCardsDistributed } from './handleCardsDistributed.js';
import { handleGameEnded } from './handleGameEnded.js';
import { handleResetGame } from './handleResetGame.js';
import { handleTimerTick } from './handleTimerTick.js';
import { fetchChatHistory } from '../chat/fetchChatHistory.js';
import { setupCreatorRole } from './setupCreatorRole.js';
import { setupPlayerRole } from './setupPlayerRole.js';
import { setupViewerRole } from './setupViewerRole.js';

export async function connect() {
  if (!isBrowser()) return;

  try {
    state.ablyRealtime = new window.Ably.Realtime({
      key:      'TueUjg.5vi4KQ:oxqC1vVRXL_Feb-T_lPO0nu0ODiaKvi6xWosh14YTVI',
      clientId: state.userName
    });
  } catch (err) {
    console.error('Errore durante l’inizializzazione di Ably:', err);
    return;
  }
  state.ablyChannel = state.ablyRealtime.channels.get(`table-game-${state.tableId}`);

  try {
    const page = await new Promise((res, rej) =>
      state.ablyChannel.history({ limit: 50, direction: 'backwards' }, (e, p) =>
        e ? rej(e) : res(p)
      )
    );
    const messages = page.items;

    const lastGameEnded = messages.find(m => m.name === 'game-ended');
    if (lastGameEnded?.data) {
      const { finalWinner, creatorPoints, playerPoints, creatorGamesWon, playerGamesWon } = lastGameEnded.data;
      showEndGameWindow(finalWinner, creatorPoints, playerPoints, creatorGamesWon, playerGamesWon);
      return;
    }

    const lastGameState = messages.find(m => m.name === 'game-state');
    if (lastGameState) {
      window.gameStateMessage = lastGameState;
      Object.assign(state, lastGameState.data);

      state.placeholdersSwapped = !!state.placeholdersSwapped;
      state.isBusy              = !!state.isBusy;
      state.turnTimer           = lastGameState.data.turnTimer || 'off';
      state.gameStarted         = true;

      await setupGameFromState();
      updatePlaceholderBars();
    } else {
      state.gameStarted = false;
    }
  } catch (err) {
    console.error('Errore nel recupero dello stato di gioco:', err);
    state.gameStarted = false;
  }
  if (!state.animateBriscolaSubscribed) {
      sub(state.ablyChannel, 'animate-briscola', animateBriscolaCard);
      state.animateBriscolaSubscribed = true;
  }
  if (!state.messageSubscribed) {
      sub(state.ablyChannel, 'message', m => m?.data && addMessageReceived(m.data));
      state.messageSubscribed = true;
  }
  if (!state.briscolaSubscribed) {
      sub(state.ablyChannel, 'briscola', m => {
          state.briscolaImage = m.data.card;
          state.shuffledCards = m.data.shuffledDeck;
          
          const img = document.querySelector('.deck-card1 img');
          if (img) {
              img.src = `/carte-napoletane/${state.briscolaImage}`;
              img.alt = `Briscola: ${state.briscolaImage}`;
              img.onload = () => state.userRole === 'viewer' && displayAllCardsForViewer();
          }
          publishDeckState();
          
      });
      state.briscolaSubscribed = true;
  }

  state.ablyChannel.presence.enter(
    { playerName: state.userName, role: state.userRole },
    err => {
      if (err) {
        console.error('Errore nella presenza:', err);
        return;
      }
      if (state.userRole === 'viewer') {
        publish(state.ablyChannel, 'request-current-deck', { requester: state.userName });
      }
    }
  );

  if (!state.requestCurrentDeckSubscribed) {
    sub(state.ablyChannel, 'request-current-deck', handleRequestCurrentDeck);
    state.requestCurrentDeckSubscribed = true;
  }

  publish(state.ablyChannel, 'game-started', {});
  if (!state.gameStartedSubscribed) {
    sub(state.ablyChannel, 'game-started', handleGameStarted);
    state.gameStartedSubscribed = true;
  }

  state.ablyChannel.presence.subscribe(() => {
    updateUserList();
    updatePlaceholderBars();
  });

  if (!state.cardPlayedSubscribed) {
    sub(state.ablyChannel, 'card-played', handleCardPlayed);
    state.cardPlayedSubscribed = true;
  }

  if (!state.drawCardSubscribed) {
    sub(state.ablyChannel, 'draw-card', handleDrawCard);
    state.drawCardSubscribed = true;
  }

  if (!state.cardsDistributedSubscribed) {
    sub(state.ablyChannel, 'cards-distributed', handleCardsDistributed);
    state.cardsDistributedSubscribed = true;
  }

  if (!state.gameEndedSubscribed) {
    sub(state.ablyChannel, 'game-ended', handleGameEnded);
    state.gameEndedSubscribed = true;
  }

  if (!state.resetGameSubscribed) {
    sub(state.ablyChannel, 'reset-game', handleResetGame);
    state.resetGameSubscribed = true;
  }

  if (!state.timerTickSubscribed) {
    sub(state.ablyChannel, 'timer-tick', handleTimerTick);
    state.timerTickSubscribed = true;
  }

  fetchChatHistory();
  state.ablyRealtime.connection.on('failed', err =>
    console.error('Connessione Ably fallita:', err)
  );

  if (state.userRole === 'creator') {
    setupCreatorRole();
  } else if (state.userRole === 'player') {
    setupPlayerRole();
  } else {
    setupViewerRole();
  }
}

if (typeof window !== 'undefined') window.connect = connect;