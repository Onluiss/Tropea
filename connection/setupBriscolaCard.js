// connection/setupBriscolaCard.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { shuffle } from '../utils/shuffle.js';
import { cardImages } from '../constants/cardImages.js';
import { publish } from '../utils/publish.js';
import { assignCreatorHand } from '../hand/assignCreatorHand.js';

export async function setupBriscolaCard() {
  if (!isBrowser()) return;

    if (state.gameStarted) return;

    state.ablyChannel.presence.get(async (err, members) => {
        if (err) {
            setTimeout(setupBriscolaCard, 250);
            return;
        }

        const players = members.filter(member => 
            member.data && (member.data.role === 'player' || member.data.role === 'creator')
        );

        const creatorPlayer = players.find(member => member.data.role && member.data.role.toLowerCase() === 'creator');
        if (!creatorPlayer) {
            setTimeout(setupBriscolaCard, 250);
            return;
        }
        if (players.length < 2) {
            setTimeout(setupBriscolaCard, 250);
            return;
        }

        const playerMembers = players.filter(member => member.clientId !== creatorPlayer.clientId);
        state.roleToClientId.creator = creatorPlayer.clientId;
        state.roleToClientId.players = playerMembers.map(member => member.clientId);

        if (state.userName === creatorPlayer.clientId) {
            state.shuffledCards = shuffle([...cardImages]);
            state.briscolaImage = state.shuffledCards.shift();

            for (const member of playerMembers) {
                const hand = state.shuffledCards.splice(0, 3);
                state.playerHands[member.clientId] = hand;
                publish(state.ablyChannel, 'player-hand', { playerName: member.clientId, hand });
            }

            const creatorHand = state.shuffledCards.splice(0, 3);
            state.playerHands[state.userName] = creatorHand;
            publish(state.ablyChannel, 'creator-hand', { hand: creatorHand });

            await assignCreatorHand(creatorHand);
            state.initialGameSetupDone = true;

            publish(state.ablyChannel, 'animate-briscola');
            publish(state.ablyChannel, 'briscola', { card: state.briscolaImage, shuffledDeck: state.shuffledCards });

            state.gameStarted = true;
        }
    });
}

if (typeof window !== 'undefined') window.setupBriscolaCard = setupBriscolaCard;
