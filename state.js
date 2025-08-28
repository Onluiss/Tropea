"use strict";

/**
 * Stato globale dell'applicazione e della partita.
 * Ogni variabile è commentata per spiegare la sua funzione.
 */

import { isBrowser } from "./utils/isBrowser.js";
import { shuffle }    from "./utils/shuffle.js";

import { animationAudio } from  "./constants/animationAudio.js";
import { audio } from  "./constants/audio.js";
import { cardImages } from  "./constants/cardImages.js";
import { cardPlayAudio } from  "./constants/cardPlayAudio.js";
import { cardScale } from  "./constants/cardScale.js";
import { cardValues } from  "./constants/cardValues.js";
import { cardWinAudio } from  "./constants/cardWinAudio.js";
import { countdownSound } from  "./constants/countdownSound.js";
import { emoticons } from  "./constants/emoticons.js";
import { finalSound } from  "./constants/finalSound.js";
import { myTurnAudio } from  "./constants/myTurnAudio.js";

// Parametri utente/partita prelevati dalla URL
let urlParams, tableId, currentTableId, roleParam, userName, userRole;

if (isBrowser()) {
  urlParams        = new URLSearchParams(window.location.search);     // Oggetto con i parametri della query URL
  tableId          = urlParams.get('tableId');                        // ID del tavolo di gioco corrente
  currentTableId   = tableId;                                         // Alias per l'ID tavolo (può cambiare durante la partita)
  roleParam        = urlParams.get('role') || 'player';               // Ruolo richiesto da URL: "creator", "player", "viewer"
  userName         = urlParams.get('userName') || "Guest";            // Nome utente impostato o "Guest"
  userRole         = roleParam.toLowerCase();                         // Ruolo normalizzato
}

export const state = {
  // === PARAMETRI DI INIZIALIZZAZIONE PARTITA/UTENTE ===

  urlParams,                 // Oggetto con i parametri della query URL
  tableId,                   // ID del tavolo di gioco corrente
  currentTableId,            // Copia/alias dell'id tavolo (per gestioni avanzate)
  roleParam,                 // Ruolo passato da URL (string)
  userName,                  // Nome utente
  userRole,                  // Ruolo attivo: "creator", "player" o "viewer"

  // === COSTANTI E RISORSE STATICHE ===

  cardScale,                 // Fattore di scala per la visualizzazione delle carte
  isViewer: (userRole === 'viewer'), // True se l'utente è solo spettatore
  animationAudio,            // Oggetto con suoni per le animazioni
  audio,                     // Oggetto con suoni generici
  cardPlayAudio,             // Suoni per la giocata della carta
  cardWinAudio,              // Suoni per la vittoria
  myTurnAudio,               // Suono per il proprio turno
  cardImages,                // Oggetto con immagini delle carte
  cardValues,                // Oggetto con i valori delle carte
  emoticons,                 // Set di emoticon usabili

  // === FUNZIONI UTILI ===

  shuffle,                   // Funzione per mischiare array (mazzi ecc.)

  // === VARIABILI DINAMICHE DELLO STATO DI GIOCO ===

  isMyTurn: (userRole === 'creator'), // True se è il turno dell'utente locale
  turnTimer: 'off',           // Stato del timer ("off", "bottom", "top")
  timerInterval: null,        // ID dell'intervallo timer (per clearInterval)
  cardAlreadyClicked: false,  // True se l'utente ha già cliccato una carta nel proprio turno
  ablyRealtime: null,         // Istanza di connessione Ably realtime
  ablyChannel: null,          // Canale Ably per la partita corrente

  briscolaImage: null,        // Immagine della briscola attuale
  shuffledCards: null,        // Array di carte mischiate (mazzo)
  gameStarted: false,         // True se la partita è iniziata
  deckIndex: 40,              // Indice carte rimaste nel mazzo (default: 40)
  playerHands: {},            // Oggetto con le mani dei giocatori (chiave: nome)
  cardsDisplayedForViewer: false, // True se le carte sono state mostrate al viewer
  hasViewerRequestedCards: false, // True se il viewer ha richiesto di vedere le carte
  briscolaAnimated: false,    // True se la briscola è animata
  initialGameSetupDone: false,// True se la partita è stata inizializzata
  isDetailsWindowShown: false,// True se la finestra dei dettagli è visibile
  isUpdatingPlaceholderBars: false, // True se si stanno aggiornando le barre dei placeholder
  viewerForcedSwap: false,    // True se il viewer ha forzato uno swap delle mani

  // === TRACCIA DELLE CARTE GIOCATE SUL TAVOLO ===

  creatorPlayedCard: null,    // Carta giocata dal creator (valore/oggetto)
  playerPlayedCard: null,     // Carta giocata dal player (valore/oggetto)
  creatorPlayedIndex: null,   // Indice posizione carta giocata dal creator
  playerPlayedIndex: null,    // Indice posizione carta giocata dal player

  // === PUNTEGGI ===

  creatorPoints: 0,           // Punteggio creator
  playerPoints: 0,            // Punteggio player
  creatorGamesWon: 0,         // Partite vinte creator
  playerGamesWon: 0,          // Partite vinte player

  // === TIMER E TEMPI ===

  timerRemaining : 45,        // Secondi rimanenti per il turno attuale
  timeOffset     : 0,         // Offset ms tra clock locale e clock server Ably
  timerExpiry    : null,      // Timestamp assoluto di scadenza timer

  timer_duration_secs: 45,    // Durata timer del turno (secondi)
  arc_full_secs: 60,          // Durata completa dell'animazione timer/arc

  // === GESTIONE DELLE POSIZIONI DELLE CARTE ===

  placeholdersSwapped: false, // True se le mani sono state scambiate (alto/basso)

  // === AVVISI E DUPLICAZIONI ===

  activeAlerts: [],           // Array di alert attivi
  alreadyHandled: {},         // Oggetto per tracciare eventi già gestiti

  // === RUOLI E IDENTIFICATIVI CLIENT ===

  roleToClientId: {           // Mappa ruoli -> clientId (creator, players[])
    creator: null,
    players: []
  },

  // === GESTIONE RICHIESTE E FLAG DI STATO ===

  isBusy: false,              // True se il sistema è impegnato (giocata/distribuzione carte)
  pendingRequests: [],        // Array di richieste in attesa (spesso viewer)

  hasRequestedCards: false,   // True se qualcuno ha richiesto di vedere le carte
  viewerAuthorization: { creator: false, player: false }, // Autorizzazione viewer per vedere le mani
  briscolaDrawn: false,       // True se la briscola è stata pescata
  currentTurn: 'creator',     // Turno attuale ("creator" o "player")

  iWasBusy: false,            // True se l'utente era impegnato nell'azione precedente
  busyUnwinding: false,       // True se il sistema sta "smaltendo" azioni pendenti

  lastSnapshot: '',           // Stringa JSON dell'ultimo snapshot inviato/ricevuto

  // === SUBSCRIPTION FLAG ===
  // Flag che indicano se sono attive le subscription ai vari eventi Ably (per evitare duplicazioni)

  creatorHandSubscribed: false,
  requestCardsSubscribedCreator: false,

  playerHandSubscribed: false,
  requestCardsSubscribedPlayer: false,

  detailsClosedSubscribed: false,
  cardsRefusedSubscribed: false,
  sendCardsSubscribed: false,
  deckUpdateSubscribed: false,

  animateBriscolaSubscribed: false,
  messageSubscribed: false,
  briscolaSubscribed: false,
  gameStateSubscribed: false,

  requestCurrentDeckSubscribed: false,
  gameStartedSubscribed: false,
  cardPlayedSubscribed: false,
  drawCardSubscribed: false,
  cardsDistributedSubscribed: false,
  gameEndedSubscribed: false,
  resetGameSubscribed: false,
  timerTickSubscribed: false,
  timerStartSubscribed: false,

  // Eventuali altre flag di subscription...
};

if (typeof window !== 'undefined') window.state = state;
