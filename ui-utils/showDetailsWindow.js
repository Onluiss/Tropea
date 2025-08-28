// ui-utils/showDetailsWindow.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { distributeCards } from '../deck/distributeCards.js';
import { assignUserNumber } from '../utils/assignUserNumber.js';

export function showDetailsWindow() {
  if (!isBrowser()) return;

  if (state.gameStarted || window.gameStateMessage) {
    distributeCards();
    return;
  }

  state.ablyChannel.presence.get((err, members) => {
        if (err) {
            setTimeout(showDetailsWindow, 250);
            return;
        }

        const validRoles = ['player', 'creator'];
        const players = members.filter(member =>
            member.data && member.data.role && validRoles.includes(member.data.role.toLowerCase())
        );

        if (players.length < 2) {
            setTimeout(showDetailsWindow, 250);
            return;
        }

        const creatorPlayer = players.find(member => member.data.role.toLowerCase() === 'creator');
        const playerMembers = players.filter(member => member.data.role.toLowerCase() === 'player');

        if (!creatorPlayer || playerMembers.length === 0) {
            setTimeout(showDetailsWindow, 250);
            return;
        }

        const gameBoard = document.getElementById('game-board');
        if (!gameBoard) return;

        const creatorName       = creatorPlayer.clientId;
        const creatorUserNumber = assignUserNumber(creatorName);
        const otherPlayerName   = playerMembers[0].clientId;
        const playerUserNumber  = assignUserNumber(otherPlayerName);

        const detailsWindow = document.createElement('div');
        detailsWindow.id = 'details-window';
        detailsWindow.style.position = 'absolute';
        detailsWindow.style.left = '50%';
        detailsWindow.style.top = '50%';
        detailsWindow.style.transform = 'translate(-50%, -50%)';
        detailsWindow.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        detailsWindow.style.borderRadius = '10px';
        detailsWindow.style.padding = '30px';
        detailsWindow.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        detailsWindow.style.width = '60%';
        detailsWindow.style.textAlign = 'center';
        detailsWindow.style.zIndex = '10000';

        detailsWindow.innerHTML = `
            <h3 style="margin: 0px;">Inizia la partita!</h3>
            <div id="avatar-section" style="display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 20px 0; width: 100%;">
                <div style="display: flex; align-items: center; justify-content: space-evenly; width: 80%; margin: 0 auto;">
                    <div style="display: flex; flex-direction: column; align-items: center; width: 120px;">
                        <img src="/icone/${creatorUserNumber}.png" alt="Avatar di ${creatorName}" 
                             style="width: 80px; height: 80px; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);">
                        <span style="font-size: 18px; font-weight: bold; margin-top: 5px;">${creatorName}</span>
                    </div>
                    <div style="width: 120px; display: flex; justify-content: center;">
                        <img src="/image/vs.svg" alt="VS" style="width: 60px; height: 60px;">
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: center; width: 120px;">
                        <img src="/icone/${playerUserNumber}.png" alt="Avatar di ${otherPlayerName}" 
                             style="width: 80px; height: 80px; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);">
                        <span style="font-size: 18px; font-weight: bold; margin-top: 5px;">${otherPlayerName}</span>
                    </div>
                </div>
                <div style="width: 80%; margin: 10px auto; border-bottom: 1px solid #dddddd;"></div>
            </div>
        `;
        gameBoard.appendChild(detailsWindow);

        setTimeout(() => {
            detailsWindow.remove();
            if (state.userRole !== 'viewer') {
                state.ablyChannel.publish('details-closed', {});
                distributeCards();
            }
        }, 5000);
    });
}

if (typeof window !== 'undefined') window.showDetailsWindow = showDetailsWindow;
