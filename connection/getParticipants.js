// connection/getParticipants.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { assignUserNumber } from '../utils/assignUserNumber.js';

export function getParticipants(members) {
  if (!isBrowser()) return;
  
  const players = members
    .filter(m => m.data?.role)
    .filter(m => ['player', 'creator'].includes(m.data.role.toLowerCase()));

  const creator = players.find(m => m.data.role.toLowerCase() === 'creator');
  const player  = players.find(m => m !== creator);

  return {
    creatorName: creator?.clientId || '',
    creatorNum:  creator ? assignUserNumber(creator.clientId) : null,
    playerName:  player?.clientId || '',
    playerNum:   player ? assignUserNumber(player.clientId) : null
  };
}

if (typeof window !== 'undefined') window.getParticipants = getParticipants;