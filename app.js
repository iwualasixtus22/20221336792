// ============================================================================
// MatchDay Live - Core JavaScript Application
// ============================================================================

// --- Mock Database: Fixtures & Live Matches ---
const matchesDatabase = [
  {
    id: "match-1",
    league: "Premier League",
    status: "live", // live, upcoming, finished
    minute: 72,
    spectators: 142850,
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-playing-football-or-soccer-on-the-field-31782-large.mp4",
    homeTeam: {
      name: "Liverpool FC",
      short: "LIV",
      logoColor: "#ff3b30",
      tag: "liv",
      formation: "4-3-3",
      score: 2,
      players: [
        { number: 1, name: "Alisson Becker", pos: "GK", rating: 7.2 },
        { number: 4, name: "Virgil van Dijk", pos: "DF", rating: 8.1 },
        { number: 5, name: "Ibrahima Konaté", pos: "DF", rating: 7.4 },
        { number: 66, name: "Trent Alexander-Arnold", pos: "DF", rating: 7.8 },
        { number: 26, name: "Andrew Robertson", pos: "DF", rating: 7.3 },
        { number: 10, name: "Alexis Mac Allister", pos: "MD", rating: 7.5 },
        { number: 8, name: "Dominik Szoboszlai", pos: "MD", rating: 7.6 },
        { number: 17, name: "Curtis Jones", pos: "MD", rating: 6.9 },
        { number: 11, name: "Mohamed Salah", pos: "FW", rating: 8.5 },
        { number: 7, name: "Luis Díaz", pos: "FW", rating: 7.4 },
        { number: 9, name: "Darwin Núñez", pos: "FW", rating: 7.0 }
      ]
    },
    awayTeam: {
      name: "Manchester United",
      short: "MUN",
      logoColor: "#ffd214",
      tag: "mun",
      formation: "4-2-3-1",
      score: 1,
      players: [
        { number: 24, name: "André Onana", pos: "GK", rating: 7.5 },
        { number: 19, name: "Raphaël Varane", pos: "DF", rating: 6.8 },
        { number: 5, name: "Harry Maguire", pos: "DF", rating: 7.0 },
        { number: 20, name: "Diogo Dalot", pos: "DF", rating: 7.2 },
        { number: 23, name: "Luke Shaw", pos: "DF", rating: 6.7 },
        { number: 18, name: "Casemiro", pos: "MD", rating: 7.1 },
        { number: 37, name: "Kobbie Mainoo", pos: "MD", rating: 7.4 },
        { number: 8, name: "Bruno Fernandes", pos: "MD", rating: 8.0 },
        { number: 17, name: "Alejandro Garnacho", pos: "FW", rating: 7.3 },
        { number: 10, name: "Marcus Rashford", pos: "FW", rating: 6.9 },
        { number: 11, name: "Rasmus Højlund", pos: "FW", rating: 7.2 }
      ]
    },
    stats: {
      possession: { home: 54, away: 46 },
      shots: { home: 14, away: 9 },
      fouls: { home: 8, away: 11 },
      yellow: { home: 1, away: 2 },
      red: { home: 0, away: 0 }
    },
    timeline: [
      { minute: 0, type: "kickoff", title: "Match Started", desc: "First half kicks off at Anfield." },
      { minute: 14, type: "goal", title: "Goal! Liverpool 1-0", desc: "Mohamed Salah finishes a fine cross from Alexander-Arnold." },
      { minute: 32, type: "card-yellow", title: "Yellow Card (MUN)", desc: "Casemiro cautioned for a tactical foul on Szoboszlai." },
      { minute: 45, type: "halftime", title: "Half-Time", desc: "Teams head to the dressing rooms. Liverpool lead 1-0." },
      { minute: 46, type: "kickoff", title: "Second Half Started", desc: "Action resumes at Anfield." },
      { minute: 58, type: "goal", title: "Goal! Manchester United 1-1", desc: "Bruno Fernandes scores with a clinical volley from outside the box." },
      { minute: 67, type: "goal", title: "Goal! Liverpool 2-1", desc: "Darwin Núñez heads home from a corner kick!" }
    ],
    polls: [
      {
        id: "poll-1-1",
        question: "Who will win the match?",
        voted: false,
        selectedIdx: null,
        options: [
          { text: "Liverpool FC", votes: 4850 },
          { text: "Manchester United", votes: 2410 },
          { text: "Draw", votes: 1205 }
        ]
      },
      {
        id: "poll-1-2",
        question: "Man of the Match so far?",
        voted: false,
        selectedIdx: null,
        options: [
          { text: "Mohamed Salah", votes: 3120 },
          { text: "Bruno Fernandes", votes: 1980 },
          { text: "Darwin Núñez", votes: 2450 }
        ]
      }
    ]
  },
  {
    id: "match-2",
    league: "La Liga",
    status: "live",
    minute: 35,
    spectators: 210420,
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-football-player-kicking-the-ball-31784-large.mp4",
    homeTeam: {
      name: "Real Madrid",
      short: "RMA",
      logoColor: "#f0f0f0",
      tag: "rma",
      formation: "4-3-1-2",
      score: 0,
      players: [
        { number: 1, name: "Thibaut Courtois", pos: "GK", rating: 7.0 },
        { number: 3, name: "Éder Militão", pos: "DF", rating: 7.2 },
        { number: 22, name: "Antonio Rüdiger", pos: "DF", rating: 7.5 },
        { number: 2, name: "Dani Carvajal", pos: "DF", rating: 7.1 },
        { number: 23, name: "Ferland Mendy", pos: "DF", rating: 7.0 },
        { number: 18, name: "Aurélien Tchouaméni", pos: "MD", rating: 7.3 },
        { number: 15, name: "Federico Valverde", pos: "MD", rating: 7.6 },
        { number: 8, name: "Toni Kroos", pos: "MD", rating: 7.8 },
        { number: 5, name: "Jude Bellingham", pos: "MD", rating: 7.4 },
        { number: 7, name: "Vinícius Júnior", pos: "FW", rating: 7.5 },
        { number: 11, name: "Rodrygo Goes", pos: "FW", rating: 7.2 }
      ]
    },
    awayTeam: {
      name: "FC Barcelona",
      short: "BAR",
      logoColor: "#007aff",
      tag: "bar",
      formation: "4-3-3",
      score: 0,
      players: [
        { number: 1, name: "Marc-André ter Stegen", pos: "GK", rating: 7.3 },
        { number: 4, name: "Ronald Araújo", pos: "DF", rating: 7.4 },
        { number: 33, name: "Pau Cubarsí", pos: "DF", rating: 7.1 },
        { number: 23, name: "Jules Koundé", pos: "DF", rating: 7.0 },
        { number: 2, name: "João Cancelo", pos: "DF", rating: 7.2 },
        { number: 15, name: "Andreas Christensen", pos: "MD", rating: 6.9 },
        { number: 21, name: "Frenkie de Jong", pos: "MD", rating: 7.5 },
        { number: 22, name: "Ilkay Gündogan", pos: "MD", rating: 7.4 },
        { number: 27, name: "Lamine Yamal", pos: "FW", rating: 7.8 },
        { number: 11, name: "Raphinha Dias", pos: "FW", rating: 7.1 },
        { number: 9, name: "Robert Lewandowski", pos: "FW", rating: 7.0 }
      ]
    },
    stats: {
      possession: { home: 47, away: 53 },
      shots: { home: 4, away: 5 },
      fouls: { home: 5, away: 6 },
      yellow: { home: 1, away: 0 },
      red: { home: 0, away: 0 }
    },
    timeline: [
      { minute: 0, type: "kickoff", title: "Match Started", desc: "El Clásico kicks off at the Santiago Bernabéu." },
      { minute: 19, type: "card-yellow", title: "Yellow Card (RMA)", desc: "Dani Carvajal gets a yellow card for pulling down Raphinha." }
    ],
    polls: [
      {
        id: "poll-2-1",
        question: "Who will break the deadlock?",
        voted: false,
        selectedIdx: null,
        options: [
          { text: "Real Madrid", votes: 5200 },
          { text: "FC Barcelona", votes: 4100 },
          { text: "No one (0-0)", votes: 940 }
        ]
      }
    ]
  },
  {
    id: "match-3",
    league: "Premier League",
    status: "upcoming",
    minute: 0,
    spectators: 0,
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stadium-lights-at-night-34241-large.mp4",
    homeTeam: {
      name: "Chelsea FC",
      short: "CHE",
      logoColor: "#007aff",
      tag: "che",
      formation: "4-2-3-1",
      score: 0,
      players: [
        { number: 1, name: "Robert Sánchez", pos: "GK", rating: 6.0 },
        { number: 2, name: "Axel Disasi", pos: "DF", rating: 6.0 },
        { number: 6, name: "Thiago Silva", pos: "DF", rating: 6.0 },
        { number: 27, name: "Malo Gusto", pos: "DF", rating: 6.0 },
        { number: 21, name: "Ben Chilwell", pos: "DF", rating: 6.0 },
        { number: 25, name: "Moisés Caicedo", pos: "MD", rating: 6.0 },
        { number: 8, name: "Enzo Fernández", pos: "MD", rating: 6.0 },
        { number: 20, name: "Cole Palmer", pos: "MD", rating: 6.0 },
        { number: 23, name: "Conor Gallagher", pos: "MD", rating: 6.0 },
        { number: 7, name: "Raheem Sterling", pos: "FW", rating: 6.0 },
        { number: 15, name: "Nicolas Jackson", pos: "FW", rating: 6.0 }
      ]
    },
    awayTeam: {
      name: "Arsenal FC",
      short: "ARS",
      logoColor: "#ff3b30",
      tag: "ars",
      formation: "4-3-3",
      score: 0,
      players: [
        { number: 22, name: "David Raya", pos: "GK", rating: 6.0 },
        { number: 2, name: "William Saliba", pos: "DF", rating: 6.0 },
        { number: 6, name: "Gabriel Magalhães", pos: "DF", rating: 6.0 },
        { number: 4, name: "Ben White", pos: "DF", rating: 6.0 },
        { number: 35, name: "Oleksandr Zinchenko", pos: "DF", rating: 6.0 },
        { number: 41, name: "Declan Rice", pos: "MD", rating: 6.0 },
        { number: 8, name: "Martin Ødegaard", pos: "MD", rating: 6.0 },
        { number: 29, name: "Kai Havertz", pos: "MD", rating: 6.0 },
        { number: 7, name: "Bukayo Saka", pos: "FW", rating: 6.0 },
        { number: 11, name: "Gabriel Martinelli", pos: "FW", rating: 6.0 },
        { number: 9, name: "Gabriel Jesus", pos: "FW", rating: 6.0 }
      ]
    },
    stats: {
      possession: { home: 0, away: 0 },
      shots: { home: 0, away: 0 },
      fouls: { home: 0, away: 0 },
      yellow: { home: 0, away: 0 },
      red: { home: 0, away: 0 }
    },
    timeline: [
      { minute: 0, type: "scheduled", title: "Fixture Scheduled", desc: "London Derby kicks off today at 22:30." }
    ],
    polls: [
      {
        id: "poll-3-1",
        question: "London Derby: Who takes the 3 points?",
        voted: false,
        selectedIdx: null,
        options: [
          { text: "Chelsea FC", votes: 1250 },
          { text: "Arsenal FC", votes: 3100 },
          { text: "Draw", votes: 850 }
        ]
      }
    ]
  },
  {
    id: "match-4",
    league: "Champions League",
    status: "finished",
    minute: 90,
    spectators: 0,
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-man-holding-a-soccer-ball-31778-large.mp4",
    homeTeam: {
      name: "Manchester City",
      short: "MCI",
      logoColor: "#00e5ff",
      tag: "mci",
      formation: "4-1-4-1",
      score: 3,
      players: [
        { number: 31, name: "Ederson Moraes", pos: "GK", rating: 7.1 },
        { number: 3, name: "Rúben Dias", pos: "DF", rating: 7.4 },
        { number: 5, name: "John Stones", pos: "DF", rating: 8.0 },
        { number: 2, name: "Kyle Walker", pos: "DF", rating: 7.2 },
        { number: 24, name: "Josko Gvardiol", pos: "DF", rating: 7.5 },
        { number: 16, name: "Rodri Hernández", pos: "MD", rating: 8.3 },
        { number: 17, name: "Kevin De Bruyne", pos: "MD", rating: 8.9 },
        { number: 20, name: "Bernardo Silva", pos: "MD", rating: 8.1 },
        { number: 47, name: "Phil Foden", pos: "MD", rating: 7.9 },
        { number: 10, name: "Jack Grealish", pos: "FW", rating: 7.0 },
        { number: 9, name: "Erling Haaland", pos: "FW", rating: 8.4 }
      ]
    },
    awayTeam: {
      name: "Paris Saint-Germain",
      short: "PSG",
      logoColor: "#0f1522",
      tag: "psg",
      formation: "4-3-3",
      score: 1,
      players: [
        { number: 99, name: "G. Donnarumma", pos: "GK", rating: 6.4 },
        { number: 5, name: "Marquinhos Corrêa", pos: "DF", rating: 6.5 },
        { number: 21, name: "Lucas Hernández", pos: "DF", rating: 6.2 },
        { number: 2, name: "Achraf Hakimi", pos: "DF", rating: 7.0 },
        { number: 25, name: "Nuno Mendes", pos: "DF", rating: 6.8 },
        { number: 4, name: "Manuel Ugarte", pos: "MD", rating: 6.5 },
        { number: 17, name: "Vitinha Ferreira", pos: "MD", rating: 7.1 },
        { number: 33, name: "Warren Zaïre-Emery", pos: "MD", rating: 7.2 },
        { number: 10, name: "Ousmane Dembélé", pos: "FW", rating: 6.9 },
        { number: 29, name: "Bradley Barcola", pos: "FW", rating: 6.6 },
        { number: 7, name: "Kylian Mbappé", pos: "FW", rating: 7.5 }
      ]
    },
    stats: {
      possession: { home: 58, away: 42 },
      shots: { home: 18, away: 11 },
      fouls: { home: 9, away: 12 },
      yellow: { home: 1, away: 3 },
      red: { home: 0, away: 0 }
    },
    timeline: [
      { minute: 0, type: "kickoff", title: "Match Started", desc: "Champions League Quarter Final begins at the Etihad." },
      { minute: 22, type: "goal", title: "Goal! Man City 1-0", desc: "Erling Haaland slotting home from De Bruyne's defense-splitting pass." },
      { minute: 39, type: "card-yellow", title: "Yellow Card (PSG)", desc: "Hakimi carded for a robust sliding tackle on Grealish." },
      { minute: 45, type: "halftime", title: "Half-Time", desc: "Man City lead 1-0." },
      { minute: 55, type: "goal", title: "Goal! Man City 2-0", desc: "Kevin De Bruyne bends a masterclass free-kick into the top bin!" },
      { minute: 71, type: "goal", title: "Goal! PSG Pulls One Back 2-1", desc: "Kylian Mbappé drills a clinical finish past Ederson." },
      { minute: 86, type: "goal", title: "Goal! Man City 3-1", desc: "Phil Foden curls it from the edge of the box to seal the match!" },
      { minute: 90, type: "fulltime", title: "Full-Time", desc: "Manchester City advance with a 3-1 victory over PSG." }
    ],
    polls: [
      {
        id: "poll-4-1",
        question: "Was Man City's victory deserved?",
        voted: true,
        selectedIdx: 0,
        options: [
          { text: "Absolutely", votes: 8900 },
          { text: "PSG was unlucky", votes: 2300 },
          { text: "Undecided", votes: 450 }
        ]
      }
    ]
  }
];

// --- Application State ---
let activeMatch = matchesDatabase[0];
let simulationInterval = null;
let pitchAnimationInterval = null;
let chatSimulationInterval = null;

// --- Chat Messages Templates ---
const chatUsernames = [
  "RedsFan99", "UnitedBeliever", "Kopite_1892", "DevilAdvocate", "SalahMagic",
  "RashyG10", "TacticalGeek", "GoonerGeorge", "ChelseaBlue4", "Madridista90",
  "BarcaBoy", "Cityslicker", "HaalandMachine", "MbappeStan", "RefBlowTheWhistle"
];

const generalChatMessages = [
  "What a match this is!",
  "Referee has been awful today...",
  "Anyone got a lag-free stream backup?",
  "That midfield battle is getting intense.",
  "We need a substitution ASAP.",
  "Unbelievable atmosphere in the stadium!",
  "Defending has been top class from both sides.",
  "Which quality source are you guys on? Stream 1 is crisp.",
  "This is peak football right here.",
  "Tactical shift needed in the second half."
];

const homeTeamCheerMessages = [
  "LETS GOOOOOOO!",
  "Superb play! Absolutely dominating.",
  "Our front line is cooking today!",
  "Salah is unstoppable right now.",
  "EASY WIN LADS!"
];

const awayTeamCheerMessages = [
  "Come on United, fight back!",
  "We are still in this! Believe!",
  "Bruno is carrying this midfield.",
  "That was a clear foul! Come on ref!",
  "Counter attack loading..."
];

const goalReactMessages = [
  "GOOOOOOOOAAAAAAALLLLLLLL!!!!!!!!!",
  "OH MY GOODNESS WHAT A FINISH!",
  "I'm screaming!!!! What a goal!",
  "Absolute absolute masterclass!",
  "Game over! Incredible striker play!"
];

const cardReactMessages = [
  "Clear card! Ref was right there.",
  "Harsh card in my opinion.",
  "He's lucky it wasn't a red card honestly.",
  "Stupid tackle, unnecessary challenge."
];

// --- Select UI Elements ---
const videoPlayer = document.getElementById("live-video-player");
const btnPlayPause = document.getElementById("btn-play-pause");
const btnMute = document.getElementById("btn-mute");
const btnFullscreen = document.getElementById("btn-toggle-fullscreen");
const streamSourceLabel = document.getElementById("stream-source-label");
const selectQuality = document.getElementById("select-quality");

const playerHomeTeam = document.getElementById("player-home-team");
const playerAwayTeam = document.getElementById("player-away-team");
const playerLiveScore = document.getElementById("player-live-score");
const playerMatchTimer = document.getElementById("player-match-timer");
const spectatorsValue = document.getElementById("spectators-value");

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");

const chatMessagesContainer = document.getElementById("live-chat-messages");
const chatForm = document.getElementById("chat-send-form");
const chatUserInput = document.getElementById("chat-user-input");

const matchesSwitcherList = document.getElementById("matches-switcher-list");

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  setupVideoControls();
  setupChatForm();
  renderMatchesList();
  loadMatch(activeMatch);
});

// --- Tab Setup ---
function setupTabs() {
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active from buttons
      tabButtons.forEach(b => b.classList.remove("active"));
      // Add active to clicked
      btn.classList.add("active");
      
      // Get target pane
      const targetPaneId = btn.getAttribute("data-tab");
      
      // Hide all panes
      tabPanes.forEach(pane => pane.classList.remove("active"));
      // Show target
      document.getElementById(targetPaneId).classList.add("active");
    });
  });
}

// --- Custom Video Controls Setup ---
function setupVideoControls() {
  // Play/Pause
  btnPlayPause.addEventListener("click", () => {
    if (videoPlayer.paused) {
      videoPlayer.play();
      btnPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
      videoPlayer.pause();
      btnPlayPause.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
  });

  // Mute/Unmute
  btnMute.addEventListener("click", () => {
    if (videoPlayer.muted) {
      videoPlayer.muted = false;
      btnMute.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    } else {
      videoPlayer.muted = true;
      btnMute.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    }
  });

  // Quality Change
  selectQuality.addEventListener("change", (e) => {
    const quality = e.target.value;
    streamSourceLabel.innerText = `Source: Feed (${quality})`;
    
    // Simulate minor visual reload buffering
    videoPlayer.style.opacity = "0.5";
    setTimeout(() => {
      videoPlayer.style.opacity = "1";
    }, 400);
  });

  // Fullscreen
  btnFullscreen.addEventListener("click", () => {
    const playerContainer = document.getElementById("match-video-container");
    if (!document.fullscreenElement) {
      if (playerContainer.requestFullscreen) {
        playerContainer.requestFullscreen();
      } else if (playerContainer.webkitRequestFullscreen) { /* Safari */
        playerContainer.webkitRequestFullscreen();
      } else if (playerContainer.msRequestFullscreen) { /* IE11 */
        playerContainer.msRequestFullscreen();
      }
      btnFullscreen.innerHTML = '<i class="fa-solid fa-minimize"></i>';
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      btnFullscreen.innerHTML = '<i class="fa-solid fa-expand"></i>';
    }
  });

  // Toggle fullscreen state visual adjustments
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
      btnFullscreen.innerHTML = '<i class="fa-solid fa-expand"></i>';
    }
  });
}

// --- Live Chat Operations ---
function setupChatForm() {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const messageText = chatUserInput.value.trim();
    if (!messageText) return;
    
    // Append user message
    appendChatMessage("YOU", activeMatch.homeTeam.tag, messageText, true);
    
    // Clear input
    chatUserInput.value = "";
    
    // Trigger simulated reaction shortly after user messages sometimes
    setTimeout(() => {
      simulateSingleChatComment();
    }, 1200);
  });
}

function appendChatMessage(username, teamTag, messageText, isUser = false) {
  const msgBubble = document.createElement("div");
  msgBubble.classList.add("chat-bubble");
  if (isUser) {
    msgBubble.classList.add("user-msg");
  }

  // Create metadata element
  const meta = document.createElement("div");
  meta.classList.add("chat-meta");

  const userSpan = document.createElement("span");
  userSpan.classList.add("chat-username");
  userSpan.innerText = username;
  meta.appendChild(userSpan);

  if (teamTag) {
    const teamSpan = document.createElement("span");
    teamSpan.classList.add("chat-tag", teamTag);
    teamSpan.innerText = teamTag.toUpperCase();
    meta.appendChild(teamSpan);
  }

  msgBubble.appendChild(meta);

  // Message Text
  const textDiv = document.createElement("div");
  textDiv.classList.add("chat-text");
  textDiv.innerText = messageText;
  msgBubble.appendChild(textDiv);

  chatMessagesContainer.appendChild(msgBubble);
  
  // Auto Scroll
  chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;

  // Cleanup old messages to save memory (keep max 60 messages)
  if (chatMessagesContainer.childNodes.length > 60) {
    chatMessagesContainer.removeChild(chatMessagesContainer.firstChild);
  }
}

function startChatSimulation() {
  if (chatSimulationInterval) clearInterval(chatSimulationInterval);
  
  // Inject 4 initial chat bubbles
  chatMessagesContainer.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const randUser = chatUsernames[Math.floor(Math.random() * chatUsernames.length)];
    const randTag = Math.random() > 0.5 ? activeMatch.homeTeam.tag : activeMatch.awayTeam.tag;
    const randMsg = generalChatMessages[Math.floor(Math.random() * generalChatMessages.length)];
    appendChatMessage(randUser, randTag, randMsg);
  }

  // Start periodic chat simulator
  chatSimulationInterval = setInterval(() => {
    if (activeMatch.status === "live") {
      simulateSingleChatComment();
    } else if (activeMatch.status === "upcoming" && Math.random() > 0.6) {
      // slower chat speed for upcoming
      const randUser = chatUsernames[Math.floor(Math.random() * chatUsernames.length)];
      appendChatMessage(randUser, null, "So excited for this kick off! Predictions?");
    }
  }, 3000);
}

function simulateSingleChatComment(forcedCategory = null) {
  const randUser = chatUsernames[Math.floor(Math.random() * chatUsernames.length)];
  const coin = Math.random();
  let teamTag = null;
  let msg = "";

  if (forcedCategory === "goal") {
    teamTag = coin > 0.5 ? activeMatch.homeTeam.tag : activeMatch.awayTeam.tag;
    msg = goalReactMessages[Math.floor(Math.random() * goalReactMessages.length)];
    // double blast for goals
    appendChatMessage(randUser, teamTag, msg);
    setTimeout(() => {
      const anotherUser = chatUsernames[Math.floor(Math.random() * chatUsernames.length)];
      appendChatMessage(anotherUser, teamTag, "GET INNNNN! ⚽🔥");
    }, 600);
    return;
  }
  
  if (forcedCategory === "card") {
    teamTag = coin > 0.5 ? activeMatch.homeTeam.tag : activeMatch.awayTeam.tag;
    msg = cardReactMessages[Math.floor(Math.random() * cardReactMessages.length)];
    appendChatMessage(randUser, teamTag, msg);
    return;
  }

  // Regular comment pick
  if (coin < 0.4) {
    teamTag = activeMatch.homeTeam.tag;
    msg = homeTeamCheerMessages[Math.floor(Math.random() * homeTeamCheerMessages.length)];
  } else if (coin < 0.8) {
    teamTag = activeMatch.awayTeam.tag;
    msg = awayTeamCheerMessages[Math.floor(Math.random() * awayTeamCheerMessages.length)];
  } else {
    teamTag = coin > 0.9 ? "mod" : null;
    msg = generalChatMessages[Math.floor(Math.random() * generalChatMessages.length)];
  }

  appendChatMessage(randUser, teamTag, msg);
}

// --- Match Switcher & Fixtures Loader ---
function renderMatchesList() {
  matchesSwitcherList.innerHTML = "";
  
  matchesDatabase.forEach(m => {
    const card = document.createElement("div");
    card.classList.add("match-card");
    if (m.id === activeMatch.id) {
      card.classList.add("active");
    }

    card.addEventListener("click", () => {
      if (m.id === activeMatch.id) return;
      
      // Update visual highlight
      document.querySelectorAll(".match-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      loadMatch(m);
    });

    // Header: League & Status
    const cardHeader = document.createElement("div");
    cardHeader.classList.add("match-card-header");
    
    const leagueSpan = document.createElement("span");
    leagueSpan.classList.add("match-league");
    leagueSpan.innerText = m.league;
    cardHeader.appendChild(leagueSpan);

    const statusSpan = document.createElement("span");
    statusSpan.classList.add("match-status-pill", m.status);
    if (m.status === "live") {
      statusSpan.innerHTML = `<i class="fa-solid fa-circle" style="font-size:7px; margin-right:3px;"></i> ${m.minute}'`;
    } else if (m.status === "upcoming") {
      statusSpan.innerText = "UPCOMING";
    } else {
      statusSpan.innerText = "FT";
    }
    cardHeader.appendChild(statusSpan);
    card.appendChild(cardHeader);

    // Body: Teams & Scores
    const cardBody = document.createElement("div");
    cardBody.classList.add("match-card-body");

    const teamsDiv = document.createElement("div");
    teamsDiv.classList.add("match-teams");

    const homeRow = document.createElement("div");
    homeRow.classList.add("match-team-row");
    homeRow.innerHTML = `<span style="background-color:${m.homeTeam.logoColor}; display:inline-block; width:10px; height:10px; border-radius:50%; margin-right:6px;"></span> ${m.homeTeam.name}`;
    teamsDiv.appendChild(homeRow);

    const awayRow = document.createElement("div");
    awayRow.classList.add("match-team-row");
    awayRow.innerHTML = `<span style="background-color:${m.awayTeam.logoColor}; display:inline-block; width:10px; height:10px; border-radius:50%; margin-right:6px;"></span> ${m.awayTeam.name}`;
    teamsDiv.appendChild(awayRow);
    cardBody.appendChild(teamsDiv);

    const scoresDiv = document.createElement("div");
    scoresDiv.classList.add("match-scores");

    const homeScoreVal = document.createElement("span");
    homeScoreVal.classList.add("match-score-row");
    if (m.status === "live") homeScoreVal.classList.add("live-score");
    homeScoreVal.innerText = m.status === "upcoming" ? "-" : m.homeTeam.score;
    scoresDiv.appendChild(homeScoreVal);

    const awayScoreVal = document.createElement("span");
    awayScoreVal.classList.add("match-score-row");
    if (m.status === "live") awayScoreVal.classList.add("live-score");
    awayScoreVal.innerText = m.status === "upcoming" ? "-" : m.awayTeam.score;
    scoresDiv.appendChild(awayScoreVal);
    cardBody.appendChild(scoresDiv);

    card.appendChild(cardBody);
    matchesSwitcherList.appendChild(card);
  });
}

function loadMatch(match) {
  activeMatch = match;
  
  // Clear previous intervals
  if (simulationInterval) clearInterval(simulationInterval);
  if (pitchAnimationInterval) clearInterval(pitchAnimationInterval);
  
  // 1. Update Video Player source & metadata overlays
  videoPlayer.src = match.videoUrl;
  videoPlayer.load();
  if (btnPlayPause.innerHTML.includes("play")) {
    btnPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
  }
  videoPlayer.play().catch(e => {
    // Autoplay blocked fallback: show play icon instead
    btnPlayPause.innerHTML = '<i class="fa-solid fa-play"></i>';
    videoPlayer.muted = true;
  });

  playerHomeTeam.innerText = match.homeTeam.short;
  playerAwayTeam.innerText = match.awayTeam.short;
  updateScoreboardText();

  // Spectator count
  if (match.status === "live") {
    spectatorsValue.innerText = `${match.spectators.toLocaleString()} watching`;
    document.getElementById("global-live-ticker").style.display = "flex";
  } else if (match.status === "upcoming") {
    spectatorsValue.innerText = "Match starts soon";
    document.getElementById("global-live-ticker").style.display = "none";
  } else {
    spectatorsValue.innerText = "Match archived";
    document.getElementById("global-live-ticker").style.display = "none";
  }

  // 2. Render static statistics & lineup grids
  renderStats();
  renderLineups();
  renderTimeline();
  renderPolls();
  
  // 3. Initialize dynamic features if live
  startChatSimulation();
  initTacticalPitch();

  if (match.status === "live") {
    startLiveMatchSimulation();
  } else {
    // Idle/Upcoming setups
    if (match.status === "upcoming") {
      playerMatchTimer.innerText = "22:30 BST";
    } else {
      playerMatchTimer.innerText = "FT (Full-Time)";
    }
  }

  // Re-sync matches list state
  renderMatchesList();
}

function updateScoreboardText() {
  if (activeMatch.status === "upcoming") {
    playerLiveScore.innerText = "v";
  } else {
    playerLiveScore.innerText = `${activeMatch.homeTeam.score} - ${activeMatch.awayTeam.score}`;
  }
}

// --- Live Stats Renderer ---
function renderStats() {
  const p = activeMatch.stats;
  const isZero = activeMatch.status === "upcoming";

  // possession
  document.getElementById("stat-possession-home").innerText = isZero ? "0%" : `${p.possession.home}%`;
  document.getElementById("stat-possession-away").innerText = isZero ? "0%" : `${p.possession.away}%`;
  document.getElementById("bar-possession-home").style.width = isZero ? "0%" : `${p.possession.home}%`;
  document.getElementById("bar-possession-away").style.width = isZero ? "0%" : `${p.possession.away}%`;

  // shots
  document.getElementById("stat-shots-home").innerText = isZero ? "0" : p.shots.home;
  document.getElementById("stat-shots-away").innerText = isZero ? "0" : p.shots.away;
  const totalShots = p.shots.home + p.shots.away || 1;
  document.getElementById("bar-shots-home").style.width = isZero ? "0%" : `${(p.shots.home / totalShots) * 100}%`;
  document.getElementById("bar-shots-away").style.width = isZero ? "0%" : `${(p.shots.away / totalShots) * 100}%`;

  // fouls
  document.getElementById("stat-fouls-home").innerText = isZero ? "0" : p.fouls.home;
  document.getElementById("stat-fouls-away").innerText = isZero ? "0" : p.fouls.away;
  const totalFouls = p.fouls.home + p.fouls.away || 1;
  document.getElementById("bar-fouls-home").style.width = isZero ? "0%" : `${(p.fouls.home / totalFouls) * 100}%`;
  document.getElementById("bar-fouls-away").style.width = isZero ? "0%" : `${(p.fouls.away / totalFouls) * 100}%`;

  // yellow
  document.getElementById("stat-yellow-home").innerText = isZero ? "0" : p.yellow.home;
  document.getElementById("stat-yellow-away").innerText = isZero ? "0" : p.yellow.away;
  const totalYellow = p.yellow.home + p.yellow.away || 1;
  document.getElementById("bar-yellow-home").style.width = isZero ? "0%" : `${(p.yellow.home / totalYellow) * 100}%`;
  document.getElementById("bar-yellow-away").style.width = isZero ? "0%" : `${(p.yellow.away / totalYellow) * 100}%`;

  // red
  document.getElementById("stat-red-home").innerText = isZero ? "0" : p.red.home;
  document.getElementById("stat-red-away").innerText = isZero ? "0" : p.red.away;
  const totalRed = p.red.home + p.red.away || 1;
  document.getElementById("bar-red-home").style.width = isZero ? "0%" : `${(p.red.home / totalRed) * 100}%`;
  document.getElementById("bar-red-away").style.width = isZero ? "0%" : `${(p.red.away / totalRed) * 100}%`;
}

// --- Lineup Renderer ---
function renderLineups() {
  document.getElementById("lineup-home-title").innerText = activeMatch.homeTeam.name;
  document.getElementById("lineup-home-formation").innerText = `Formation: ${activeMatch.homeTeam.formation}`;
  
  document.getElementById("lineup-away-title").innerText = activeMatch.awayTeam.name;
  document.getElementById("lineup-away-formation").innerText = `Formation: ${activeMatch.awayTeam.formation}`;

  const homeList = document.getElementById("lineup-home-list");
  const awayList = document.getElementById("lineup-away-list");

  homeList.innerHTML = "";
  awayList.innerHTML = "";

  activeMatch.homeTeam.players.forEach(p => {
    const row = createPlayerRow(p);
    homeList.appendChild(row);
  });

  activeMatch.awayTeam.players.forEach(p => {
    const row = createPlayerRow(p);
    awayList.appendChild(row);
  });
}

function createPlayerRow(player) {
  const row = document.createElement("div");
  row.classList.add("player-row");

  const left = document.createElement("div");
  left.classList.add("player-info-left");
  
  const num = document.createElement("span");
  num.classList.add("player-number");
  num.innerText = player.number;
  left.appendChild(num);

  const name = document.createElement("span");
  name.classList.add("player-name");
  name.innerText = player.name;
  left.appendChild(name);

  const pos = document.createElement("span");
  pos.classList.add("player-position-tag", player.pos.toLowerCase());
  pos.innerText = player.pos;
  left.appendChild(pos);
  row.appendChild(left);

  const rating = document.createElement("span");
  rating.classList.add("player-rating");
  rating.innerText = player.rating.toFixed(1);
  row.appendChild(rating);

  return row;
}

// --- Timeline Renderer ---
function renderTimeline() {
  const timelineFeed = document.getElementById("match-timeline-feed");
  timelineFeed.innerHTML = "";

  // Show chronological order (bottom to top, or just reverse to see newest on top)
  const itemsSorted = [...activeMatch.timeline].reverse();

  itemsSorted.forEach(item => {
    const timeItem = document.createElement("div");
    timeItem.classList.add("timeline-item");

    // Icon code based on event type
    let iconClass = "card-yellow";
    if (item.type === "goal") iconClass = "goal";
    if (item.type === "card-red") iconClass = "card-red";
    if (item.type === "kickoff" || item.type === "halftime" || item.type === "fulltime") iconClass = "";

    const marker = document.createElement("div");
    marker.classList.add("timeline-marker");
    if (iconClass) marker.classList.add(iconClass);
    timeItem.appendChild(marker);

    const timeSpan = document.createElement("span");
    timeSpan.classList.add("timeline-time");
    if (iconClass) timeSpan.classList.add(iconClass);
    timeSpan.innerText = item.minute === 0 ? "Pre" : `${item.minute}'`;
    timeItem.appendChild(timeSpan);

    const content = document.createElement("div");
    content.classList.add("timeline-content");

    const title = document.createElement("span");
    title.classList.add("timeline-title");
    title.innerText = item.title;
    content.appendChild(title);

    const desc = document.createElement("span");
    desc.classList.add("timeline-desc");
    desc.innerText = item.desc;
    content.appendChild(desc);

    timeItem.appendChild(content);
    timelineFeed.appendChild(timeItem);
  });
}

// --- Fan Polls Setup ---
function renderPolls() {
  const container = document.getElementById("fan-polls-container");
  container.innerHTML = "";

  activeMatch.polls.forEach(poll => {
    const card = document.createElement("div");
    card.classList.add("poll-card");
    if (poll.voted) {
      card.classList.add("voted");
    }

    const question = document.createElement("h3");
    question.classList.add("poll-question");
    question.innerText = poll.question;
    card.appendChild(question);

    const optionsDiv = document.createElement("div");
    optionsDiv.classList.add("poll-options");

    // Calculate total votes
    const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0) || 1;

    poll.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.classList.add("poll-option-btn");
      if (poll.voted && poll.selectedIdx === idx) {
        btn.classList.add("selected");
      }

      // Percentage calculation
      const pct = Math.round((opt.votes / totalVotes) * 100);

      // Percentage fill background element
      const fill = document.createElement("div");
      fill.classList.add("poll-percent-fill");
      if (poll.voted) {
        fill.style.width = `${pct}%`;
      }
      btn.appendChild(fill);

      // Text row content
      const textRow = document.createElement("div");
      textRow.classList.add("poll-option-text");
      textRow.innerHTML = `<span>${opt.text}</span>`;
      
      const count = document.createElement("span");
      count.classList.add("poll-vote-count");
      count.innerText = `${pct}% (${opt.votes.toLocaleString()} votes)`;
      textRow.appendChild(count);
      btn.appendChild(textRow);

      // Click event
      btn.addEventListener("click", () => {
        if (poll.voted) return;
        
        poll.voted = true;
        poll.selectedIdx = idx;
        opt.votes += 1; // register voter
        
        // Re-render this match polls with smooth animation
        renderPolls();
      });

      optionsDiv.appendChild(btn);
    });

    card.appendChild(optionsDiv);
    container.appendChild(card);
  });
}

// --- Tactical Radar Pitch Simulator ---
function initTacticalPitch() {
  const radarLog = document.getElementById("radar-live-log");
  radarLog.innerHTML = `<li class="radar-log-item"><span class="radar-log-time">0'</span>Tactical tracking established. Ready for telemetry.</li>`;
  
  if (pitchAnimationInterval) clearInterval(pitchAnimationInterval);
  
  const ball = document.getElementById("match-tracker-ball");
  
  // Set starting position for elements
  ball.style.top = "50%";
  ball.style.left = "50%";
  
  if (activeMatch.status !== "live") {
    // If not live, just put static scatter representation
    return;
  }

  // Animation ticks representing ball and player telemetry
  pitchAnimationInterval = setInterval(() => {
    if (activeMatch.status !== "live") return;
    
    // 1. Move the ball to a random coordinate
    const targetTop = 15 + Math.random() * 70; // 15% to 85% range
    const targetLeft = 10 + Math.random() * 80; // 10% to 90% range
    
    ball.style.top = `${targetTop}%`;
    ball.style.left = `${targetLeft}%`;
    
    // 2. Animate several player dots closer to ball coordinates
    for (let i = 1; i <= 5; i++) {
      const hPlayer = document.getElementById(`player-h${i}`);
      const aPlayer = document.getElementById(`player-a${i}`);
      
      if (hPlayer) {
        // sway randomly towards the ball
        const hTop = targetTop + (Math.random() - 0.5) * 20;
        const hLeft = targetLeft - 5 - (Math.random() * 15);
        hPlayer.style.top = `${Math.max(5, Math.min(95, hTop))}%`;
        hPlayer.style.left = `${Math.max(5, Math.min(95, hLeft))}%`;
      }
      
      if (aPlayer) {
        const aTop = targetTop + (Math.random() - 0.5) * 20;
        const aLeft = targetLeft + 5 + (Math.random() * 15);
        aPlayer.style.top = `${Math.max(5, Math.min(95, aTop))}%`;
        aPlayer.style.left = `${Math.max(5, Math.min(95, aLeft))}%`;
      }
    }
  }, 2500);
}

function appendTacticalCommentary(text, isImportant = false) {
  const log = document.getElementById("radar-live-log");
  const item = document.createElement("li");
  item.classList.add("radar-log-item");
  if (isImportant) {
    item.classList.add("important");
  }

  const timeSpan = document.createElement("span");
  timeSpan.classList.add("radar-log-time");
  if (isImportant) timeSpan.classList.add("important");
  timeSpan.innerText = `${activeMatch.minute}'`;
  
  item.appendChild(timeSpan);
  
  const textNode = document.createTextNode(` ${text}`);
  item.appendChild(textNode);
  
  log.insertBefore(item, log.firstChild);

  // keep max 20 logs
  if (log.childNodes.length > 20) {
    log.removeChild(log.lastChild);
  }
}

// --- Live Match Simulation Engine ---
function startLiveMatchSimulation() {
  playerMatchTimer.innerText = `${activeMatch.minute}:00`;

  simulationInterval = setInterval(() => {
    if (activeMatch.status !== "live") {
      clearInterval(simulationInterval);
      return;
    }

    // 1. Tick match clock (5s real-time = 1 match minute)
    activeMatch.minute += 1;
    if (activeMatch.minute >= 90) {
      activeMatch.status = "finished";
      activeMatch.minute = 90;
      clearInterval(simulationInterval);
      
      activeMatch.timeline.push({
        minute: 90,
        type: "fulltime",
        title: "Full-Time Whistle",
        desc: `The match ends! Final score: ${activeMatch.homeTeam.name} ${activeMatch.homeTeam.score} - ${activeMatch.awayTeam.score} ${activeMatch.awayTeam.name}`
      });
      
      appendTacticalCommentary("Full-time whistle blows! The match has concluded.", true);
      loadMatch(activeMatch); // re-sync UI with FT layout
      return;
    }

    // Update time label
    playerMatchTimer.innerText = `${activeMatch.minute}:00`;

    // 2. Perform event rolls
    const roll = Math.random();
    
    // possession swing (60% chance)
    if (roll < 0.6) {
      const ballHolder = Math.random() > 0.5 ? activeMatch.homeTeam : activeMatch.awayTeam;
      const opponent = ballHolder === activeMatch.homeTeam ? activeMatch.awayTeam : activeMatch.homeTeam;
      
      // Swing stats slightly
      if (Math.random() > 0.7) {
        const homeShift = Math.random() > 0.5 ? 1 : -1;
        activeMatch.stats.possession.home = Math.max(30, Math.min(70, activeMatch.stats.possession.home + homeShift));
        activeMatch.stats.possession.away = 100 - activeMatch.stats.possession.home;
        renderStats();
      }

      // Commentary
      const passingTemplates = [
        `${ballHolder.name} working the ball around looking for a gap.`,
        `Good interception from ${ballHolder.name} midfield lines.`,
        `${ballHolder.short} building an attack along the wings.`,
        `${opponent.short} losing possession in their defensive third.`
      ];
      const selectedText = passingTemplates[Math.floor(Math.random() * passingTemplates.length)];
      appendTacticalCommentary(selectedText);
    }
    
    // Shot commit (15% chance)
    else if (roll < 0.75) {
      const shooter = Math.random() > 0.5 ? activeMatch.homeTeam : activeMatch.awayTeam;
      const opponent = shooter === activeMatch.homeTeam ? activeMatch.awayTeam : activeMatch.homeTeam;
      
      activeMatch.stats.shots[shooter === activeMatch.homeTeam ? "home" : "away"] += 1;
      renderStats();
      
      const shotRoll = Math.random();
      if (shotRoll < 0.7) {
        appendTacticalCommentary(`Shot by ${shooter.short}! Saved beautifully by the goalkeeper.`, false);
      } else {
        appendTacticalCommentary(`Wide attempt! ${shooter.short} drives a shot just outside the right post.`, false);
      }
    }
    
    // Foul / Yellow Card (10% chance)
    else if (roll < 0.85) {
      const offender = Math.random() > 0.5 ? activeMatch.homeTeam : activeMatch.awayTeam;
      const victim = offender === activeMatch.homeTeam ? activeMatch.awayTeam : activeMatch.homeTeam;
      
      activeMatch.stats.fouls[offender === activeMatch.homeTeam ? "home" : "away"] += 1;
      
      const cardRoll = Math.random();
      if (cardRoll < 0.4) {
        // yellow card
        activeMatch.stats.yellow[offender === activeMatch.homeTeam ? "home" : "away"] += 1;
        const culprit = offender.players[2 + Math.floor(Math.random() * 8)]; // pick a non-gk player
        
        const cardEvent = {
          minute: activeMatch.minute,
          type: "card-yellow",
          title: `Yellow Card (${offender.short})`,
          desc: `${culprit.name} cautioned by the referee for a tactical slide tackle.`
        };
        
        activeMatch.timeline.push(cardEvent);
        renderTimeline();
        appendTacticalCommentary(`Yellow card! ${culprit.name} (${offender.short}) is booked.`, true);
        
        // trigger chat reactions
        simulateSingleChatComment("card");
      } else {
        appendTacticalCommentary(`Foul commited by ${offender.short} on the half-line. Free kick awarded.`);
      }
      renderStats();
    }
    
    // GOAL! (5% chance)
    else if (roll < 0.90) {
      const scorer = Math.random() > 0.55 ? activeMatch.homeTeam : activeMatch.awayTeam;
      const defender = scorer === activeMatch.homeTeam ? activeMatch.awayTeam : activeMatch.homeTeam;
      
      scorer.score += 1;
      updateScoreboardText();
      
      // pick random forward/midfielder to score
      const scorerPlayer = scorer.players[5 + Math.floor(Math.random() * 6)];
      scorerPlayer.rating = Math.min(10.0, scorerPlayer.rating + 0.8);
      renderLineups(); // update player stats rating
      
      const goalEvent = {
        minute: activeMatch.minute,
        type: "goal",
        title: `GOAL! ${scorer.short} ${activeMatch.homeTeam.score} - ${activeMatch.awayTeam.score} ${defender.short}`,
        desc: `${scorerPlayer.name} curls a magnificent strike into the side netting!`
      };
      
      activeMatch.timeline.push(goalEvent);
      renderTimeline();
      
      appendTacticalCommentary(`GOAL!!! ${scorerPlayer.name} scores a cracker for ${scorer.name}!`, true);
      
      // Trigger visually appealing overlay flash
      triggerGoalFlash(scorer);
      
      // Trigger explosion in chat
      simulateSingleChatComment("goal");
      
      // Sync matches switcher list scores
      renderMatchesList();
    }

    // 10% chance - Substitution or quiet period
    else {
      if (Math.random() > 0.6) {
        const team = Math.random() > 0.5 ? activeMatch.homeTeam : activeMatch.awayTeam;
        const subIn = team.players[Math.floor(Math.random() * team.players.length)];
        appendTacticalCommentary(`Substitution warming up for ${team.short}.`);
      }
    }
  }, 5000);
}

function triggerGoalFlash(scoringTeam) {
  const overlay = document.getElementById("player-stream-overlay");
  
  // Flash score indicator background green/red
  const badge = document.querySelector(".team-score-badge");
  badge.style.transition = "background-color 0.2s ease";
  badge.style.backgroundColor = "var(--color-primary)";
  badge.style.color = "#000";
  
  // Add a goal notification element directly into the video player
  const goalBanner = document.createElement("div");
  goalBanner.style.position = "absolute";
  goalBanner.style.top = "50%";
  goalBanner.style.left = "50%";
  goalBanner.style.transform = "translate(-50%, -50%) scale(0)";
  goalBanner.style.padding = "20px 40px";
  goalBanner.style.background = "rgba(0, 255, 135, 0.9)";
  goalBanner.style.color = "#000";
  goalBanner.style.fontSize = "2.5rem";
  goalBanner.style.fontFamily = "var(--font-display)";
  goalBanner.style.fontWeight = "900";
  goalBanner.style.borderRadius = "12px";
  goalBanner.style.boxShadow = "0 0 30px rgba(0, 255, 135, 0.8)";
  goalBanner.style.zIndex = "100";
  goalBanner.style.transition = "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
  goalBanner.innerText = `GOAL FOR ${scoringTeam.short.toUpperCase()}!`;
  
  document.getElementById("match-video-container").appendChild(goalBanner);
  
  // Animate banner scales up
  setTimeout(() => {
    goalBanner.style.transform = "translate(-50%, -50%) scale(1)";
  }, 100);

  // Reset colors and remove banner after 3 seconds
  setTimeout(() => {
    badge.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
    badge.style.color = "var(--color-primary)";
    
    goalBanner.style.transform = "translate(-50%, -50%) scale(0)";
    setTimeout(() => {
      goalBanner.remove();
    }, 400);
  }, 2500);
}
