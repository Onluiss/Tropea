"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';

export async function ensureRoleClientIds() {
  if (!isBrowser()) return;

  let creatorId = state.roleToClientId.creator;
  let playerId  = state.roleToClientId.players?.[0] || null;

  if (creatorId && playerId) {
    return { creatorId, playerId };
  }

  const members = await new Promise(res =>
    state.ablyChannel.presence.get((err, list) => res(err ? [] : list))
  );
  const participants = members.filter(m =>
    m.data?.role && ['creator', 'player'].includes(m.data.role.toLowerCase())
  );
  const foundCreator = participants.find(m => m.data.role.toLowerCase() === 'creator');
  const foundPlayers = participants.filter(m => m !== foundCreator);

  if (foundCreator) {
    state.roleToClientId.creator = foundCreator.clientId;
  }
  if (foundPlayers.length) {
    state.roleToClientId.players = foundPlayers.map(m => m.clientId);
  }

  return {
    creatorId: state.roleToClientId.creator,
    playerId:  state.roleToClientId.players?.[0] || null
  };
}

if (typeof window !== 'undefined') window.ensureRoleClientIds = ensureRoleClientIds;
