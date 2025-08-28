// connection/updateUserList.js
"use strict";

import { isBrowser } from '../utils/isBrowser.js';
import { state } from '../state.js';
import { assignUserNumber } from '../utils/assignUserNumber.js';
import { removeViewer } from '../utils/removeViewer.js';

export function updateUserList() {
  if (!isBrowser()) return;

  state.ablyChannel.presence.get((err, members) => {
    if (err) return;
    const userListDiv        = document.getElementById('user-list');
    const userListUtentiDiv  = document.getElementById('user-list-utenti');
    const userActionsDiv     = document.getElementById('user-actions');
    const colonnaDiv         = document.getElementById('colonna');
    if (!(userListDiv && userListUtentiDiv && userActionsDiv && colonnaDiv)) return;

    members.sort((a, b) => b.timestamp - a.timestamp);

    let creatorMember  = null,
        playerMembers  = [],
        viewerMembers  = [];

    members.forEach(member => {
      if (member?.clientId) {
        const memberRole = member.data?.role?.toLowerCase() || 'player';
        if (memberRole === 'creator') creatorMember = member;
        else if (memberRole === 'player') playerMembers.push(member);
        else if (memberRole === 'viewer') viewerMembers.push(member);
      }
    });

    const creatorHTML = creatorMember
      ? `<div class="user-item">
           <div class="user-icon-container">
             <img src="/icone/${assignUserNumber(creatorMember.clientId)}.png"
                  class="user-icon" alt="Avatar">
           </div>
           <span>${creatorMember.clientId}</span>
         </div>`
      : '';

    const vsHTML = `<div class="user-item">
                      <img src="/image/vs.svg" alt="VS"
                           style="width:60px; height:60px;">
                    </div>`;

    const playerHTML = playerMembers.map(member => `
      <div class="user-item">
        <div class="user-icon-container">
          <img src="/icone/${assignUserNumber(member.clientId)}.png"
               class="user-icon" alt="Avatar">
        </div>
        <span>${member.clientId}</span>
      </div>`).join('');

    const viewerHTML = viewerMembers.map(member => `
      <div class="user-item">
        <div class="user-icon-container">
          <img src="/icone/${assignUserNumber(member.clientId)}.png"
               class="user-icon" alt="Avatar">
        </div>
        <span class="viewer-name">${member.clientId}</span>
      </div>`).join('');

    userListDiv.innerHTML       = creatorHTML + vsHTML + playerHTML;
    userListUtentiDiv.innerHTML = viewerHTML;
    userListUtentiDiv.style.display =
      viewerMembers.length > 0 ? 'block' : 'none';

    if (state.userRole === 'viewer') {
      if (!document.getElementById('exit-button')) {
        const exitButton = document.createElement('button');
        exitButton.id        = 'exit-button';
        exitButton.className = 'exit-button';
        exitButton.textContent = 'Esci';
        exitButton.onclick     = () => removeViewer(state.userName);
        colonnaDiv.insertBefore(exitButton, userActionsDiv);
      }
      userActionsDiv.innerHTML = `
        <div class="user-item">
          <button onclick="requestCards('creator')">Mostrami le carte</button>
        </div>
        <div class="user-item">
          <button onclick="requestCards('player')">Mostrami le carte</button>
        </div>`;
      Object.assign(userActionsDiv.style, {
        display: 'flex',
        borderBottom: '1px solid #dddddd',
        paddingTop: '10px',
        paddingBottom: '10px',
        overflowY: 'auto',
        justifyContent: 'space-around'
      });
    } else {
      const exitBtn = document.getElementById('exit-button');
      if (exitBtn) exitBtn.remove();
      userActionsDiv.innerHTML = '';
      userActionsDiv.style      = '';
    }
  });
}

if (typeof window !== 'undefined') window.updateUserList = updateUserList;
