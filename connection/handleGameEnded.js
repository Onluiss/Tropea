"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { handleDrawScenario } from '../utils/handleDrawScenario.js';
import { showEndGameWindow } from '../ui-utils/showEndGameWindow.js';

export function handleGameEnded(msg) {
  if (!isBrowser()) return;

  if (!msg.data) return;
  const { finalWinner, creatorPoints, playerPoints, creatorGamesWon, playerGamesWon } = msg.data;
  finalWinner === 'Pareggio!'
    ? handleDrawScenario()
    : showEndGameWindow(finalWinner, creatorPoints, playerPoints, creatorGamesWon, playerGamesWon);
}

if (typeof window !== 'undefined') window.handleGameEnded = handleGameEnded;