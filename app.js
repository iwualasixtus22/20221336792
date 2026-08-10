// ============================================================================
// MatchDay Live - Live Scores, All Leagues & Archives
// ============================================================================

function dismissWelcome() {
  const modal = document.getElementById("welcome-modal");
  if (modal) modal.classList.add("hidden");
}

function showWelcome() {
  const modal = document.getElementById("welcome-modal");
  if (modal) modal.classList.remove("hidden");
}

const SEARCH_API = "https://www.thesportsdb.com/api/v1/json/3/searchevents.php?e=";
const LEAGUE_EVENTS_API = "https://www.thesportsdb.com/api/v1/json/3/eventsnextleague.php?id=";
const LEAGUE_LAST_API = "https://www.thesportsdb.com/api/v1/json/3/eventspastleague.php?id=";
const TODAY = new Date().toISOString().split("T")[0];
const LIVE_API = `https://www.thesportsdb.com/api/v1/json/3/eventsday.php?d=${TODAY}&s=Soccer`;

// ====== ALL MAJOR LEAGUES (with TheSportsDB IDs & Scorebat slugs) ======
const allLeagues = [
  // Top 5 European
  { id: "4328", name: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League", country: "England", scorebat: "premier-league" },
  { id: "4335", name: "🇪🇸 La Liga", country: "Spain", scorebat: "la-liga" },
  { id: "4332", name: "🇩🇪 Bundesliga", country: "Germany", scorebat: "bundesliga" },
  { id: "4331", name: "🇮🇹 Serie A", country: "Italy", scorebat: "serie-a" },
  { id: "4334", name: "🇫🇷 Ligue 1", country: "France", scorebat: "ligue-1" },
  // European Cups
  { id: "4480", name: "⭐ UEFA Champions League", country: "Europe", scorebat: "champions-league" },
  { id: "4481", name: "🌍 UEFA Europa League", country: "Europe", scorebat: "europa-league" },
  { id: "4484", name: "🥈 UEFA Conference League", country: "Europe", scorebat: "conference-league" },
  // More Europe
  { id: "4387", name: "🇳🇱 Eredivisie", country: "Netherlands", scorebat: "eredivisie" },
  { id: "4337", name: "🇵🇹 Primeira Liga", country: "Portugal", scorebat: "portuguese-league" },
  { id: "4336", name: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scottish Premiership", country: "Scotland", scorebat: "scottish-premier-league" },
  { id: "4368", name: "🇧🇪 Belgian Pro League", country: "Belgium", scorebat: "belgian-jupiler-league" },
  { id: "4367", name: "🇹🇷 Süper Lig", country: "Turkey", scorebat: "super-lig" },
  { id: "4389", name: "🇷🇺 Russian Premier League", country: "Russia", scorebat: null },
  // Americas
  { id: "4346", name: "🇺🇸 MLS", country: "USA", scorebat: "mls" },
  { id: "4424", name: "🇧🇷 Brasileirao", country: "Brazil", scorebat: "brazil-serie-a" },
  { id: "4406", name: "🇦🇷 Primera División", country: "Argentina", scorebat: "argentina" },
  { id: "4423", name: "🇲🇽 Liga MX", country: "Mexico", scorebat: "mexico" },
  // World
  { id: "4399", name: "🌍 FIFA World Cup", country: "World", scorebat: "world-cup" },
  { id: "4342", name: "🌍 AFC Asian Cup", country: "Asia", scorebat: null },
  { id: "4501", name: "🌍 Africa Cup of Nations", country: "Africa", scorebat: null },
  // More Leagues
  { id: "4415", name: "🇨🇳 Chinese Super League", country: "China", scorebat: null },
  { id: "4356", name: "🇯🇵 J1 League", country: "Japan", scorebat: null },
  { id: "4412", name: "🇦🇺 A-League", country: "Australia", scorebat: null },
  { id: "4347", name: "🇸🇦 Saudi Pro League", country: "Saudi Arabia", scorebat: "saudi-professional-league" },
];

// ====== SCOREBAT SLUG HELPER ======
function getScoreBatSlug(leagueName) {
  if (!leagueName) return null;
  const n = leagueName.toLowerCase();
  if (n.includes('premier league')) return 'premier-league';
  if (n.includes('la liga') || n.includes('spanish')) return 'la-liga';
  if (n.includes('bundesliga')) return 'bundesliga';
  if (n.includes('serie a')) return 'serie-a';
  if (n.includes('ligue 1') || n.includes('french')) return 'ligue-1';
  if (n.includes('champions league') || n.includes('ucl')) return 'champions-league';
  if (n.includes('europa league')) return 'europa-league';
  if (n.includes('conference league')) return 'conference-league';
  if (n.includes('eredivisie')) return 'eredivisie';
  if (n.includes('primeira liga') || n.includes('portuguese')) return 'portuguese-league';
  if (n.includes('scottish')) return 'scottish-premier-league';
  if (n.includes('mls')) return 'mls';
  if (n.includes('brasileirao') || n.includes('brazil')) return 'brazil-serie-a';
  if (n.includes('super lig') || n.includes('turkish')) return 'super-lig';
  if (n.includes('world cup')) return 'world-cup';
  if (n.includes('saudi')) return 'saudi-professional-league';
  return null;
}

// ====== BUILD STREAM EMBED (Scorebat + External Links) ======
function buildStreamEmbed(homeTeam, awayTeam, isLive, scorebatSlug) {
  const matchQuery  = encodeURIComponent(homeTeam + ' vs ' + awayTeam);
  const ytQuery     = encodeURIComponent(homeTeam + ' vs ' + awayTeam + (isLive ? ' live stream' : ' full match highlights'));
  const sbEmbedSrc  = scorebatSlug
    ? `https://www.scorebat.com/${scorebatSlug}-live-stream/embed/`
    : `https://www.scorebat.com/embed/livescore/`;

  const sources = [
    { name: 'Scorebat',      icon: '🎬', url: `https://www.scorebat.com/search/?q=${matchQuery}`,                         color: '#e63946' },
    { name: 'YouTube',       icon: '▶️', url: `https://www.youtube.com/results?search_query=${ytQuery}`,                   color: '#ff0000' },
    { name: 'SportSurge',    icon: '⚽', url: `https://sportsurge.net/#${encodeURIComponent(homeTeam + ' ' + awayTeam)}`, color: '#00ff87' },
    { name: 'Sofascore',     icon: '📊', url: `https://www.sofascore.com/`,                                                color: '#00c4b3' },
    { name: 'LiveSoccerTV',  icon: '📺', url: `https://www.livesoccertv.com/`,                                             color: '#4cc9f0' },
    { name: 'StopStreamTV',  icon: '🔴', url: `https://stopstreamtv.com/`,                                                 color: '#ffcc00' },
  ];

  const btnHtml = sources.map(s => `
    <a href="${s.url}" target="_blank" rel="noopener"
       style="display:inline-flex;align-items:center;gap:5px;padding:7px 13px;
       background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);
       border-radius:7px;color:#ccc;text-decoration:none;font-size:0.76rem;
       font-weight:600;transition:all 0.18s;"
       onmouseover="this.style.background='rgba(255,255,255,0.11)';this.style.borderColor='${s.color}';this.style.color='#fff'"
       onmouseout="this.style.background='rgba(255,255,255,0.05)';this.style.borderColor='rgba(255,255,255,0.1)';this.style.color='#ccc'"
    >${s.icon} ${s.name}</a>`).join('');

  return `
    <div style="width:100%;height:100%;display:flex;flex-direction:column;
                background:linear-gradient(160deg,#0d1b2e 0%,#060d17 100%);overflow:auto;">
      <!-- Match header -->
      <div style="padding:12px 18px;border-bottom:1px solid rgba(255,255,255,0.07);
                  display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
        <div>
          <div style="font-size:1rem;font-weight:800;color:#fff;">
            ${homeTeam} <span style="color:rgba(255,255,255,0.25)">vs</span> ${awayTeam}
          </div>
          <div style="font-size:0.72rem;margin-top:2px;color:${isLive ? '#00ff87' : '#8592a6'};">
            ${isLive ? '🔴 LIVE — stream may appear below' : '🎬 Watch highlights or find a live stream'}
          </div>
        </div>
        <span style="font-size:0.65rem;color:#444;">via Scorebat</span>
      </div>
      <!-- Scorebat embed -->
      <div style="flex:1;min-height:200px;">
        <iframe src="${sbEmbedSrc}"
          style="width:100%;height:100%;border:none;display:block;"
          allow="autoplay;fullscreen;picture-in-picture" allowfullscreen>
        </iframe>
      </div>
      <!-- External stream links -->
      <div style="padding:11px 15px;border-top:1px solid rgba(255,255,255,0.07);flex-shrink:0;
                  background:rgba(0,0,0,0.35);">
        <div style="font-size:0.63rem;color:#555;margin-bottom:7px;font-weight:700;
                    text-transform:uppercase;letter-spacing:0.08em;">🔍 Find this match on</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${btnHtml}</div>
      </div>
    </div>`;
}

// ====== LIVE SCORES ======
async function fetchRealLiveScores() {
  const list = document.getElementById("live-scores-list");
  if (!list) return;
  list.innerHTML = '<div style="padding:15px; color:#aaa; font-size:0.85rem;"><i class="fa-solid fa-spinner fa-spin"></i> Fetching live scores...</div>';
  try {
    const res = await fetch(LIVE_API);
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    if (!data.events || data.events.length === 0) {
      list.innerHTML = '<div style="padding:15px; color:#aaa; font-size:0.85rem;">No matches found for today.</div>';
      return;
    }
    list.innerHTML = "";
    data.events.forEach(ev => {
      const isLive = ev.intHomeScore !== null && ev.intAwayScore !== null;
      const card = document.createElement("div");
      card.classList.add("match-card");
      card.addEventListener("click", () => {
        document.querySelectorAll(".match-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        loadLiveMatch(ev);
      });
      card.innerHTML = `
        <div class="match-card-header">
          <span class="match-league">${ev.strLeague || "Football"}</span>
          <span class="match-status-pill ${isLive ? 'live' : 'upcoming'}">${isLive ? '🔴 LIVE' : 'UPCOMING'}</span>
        </div>
        <div class="match-card-body">
          <div style="flex:1;">
            <div class="match-team-row" style="display:flex; justify-content:space-between;">
              <span>${ev.strHomeTeam}</span><b style="color:#e0e0e0">${isLive ? ev.intHomeScore : '-'}</b>
            </div>
            <div class="match-team-row" style="display:flex; justify-content:space-between;">
              <span>${ev.strAwayTeam}</span><b style="color:#e0e0e0">${isLive ? ev.intAwayScore : '-'}</b>
            </div>
          </div>
        </div>
        <div style="font-size:0.7rem; color:#666; margin-top:5px;">${ev.strTimeLocal || ev.strTime || ''}</div>
      `;
      list.appendChild(card);
    });
    const anyLive = data.events.some(ev => ev.intHomeScore !== null);
    const ticker = document.getElementById("global-live-ticker");
    if (ticker) ticker.style.display = anyLive ? "flex" : "none";
  } catch (err) {
    list.innerHTML = '<div style="padding:15px; color:#ff4444; font-size:0.85rem;">Could not load live scores.</div>';
  }
}

// ====== FETCH MATCHES BY LEAGUE ======
async function fetchLeagueMatches(leagueId, leagueName) {
  const list = document.getElementById("replays-switcher-list");
  const sectionTitle = document.getElementById("archive-section-title");
  if (sectionTitle) sectionTitle.innerText = leagueName + " – All Matches";
  if (!list) return;
  list.innerHTML = `<div style="padding:15px; color:#aaa; font-size:0.85rem;"><i class="fa-solid fa-spinner fa-spin"></i> Loading all ${leagueName} matches...</div>`;
  try {
    // Fetch past AND upcoming events in parallel
    const [pastRes, nextRes] = await Promise.all([
      fetch(LEAGUE_LAST_API + leagueId),
      fetch(LEAGUE_EVENTS_API + leagueId)
    ]);

    const pastData = pastRes.ok ? await pastRes.json() : { events: [] };
    const nextData = nextRes.ok ? await nextRes.json() : { events: [] };

    const pastEvents = pastData.events || [];
    const nextEvents = nextData.events || [];

    // Merge: upcoming first, then past (most recent first)
    const allEvents = [
      ...nextEvents.map(ev => ({ ...ev, _type: "upcoming" })),
      ...pastEvents.map(ev => ({ ...ev, _type: "past" }))
    ];

    if (allEvents.length === 0) {
      list.innerHTML = `<div style="padding:15px; color:#aaa;">No matches found for this league right now.</div>`;
      return;
    }

    const mapped = allEvents.map(ev => ({
      id: "league-" + ev.idEvent,
      league: leagueName,
      homeTeam: ev.strHomeTeam,
      awayTeam: ev.strAwayTeam,
      homeScore: ev.intHomeScore !== null && ev.intHomeScore !== undefined ? ev.intHomeScore : "—",
      awayScore: ev.intAwayScore !== null && ev.intAwayScore !== undefined ? ev.intAwayScore : "—",
      time: ev.dateEvent + (ev.strTimeLocal ? " " + ev.strTimeLocal : ""),
      yt: null,
      isUpcoming: ev._type === "upcoming",
      isToday: ev.dateEvent === TODAY,
      isLive: ev.intHomeScore !== null && ev.intAwayScore !== null,
      scorebatSlug: getScoreBatSlug(leagueName)
    }));

    renderReplaysList(mapped);
  } catch (err) {
    list.innerHTML = '<div style="padding:15px; color:#ff4444;">Error loading league matches.</div>';
  }
}

function loadLiveMatch(ev) {
  const isLive = ev.intHomeScore !== null && ev.intAwayScore !== null;
  const el = (id) => document.getElementById(id);
  if (el("player-home-team")) el("player-home-team").innerText = ev.strHomeTeam.substring(0, 3).toUpperCase();
  if (el("player-away-team")) el("player-away-team").innerText = ev.strAwayTeam.substring(0, 3).toUpperCase();
  if (el("player-live-score")) el("player-live-score").innerText = isLive ? `${ev.intHomeScore} - ${ev.intAwayScore}` : "vs";

  const videoContainer = document.getElementById("youtube-embed-container");
  if (videoContainer) {
    videoContainer.innerHTML = buildStreamEmbed(
      ev.strHomeTeam, ev.strAwayTeam, isLive, getScoreBatSlug(ev.strLeague)
    );
  }
  const statsMsg = el("api-stats-msg");
  if (statsMsg) {
    statsMsg.innerHTML = `
      <h3>${ev.strHomeTeam} vs ${ev.strAwayTeam}</h3>
      <p style="color:#aaa;">🏟️ League: ${ev.strLeague || 'Unknown'}</p>
      <p style="color:#aaa;">📅 Date: ${ev.dateEvent || TODAY}</p>
      <p style="color:#aaa;">⏱️ Status: ${isLive ? '🔴 LIVE — Score: ' + ev.intHomeScore + ' - ' + ev.intAwayScore : 'Upcoming at ' + (ev.strTimeLocal || ev.strTime || '')}</p>
    `;
  }
  generateSimulatedLineups(ev.strHomeTeam, ev.strAwayTeam);
  initStadiumCanvas(ev.strHomeTeam, ev.strAwayTeam);
}

// ====== ARCHIVES DATABASE (Classic Matches) ======
const replaysDatabase = [
  { id:"wc22f", league:"🏆 World Cup 2022 Final", homeTeam:"Argentina", awayTeam:"France", homeScore:"3 (4)", awayScore:"3 (2)", time:"18 Dec 2022", yt:"t_qcSM9P4oQ" },
  { id:"wc18f", league:"🏆 World Cup 2018 Final", homeTeam:"France", awayTeam:"Croatia", homeScore:"4", awayScore:"2", time:"15 Jul 2018", yt:"eXUUbxFbUoA" },
  { id:"wc14f", league:"🏆 World Cup 2014 Final", homeTeam:"Germany", awayTeam:"Argentina", homeScore:"1", awayScore:"0", time:"13 Jul 2014", yt:"y0SIsE4yDVY" },
  { id:"wc14s", league:"🏆 World Cup 2014 Semi", homeTeam:"Brazil", awayTeam:"Germany", homeScore:"1", awayScore:"7", time:"08 Jul 2014", yt:"jW5jobEpkk4" },
  { id:"wc10f", league:"🏆 World Cup 2010 Final", homeTeam:"Spain", awayTeam:"Netherlands", homeScore:"1", awayScore:"0", time:"11 Jul 2010", yt:"0LIlRuK-H_o" },
  { id:"wc06f", league:"🏆 World Cup 2006 Final", homeTeam:"Italy", awayTeam:"France", homeScore:"1(5)", awayScore:"1(3)", time:"09 Jul 2006", yt:"kLkddqpHqnk" },
  { id:"wc98f", league:"🏆 World Cup 1998 Final", homeTeam:"France", awayTeam:"Brazil", homeScore:"3", awayScore:"0", time:"12 Jul 1998", yt:"Xrs0u0VpqEc" },
  // Champions League
  { id:"ucl24f", league:"⭐ Champions League 2024 Final", homeTeam:"Real Madrid", awayTeam:"Dortmund", homeScore:"2", awayScore:"0", time:"01 Jun 2024", yt:"g_2IcMpXsz0" },
  { id:"ucl22f", league:"⭐ Champions League 2022 Final", homeTeam:"Real Madrid", awayTeam:"Liverpool", homeScore:"1", awayScore:"0", time:"28 May 2022", yt:"eFagJNR4QDg" },
  { id:"ucl19f", league:"⭐ Champions League 2019 Final", homeTeam:"Liverpool", awayTeam:"Tottenham", homeScore:"2", awayScore:"0", time:"01 Jun 2019", yt:"GEsL0nsBZ-I" },
  { id:"ucl19b", league:"⭐ Champions League 2019 QF", homeTeam:"Barcelona", awayTeam:"Liverpool", homeScore:"0", awayScore:"4", time:"07 May 2019", yt:"eMb43N_WFGI" },
  { id:"ucl05f", league:"⭐ Champions League 2005 Final", homeTeam:"AC Milan", awayTeam:"Liverpool", homeScore:"3(2)", awayScore:"3(3)", time:"25 May 2005", yt:"iV4wN_x-z-U" },
  // Premier League
  { id:"pl99", league:"🏴󠁧󠁢󠁥󠁮󠁧󠁿 Champions League 1999 Final", homeTeam:"Man Utd", awayTeam:"Bayern Munich", homeScore:"2", awayScore:"1", time:"26 May 1999", yt:"dS_eTnwxv_A" },
  { id:"pl12", league:"🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League 2012", homeTeam:"Man City", awayTeam:"QPR", homeScore:"3", awayScore:"2", time:"13 May 2012", yt:"aLMtFSH4Gk4" },
  { id:"pl19", league:"🏴󠁧󠁢󠁥󠁮󠁧󠁿 Liverpool Title Run-In 2019", homeTeam:"Liverpool", awayTeam:"Barcelona", homeScore:"4", awayScore:"0", time:"07 May 2019", yt:"eMb43N_WFGI" },
  // La Liga
  { id:"ll1734", league:"🇪🇸 El Clásico 2011", homeTeam:"Real Madrid", awayTeam:"Barcelona", homeScore:"2", awayScore:"6", time:"10 May 2011", yt:"h-Q3I0FP7tM" },
  { id:"ll_messi", league:"🇪🇸 La Liga Classic", homeTeam:"Barcelona", awayTeam:"Deportivo La Coruña", homeScore:"4", awayScore:"0", time:"Classic", yt:"UvMvJiMJ3c0" },
  // Serie A
  { id:"sa_inter", league:"🇮🇹 Serie A Classic", homeTeam:"Inter Milan", awayTeam:"AC Milan", homeScore:"3", awayScore:"0", time:"Classic Derby", yt:"k0xT_2Dn3v4" },
  // Bundesliga
  { id:"bl_fcb", league:"🇩🇪 Bundesliga Classic", homeTeam:"Bayern Munich", awayTeam:"Borussia Dortmund", homeScore:"5", awayScore:"2", time:"Classic", yt:"A6wSBxCWJ8E" },
  // Africa / AFCON
  { id:"afcon21", league:"🌍 AFCON 2021 Final", homeTeam:"Senegal", awayTeam:"Egypt", homeScore:"0(4)", awayScore:"0(2)", time:"06 Feb 2022", yt:"cGadgl7KXSE" },
  { id:"afcon19", league:"🌍 AFCON 2019 Final", homeTeam:"Algeria", awayTeam:"Senegal", homeScore:"1", awayScore:"0", time:"19 Jul 2019", yt:"nQgNyeJ9TUM" },
  // Euro
  { id:"euro20f", league:"🇪🇺 EURO 2020 Final", homeTeam:"Italy", awayTeam:"England", homeScore:"1(3)", awayScore:"1(2)", time:"11 Jul 2021", yt:"yZ2EmGw8PoM" },
  { id:"euro16f", league:"🇪🇺 EURO 2016 Final", homeTeam:"Portugal", awayTeam:"France", homeScore:"1", awayScore:"0", time:"10 Jul 2016", yt:"P1ILbJJqLx8" },
];

// ====== FETCH TODAY'S LIVE MATCHES FOR A SPECIFIC LEAGUE ======
async function fetchTodayLeagueMatches(leagueId, leagueName, scorebatSlug) {
  const list = document.getElementById("replays-switcher-list");
  const sectionTitle = document.getElementById("archive-section-title");
  if (sectionTitle) sectionTitle.innerText = leagueName + " – Live Today";
  if (!list) return;
  list.innerHTML = `<div style="padding:15px;color:#aaa;font-size:0.85rem;"><i class="fa-solid fa-spinner fa-spin"></i> Checking today's matches...</div>`;
  document.getElementById("archives-panel").style.display = "block";
  document.getElementById("league-panel").style.display = "none";
  try {
    const res = await fetch(LIVE_API);
    if (!res.ok) throw new Error();
    const data = await res.json();
    const events = (data.events || []).filter(ev =>
      String(ev.idLeague) === String(leagueId) ||
      (ev.strLeague || "").toLowerCase().includes(leagueName.replace(/[^a-z]/gi, ' ').trim().toLowerCase().split(' ').filter(w => w.length > 3)[0] || leagueName)
    );
    if (events.length === 0) {
      const sbLink = scorebatSlug
        ? `<a href="https://www.scorebat.com/${scorebatSlug}-live-stream/" target="_blank" style="color:var(--color-primary);text-decoration:none;">Watch ${leagueName} on Scorebat →</a>`
        : `<a href="https://www.scorebat.com/" target="_blank" style="color:var(--color-primary);text-decoration:none;">Browse streams on Scorebat →</a>`;
      list.innerHTML = `<div style="padding:16px;color:#aaa;font-size:0.85rem;line-height:1.7;">
        No matches today in ${leagueName}.<br><br>${sbLink}</div>`;
      return;
    }
    const mapped = events.map(ev => ({
      id: "today-" + ev.idEvent,
      league: leagueName,
      homeTeam: ev.strHomeTeam,
      awayTeam: ev.strAwayTeam,
      homeScore: ev.intHomeScore !== null && ev.intHomeScore !== undefined ? ev.intHomeScore : "—",
      awayScore: ev.intAwayScore !== null && ev.intAwayScore !== undefined ? ev.intAwayScore : "—",
      time: ev.strTimeLocal || ev.strTime || "Today",
      yt: null,
      isToday: true,
      isLive: ev.intHomeScore !== null,
      scorebatSlug
    }));
    renderReplaysList(mapped);
  } catch {
    list.innerHTML = `<div style="padding:15px;color:#ff4444;font-size:0.85rem;">Could not load today's matches.</div>`;
  }
}

// ====== RENDER LEAGUES LIST ======
function renderLeaguesList() {
  const leagueList = document.getElementById("league-list");
  if (!leagueList) return;
  leagueList.innerHTML = "";
  allLeagues.forEach(lg => {
    const item = document.createElement("div");
    item.classList.add("match-card");
    item.style.cssText = "cursor:pointer; display:flex; align-items:center; gap:8px; padding:10px 12px;";
    item.innerHTML = `
      <span style="flex:1; font-size:0.85rem;">${lg.name}</span>
      <button class="league-today-btn" style="
        background:rgba(255,50,50,0.1);border:1px solid rgba(255,80,80,0.25);
        color:#ff6b6b;font-size:0.65rem;padding:3px 7px;border-radius:4px;
        cursor:pointer;font-weight:700;white-space:nowrap;flex-shrink:0;
      " title="Today's live matches in this league">🔴 Today</button>
      <i class="fa-solid fa-chevron-right" style="color:#555; font-size:0.7rem;"></i>`;

    // "Today" button — fetch only today's matches for this league
    item.querySelector(".league-today-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll("#league-list .match-card").forEach(c => c.classList.remove("active"));
      item.classList.add("active");
      fetchTodayLeagueMatches(lg.id, lg.name, lg.scorebat);
    });

    // Main row click — fetch all recent/upcoming matches
    item.addEventListener("click", () => {
      document.querySelectorAll("#league-list .match-card").forEach(c => c.classList.remove("active"));
      item.classList.add("active");
      fetchLeagueMatches(lg.id, lg.name);
      document.getElementById("archives-panel").style.display = "block";
      document.getElementById("league-panel").style.display = "none";
    });
    leagueList.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  renderReplaysList(replaysDatabase);
  renderLeaguesList();
  fetchRealLiveScores();
  setInterval(fetchRealLiveScores, 60000);

  // Auto-select and load the first classic match immediately on page load
  if (replaysDatabase && replaysDatabase.length > 0) {
    loadReplay(replaysDatabase[0]);
    setTimeout(() => {
      const firstCard = document.querySelector("#replays-switcher-list .match-card");
      if (firstCard) firstCard.classList.add("active");
    }, 100);
  }

  document.getElementById("search-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchMatches();
  });

  // Toggle between archives and leagues panel
  document.getElementById("btn-show-leagues").addEventListener("click", () => {
    document.getElementById("archives-panel").style.display = "none";
    document.getElementById("league-panel").style.display = "block";
    document.getElementById("archive-section-title").innerText = "Browse Leagues";
  });

  document.getElementById("btn-show-archives").addEventListener("click", () => {
    document.getElementById("archives-panel").style.display = "block";
    document.getElementById("league-panel").style.display = "none";
    document.getElementById("archive-section-title").innerText = "Match Archives";
    renderReplaysList(replaysDatabase);
  });
});

async function searchMatches() {
  const query = document.getElementById("search-input").value.trim();
  const list = document.getElementById("replays-switcher-list");
  if (!query) { renderReplaysList(replaysDatabase); return; }
  list.innerHTML = '<div style="padding:20px; color:#aaa;"><i class="fa-solid fa-spinner fa-spin"></i> Searching...</div>';
  try {
    const res = await fetch(SEARCH_API + encodeURIComponent(query));
    const data = await res.json();
    if (!data.event) {
      list.innerHTML = `<div style="padding:20px; color:#aaa; text-align:center;">
        No results for "<b>${query}</b>".<br><small>Try: "Arsenal vs Chelsea"</small><br><br>
        <button onclick="renderReplaysList(replaysDatabase)" style="background:var(--color-primary);border:none;color:#000;padding:6px 12px;border-radius:6px;cursor:pointer;">Show All Archives</button>
      </div>`;
      return;
    }
    const results = data.event.filter(ev => ev.strSport === "Soccer").map(ev => ({
      id: "s-" + ev.idEvent, league: ev.strLeague || "Unknown",
      homeTeam: ev.strHomeTeam, awayTeam: ev.strAwayTeam,
      homeScore: ev.intHomeScore !== null ? ev.intHomeScore : "?",
      awayScore: ev.intAwayScore !== null ? ev.intAwayScore : "?",
      time: ev.dateEvent || "", yt: null
    }));
    document.getElementById("archives-panel").style.display = "block";
    document.getElementById("league-panel").style.display = "none";
    renderReplaysList(results);
  } catch (err) {
    list.innerHTML = '<div style="padding:20px; color:#ff4444;">Error. Try again.</div>';
  }
}

function renderReplaysList(matches) {
  const replaysList = document.getElementById("replays-switcher-list");
  if (!replaysList) return;
  replaysList.innerHTML = "";
  matches.forEach(m => {
    const card = document.createElement("div");
    card.classList.add("match-card");
    card.addEventListener("click", () => {
      document.querySelectorAll(".match-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      loadReplay(m);
    });
    const badge = m.isLive
      ? `<span style="background:rgba(255,50,50,0.15);color:#ff6b6b;font-size:10px;padding:2px 6px;border-radius:4px;font-weight:700;">🔴 LIVE</span>`
      : m.isToday
      ? `<span style="background:rgba(0,255,135,0.1);color:#00ff87;font-size:10px;padding:2px 6px;border-radius:4px;font-weight:700;">TODAY</span>`
      : `<span style="background:rgba(255,255,255,0.06);color:#aaa;font-size:10px;padding:2px 6px;border-radius:4px;">ARCHIVE</span>`;
    card.innerHTML = `
      <div class="match-card-header">
        <span class="match-league">${m.league}</span>
        ${badge}
      </div>
      <div class="match-card-body">
        <div style="flex:1;margin-top:5px;">
          <div class="match-team-row" style="display:flex;justify-content:space-between;">
            <span>${m.homeTeam}</span><b style="color:#e0e0e0">${m.homeScore}</b>
          </div>
          <div class="match-team-row" style="display:flex;justify-content:space-between;">
            <span>${m.awayTeam}</span><b style="color:#e0e0e0">${m.awayScore}</b>
          </div>
        </div>
      </div>
      <div style="font-size:0.7rem;color:#666;margin-top:5px;">${m.time}</div>
    `;
    replaysList.appendChild(card);
  });
}

function loadReplay(match) {
  const el = (id) => document.getElementById(id);
  if (el("player-home-team")) el("player-home-team").innerText = match.homeTeam.substring(0, 3).toUpperCase();
  if (el("player-away-team")) el("player-away-team").innerText = match.awayTeam.substring(0, 3).toUpperCase();
  if (el("player-live-score")) el("player-live-score").innerText = `${match.homeScore} - ${match.awayScore}`;

  const videoContainer = document.getElementById("youtube-embed-container");
  if (videoContainer) {
    const slug = match.scorebatSlug || getScoreBatSlug(match.league);
    videoContainer.innerHTML = buildStreamEmbed(
      match.homeTeam, match.awayTeam, match.isLive || false, slug
    );
  }
  const statsMsg = el("api-stats-msg");
  if (statsMsg) {
    statsMsg.innerHTML = `
      <h3>${match.homeTeam} vs ${match.awayTeam}</h3>
      <p style="color:#aaa;">🏟️ ${match.league}</p>
      <p style="color:#aaa;">📅 ${match.time}</p>
      <p style="color:#aaa;">⚽ Result: ${match.homeTeam} ${match.homeScore} – ${match.awayScore} ${match.awayTeam}</p>
    `;
  }
  generateSimulatedLineups(match.homeTeam, match.awayTeam);
  initStadiumCanvas(match.homeTeam, match.awayTeam);
}

// ====== REAL TEAMS ROSTER DATABASE ======
const teamRosters = {
  "Argentina": [

    { num: 23, name: "E. Martínez", pos: "GK", rating: "8.5" },
    { num: 26, name: "N. Molina", pos: "DF", rating: "7.4" },
    { num: 13, name: "C. Romero", pos: "DF", rating: "7.8" },
    { num: 19, name: "N. Otamendi", pos: "DF", rating: "7.5" },
    { num: 3, name: "N. Tagliafico", pos: "DF", rating: "7.2" },
    { num: 7, name: "R. De Paul", pos: "MD", rating: "8.0" },
    { num: 24, name: "E. Fernández", pos: "MD", rating: "7.9" },
    { num: 20, name: "A. Mac Allister", pos: "MD", rating: "7.7" },
    { num: 10, name: "L. Messi", pos: "FW", rating: "9.5" },
    { num: 9, name: "J. Álvarez", pos: "FW", rating: "8.2" },
    { num: 11, name: "A. Di María", pos: "FW", rating: "8.4" }
  ],
  "France": [
    { num: 1, name: "H. Lloris", pos: "GK", rating: "7.6" },
    { num: 5, name: "J. Koundé", pos: "DF", rating: "7.3" },
    { num: 4, name: "R. Varane", pos: "DF", rating: "7.7" },
    { num: 18, name: "D. Upamecano", pos: "DF", rating: "7.4" },
    { num: 22, name: "T. Hernandez", pos: "DF", rating: "7.8" },
    { num: 8, name: "A. Tchouaméni", pos: "MD", rating: "7.6" },
    { num: 14, name: "A. Rabiot", pos: "MD", rating: "7.5" },
    { num: 7, name: "A. Griezmann", pos: "MD", rating: "8.3" },
    { num: 11, name: "O. Dembélé", pos: "FW", rating: "7.5" },
    { num: 9, name: "O. Giroud", pos: "FW", rating: "7.9" },
    { num: 10, name: "K. Mbappé", pos: "FW", rating: "9.2" }
  ],
  "Real Madrid": [
    { num: 1, name: "T. Courtois", pos: "GK", rating: "8.8" },
    { num: 2, name: "D. Carvajal", pos: "DF", rating: "7.9" },
    { num: 3, name: "E. Militão", pos: "DF", rating: "7.7" },
    { num: 22, name: "A. Rüdiger", pos: "DF", rating: "8.0" },
    { num: 23, name: "F. Mendy", pos: "DF", rating: "7.3" },
    { num: 15, name: "F. Valverde", pos: "MD", rating: "8.2" },
    { num: 6, name: "E. Camavinga", pos: "MD", rating: "7.8" },
    { num: 5, name: "J. Bellingham", pos: "MD", rating: "9.0" },
    { num: 11, name: "Rodrygo", pos: "FW", rating: "8.1" },
    { num: 9, name: "K. Mbappé", pos: "FW", rating: "8.9" },
    { num: 7, name: "Vinícius Jr.", pos: "FW", rating: "9.1" }
  ],
  "Barcelona": [
    { num: 1, name: "M. ter Stegen", pos: "GK", rating: "8.3" },
    { num: 23, name: "J. Koundé", pos: "DF", rating: "7.8" },
    { num: 4, name: "R. Araújo", pos: "DF", rating: "8.0" },
    { num: 2, name: "P. Cubarsí", pos: "DF", rating: "7.9" },
    { num: 3, name: "A. Balde", pos: "DF", rating: "7.5" },
    { num: 8, name: "Pedri", pos: "MD", rating: "8.6" },
    { num: 6, name: "Gavi", pos: "MD", rating: "8.1" },
    { num: 21, name: "F. de Jong", pos: "MD", rating: "8.0" },
    { num: 19, name: "L. Yamal", pos: "FW", rating: "9.0" },
    { num: 9, name: "R. Lewandowski", pos: "FW", rating: "8.7" },
    { num: 11, name: "Raphinha", pos: "FW", rating: "8.4" }
  ],
  "Liverpool": [
    { num: 1, name: "Alisson", pos: "GK", rating: "8.6" },
    { num: 66, name: "T. Alexander-Arnold", pos: "DF", rating: "8.2" },
    { num: 4, name: "V. van Dijk", pos: "DF", rating: "8.9" },
    { num: 5, name: "I. Konaté", pos: "DF", rating: "7.8" },
    { num: 26, name: "A. Robertson", pos: "DF", rating: "7.7" },
    { num: 10, name: "A. Mac Allister", pos: "MD", rating: "8.1" },
    { num: 38, name: "R. Gravenberch", pos: "MD", rating: "7.9" },
    { num: 8, name: "D. Szoboszlai", pos: "MD", rating: "7.8" },
    { num: 11, name: "M. Salah", pos: "FW", rating: "9.1" },
    { num: 9, name: "D. Núñez", pos: "FW", rating: "7.6" },
    { num: 7, name: "L. Díaz", pos: "FW", rating: "8.0" }
  ],
  "Man City": [
    { num: 31, name: "Ederson", pos: "GK", rating: "8.2" },
    { num: 2, name: "K. Walker", pos: "DF", rating: "7.8" },
    { num: 3, name: "R. Dias", pos: "DF", rating: "8.4" },
    { num: 25, name: "M. Akanji", pos: "DF", rating: "7.7" },
    { num: 24, name: "J. Gvardiol", pos: "DF", rating: "8.0" },
    { num: 16, name: "Rodri", pos: "MD", rating: "9.3" },
    { num: 17, name: "K. De Bruyne", pos: "MD", rating: "9.0" },
    { num: 20, name: "B. Silva", pos: "MD", rating: "8.5" },
    { num: 47, name: "P. Foden", pos: "FW", rating: "8.8" },
    { num: 9, name: "E. Haaland", pos: "FW", rating: "9.4" },
    { num: 10, name: "J. Grealish", pos: "FW", rating: "7.8" }
  ],
  "Man Utd": [
    { num: 24, name: "A. Onana", pos: "GK", rating: "7.5" },
    { num: 20, name: "D. Dalot", pos: "DF", rating: "7.4" },
    { num: 6, name: "L. Martínez", pos: "DF", rating: "7.8" },
    { num: 4, name: "M. de Ligt", pos: "DF", rating: "7.6" },
    { num: 3, name: "N. Mazraoui", pos: "DF", rating: "7.3" },
    { num: 18, name: "Casemiro", pos: "MD", rating: "7.5" },
    { num: 37, name: "K. Mainoo", pos: "MD", rating: "8.1" },
    { num: 8, name: "B. Fernandes", pos: "MD", rating: "8.5" },
    { num: 17, name: "A. Garnacho", pos: "FW", rating: "7.9" },
    { num: 11, name: "J. Zirkzee", pos: "FW", rating: "7.4" },
    { num: 10, name: "M. Rashford", pos: "FW", rating: "7.7" }
  ],
  "Brazil": [
    { num: 1, name: "Alisson", pos: "GK", rating: "8.4" },
    { num: 2, name: "Danilo", pos: "DF", rating: "7.2" },
    { num: 3, name: "Marquinhos", pos: "DF", rating: "7.9" },
    { num: 14, name: "G. Magalhães", pos: "DF", rating: "7.8" },
    { num: 6, name: "W. Wendell", pos: "DF", rating: "7.1" },
    { num: 5, name: "B. Guimarães", pos: "MD", rating: "8.0" },
    { num: 15, name: "J. Gomes", pos: "MD", rating: "7.4" },
    { num: 8, name: "L. Paquetá", pos: "MD", rating: "7.7" },
    { num: 11, name: "Raphinha", pos: "FW", rating: "8.1" },
    { num: 10, name: "Rodrygo", pos: "FW", rating: "8.2" },
    { num: 7, name: "Vinícius Jr.", pos: "FW", rating: "9.0" }
  ],
  "Germany": [
    { num: 1, name: "M. ter Stegen", pos: "GK", rating: "8.1" },
    { num: 6, name: "J. Kimmich", pos: "DF", rating: "8.3" },
    { num: 2, name: "A. Rüdiger", pos: "DF", rating: "8.0" },
    { num: 4, name: "J. Tah", pos: "DF", rating: "7.6" },
    { num: 18, name: "M. Mittelstädt", pos: "DF", rating: "7.4" },
    { num: 8, name: "T. Kroos", pos: "MD", rating: "8.8" },
    { num: 23, name: "R. Andrich", pos: "MD", rating: "7.5" },
    { num: 10, name: "J. Musiala", pos: "MD", rating: "8.9" },
    { num: 17, name: "F. Wirtz", pos: "FW", rating: "8.8" },
    { num: 19, name: "K. Havertz", pos: "FW", rating: "8.0" },
    { num: 9, name: "N. Füllkrug", pos: "FW", rating: "7.8" }
  ],
  "England": [
    { num: 1, name: "J. Pickford", pos: "GK", rating: "7.7" },
    { num: 2, name: "K. Walker", pos: "DF", rating: "7.8" },
    { num: 5, name: "J. Stones", pos: "DF", rating: "8.0" },
    { num: 6, name: "M. Guéhi", pos: "DF", rating: "7.7" },
    { num: 12, name: "K. Trippier", pos: "DF", rating: "7.3" },
    { num: 4, name: "D. Rice", pos: "MD", rating: "8.2" },
    { num: 26, name: "K. Mainoo", pos: "MD", rating: "8.0" },
    { num: 10, name: "J. Bellingham", pos: "MD", rating: "8.8" },
    { num: 7, name: "B. Saka", pos: "FW", rating: "8.5" },
    { num: 9, name: "H. Kane", pos: "FW", rating: "8.7" },
    { num: 11, name: "P. Foden", pos: "FW", rating: "8.2" }
  ],
  "Chelsea": [
    { num: 1, name: "R. Sánchez", pos: "GK", rating: "7.4" },
    { num: 2, name: "R. James", pos: "DF", rating: "8.0" },
    { num: 6, name: "T. Silva", pos: "DF", rating: "8.2" },
    { num: 5, name: "B. Badiashile", pos: "DF", rating: "7.3" },
    { num: 15, name: "B. Chilwell", pos: "DF", rating: "7.2" },
    { num: 8, name: "E. Caicedo", pos: "MD", rating: "8.1" },
    { num: 4, name: "C. Gallagher", pos: "MD", rating: "7.8" },
    { num: 14, name: "C. Nkunku", pos: "MD", rating: "8.0" },
    { num: 20, name: "C. Palmer", pos: "FW", rating: "8.8" },
    { num: 9, name: "N. Jackson", pos: "FW", rating: "7.7" },
    { num: 11, name: "M. Mudryk", pos: "FW", rating: "7.4" }
  ],
  "Arsenal": [
    { num: 1, name: "D. Raya", pos: "GK", rating: "8.0" },
    { num: 2, name: "B. White", pos: "DF", rating: "7.9" },
    { num: 12, name: "W. Saliba", pos: "DF", rating: "8.5" },
    { num: 6, name: "G. Magalhães", pos: "DF", rating: "8.2" },
    { num: 35, name: "O. Zinchenko", pos: "DF", rating: "7.6" },
    { num: 29, name: "K. Havertz", pos: "MD", rating: "8.0" },
    { num: 8, name: "M. Ødegaard", pos: "MD", rating: "9.0" },
    { num: 41, name: "D. Rice", pos: "MD", rating: "8.3" },
    { num: 7, name: "B. Saka", pos: "FW", rating: "8.8" },
    { num: 11, name: "G. Martinelli", pos: "FW", rating: "8.1" },
    { num: 9, name: "E. Nketiah", pos: "FW", rating: "7.6" }
  ],
  "Tottenham": [
    { num: 1, name: "G. Vicario", pos: "GK", rating: "7.8" },
    { num: 2, name: "P. Porro", pos: "DF", rating: "7.7" },
    { num: 15, name: "M. Dier", pos: "DF", rating: "7.3" },
    { num: 5, name: "C. Lenglet", pos: "DF", rating: "7.0" },
    { num: 33, name: "D. Udogie", pos: "DF", rating: "7.5" },
    { num: 4, name: "Y. Bissouma", pos: "MD", rating: "7.6" },
    { num: 29, name: "P. Sarr", pos: "MD", rating: "7.9" },
    { num: 10, name: "J. Maddison", pos: "MD", rating: "8.2" },
    { num: 21, name: "D. Kulusevski", pos: "FW", rating: "8.0" },
    { num: 17, name: "H. Son", pos: "FW", rating: "8.6" },
    { num: 7, name: "B. Johnson", pos: "FW", rating: "7.5" }
  ],
  "Aston Villa": [
    { num: 1, name: "E. Martínez", pos: "GK", rating: "8.4" },
    { num: 5, name: "E. Konsa", pos: "DF", rating: "7.9" },
    { num: 4, name: "P. Torres", pos: "DF", rating: "8.0" },
    { num: 3, name: "L. Digne", pos: "DF", rating: "7.4" },
    { num: 12, name: "M. Cash", pos: "DF", rating: "7.6" },
    { num: 6, name: "D. Tielemans", pos: "MD", rating: "7.8" },
    { num: 8, name: "J. Kamara", pos: "MD", rating: "7.5" },
    { num: 7, name: "M. Buendía", pos: "MD", rating: "8.1" },
    { num: 11, name: "L. Bailey", pos: "FW", rating: "7.9" },
    { num: 9, name: "O. Watkins", pos: "FW", rating: "8.7" },
    { num: 10, name: "J. McGinn", pos: "FW", rating: "8.0" }
  ],
  "Newcastle": [
    { num: 1, name: "N. Pope", pos: "GK", rating: "8.1" },
    { num: 2, name: "K. Trippier", pos: "DF", rating: "8.0" },
    { num: 5, name: "F. Schär", pos: "DF", rating: "7.8" },
    { num: 6, name: "S. Botman", pos: "DF", rating: "7.7" },
    { num: 3, name: "D. Burn", pos: "DF", rating: "7.4" },
    { num: 4, name: "B. Guimarães", pos: "MD", rating: "8.4" },
    { num: 8, name: "J. Willock", pos: "MD", rating: "7.5" },
    { num: 7, name: "H. Barnes", pos: "MD", rating: "7.8" },
    { num: 11, name: "A. Almiron", pos: "FW", rating: "7.9" },
    { num: 9, name: "C. Wilson", pos: "FW", rating: "7.7" },
    { num: 10, name: "A. Isak", pos: "FW", rating: "8.8" }
  ],
  "AC Milan": [
    { num: 16, name: "M. Maignan", pos: "GK", rating: "8.5" },
    { num: 2, name: "D. Calabria", pos: "DF", rating: "7.4" },
    { num: 24, name: "S. Tomori", pos: "DF", rating: "8.0" },
    { num: 23, name: "P. Kalulu", pos: "DF", rating: "7.6" },
    { num: 19, name: "T. Hernandez", pos: "DF", rating: "8.2" },
    { num: 4, name: "I. Bennacer", pos: "MD", rating: "7.8" },
    { num: 8, name: "R. Loftus-Cheek", pos: "MD", rating: "7.9" },
    { num: 10, name: "B. Díaz", pos: "MD", rating: "8.3" },
    { num: 17, name: "R. Leão", pos: "FW", rating: "8.7" },
    { num: 9, name: "O. Giroud", pos: "FW", rating: "7.8" },
    { num: 11, name: "S. Pulisic", pos: "FW", rating: "8.1" }
  ],
  "Inter Milan": [
    { num: 1, name: "Y. Sommer", pos: "GK", rating: "8.0" },
    { num: 2, name: "M. Darmian", pos: "DF", rating: "7.5" },
    { num: 15, name: "F. Acerbi", pos: "DF", rating: "7.9" },
    { num: 6, name: "S. de Vrij", pos: "DF", rating: "7.8" },
    { num: 36, name: "D. Bastoni", pos: "DF", rating: "8.3" },
    { num: 23, name: "N. Barella", pos: "MD", rating: "8.7" },
    { num: 77, name: "M. Brozović", pos: "MD", rating: "8.0" },
    { num: 22, name: "H. Çalhanoğlu", pos: "MD", rating: "8.4" },
    { num: 8, name: "F. Arnautović", pos: "FW", rating: "7.5" },
    { num: 9, name: "M. Thuram", pos: "FW", rating: "8.2" },
    { num: 10, name: "L. Martínez", pos: "FW", rating: "8.9" }
  ],
  "Juventus": [
    { num: 36, name: "W. Szczesny", pos: "GK", rating: "7.9" },
    { num: 2, name: "D. Danilo", pos: "DF", rating: "7.5" },
    { num: 3, name: "G. Bremer", pos: "DF", rating: "8.2" },
    { num: 4, name: "F. Gatti", pos: "DF", rating: "7.6" },
    { num: 12, name: "A. Cambiaso", pos: "DF", rating: "7.8" },
    { num: 27, name: "M. Locatelli", pos: "MD", rating: "7.7" },
    { num: 5, name: "A. Rabiot", pos: "MD", rating: "7.9" },
    { num: 10, name: "P. Dybala", pos: "MD", rating: "8.5" },
    { num: 11, name: "F. Chiesa", pos: "FW", rating: "8.1" },
    { num: 9, name: "D. Vlahović", pos: "FW", rating: "8.3" },
    { num: 7, name: "F. Kostic", pos: "FW", rating: "7.6" }
  ],
  "Atletico Madrid": [
    { num: 13, name: "J. Oblak", pos: "GK", rating: "8.7" },
    { num: 4, name: "R. Savić", pos: "DF", rating: "7.9" },
    { num: 2, name: "J. Giménez", pos: "DF", rating: "8.1" },
    { num: 23, name: "M. Hermoso", pos: "DF", rating: "7.7" },
    { num: 12, name: "S. Molina", pos: "DF", rating: "7.8" },
    { num: 5, name: "T. Partey", pos: "MD", rating: "7.8" },
    { num: 14, name: "R. de Paul", pos: "MD", rating: "7.9" },
    { num: 8, name: "S. Witsel", pos: "MD", rating: "7.5" },
    { num: 7, name: "A. Griezmann", pos: "FW", rating: "8.6" },
    { num: 19, name: "Á. Morata", pos: "FW", rating: "7.7" },
    { num: 11, name: "S. Carrasco", pos: "FW", rating: "7.6" }
  ],
  "Bayern Munich": [
    { num: 25, name: "M. Neuer", pos: "GK", rating: "8.4" },
    { num: 5, name: "B. Pavard", pos: "DF", rating: "7.7" },
    { num: 4, name: "M. de Ligt", pos: "DF", rating: "7.8" },
    { num: 19, name: "A. Davies", pos: "DF", rating: "8.2" },
    { num: 2, name: "N. Mazraoui", pos: "DF", rating: "7.5" },
    { num: 6, name: "J. Kimmich", pos: "MD", rating: "8.5" },
    { num: 42, name: "J. Goretzka", pos: "MD", rating: "7.9" },
    { num: 25, name: "T. Müller", pos: "MD", rating: "8.0" },
    { num: 11, name: "K. Coman", pos: "FW", rating: "7.8" },
    { num: 9, name: "H. Kane", pos: "FW", rating: "8.9" },
    { num: 10, name: "L. Sané", pos: "FW", rating: "8.1" }
  ],
  "Borussia Dortmund": [
    { num: 1, name: "G. Kobel", pos: "GK", rating: "8.1" },
    { num: 26, name: "J. Ryerson", pos: "DF", rating: "7.2" },
    { num: 4, name: "N. Schlotterbeck", pos: "DF", rating: "7.7" },
    { num: 25, name: "M. Hummels", pos: "DF", rating: "7.5" },
    { num: 14, name: "R. Guerreiro", pos: "DF", rating: "7.6" },
    { num: 6, name: "E. Can", pos: "MD", rating: "7.7" },
    { num: 19, name: "J. Bellingham", pos: "MD", rating: "8.8" },
    { num: 10, name: "G. Reus", pos: "MD", rating: "8.0" },
    { num: 21, name: "D. Malen", pos: "FW", rating: "7.8" },
    { num: 17, name: "K. Adeyemi", pos: "FW", rating: "7.9" },
    { num: 11, name: "J. Sancho", pos: "FW", rating: "8.0" }
  ],
  "PSG": [
    { num: 50, name: "G. Donnarumma", pos: "GK", rating: "8.3" },
    { num: 12, name: "A. Hakimi", pos: "DF", rating: "8.4" },
    { num: 5, name: "M. Marquinhos", pos: "DF", rating: "8.5" },
    { num: 3, name: "P. Kimpembe", pos: "DF", rating: "7.5" },
    { num: 23, name: "N. Beraldo", pos: "DF", rating: "7.3" },
    { num: 8, name: "F. Ruiz", pos: "MD", rating: "7.8" },
    { num: 4, name: "M. Zaire-Emery", pos: "MD", rating: "8.1" },
    { num: 6, name: "V. Rongier", pos: "MD", rating: "7.4" },
    { num: 7, name: "O. Dembélé", pos: "FW", rating: "8.3" },
    { num: 9, name: "G. Ramos", pos: "FW", rating: "7.9" },
    { num: 10, name: "K. Mbappé", pos: "FW", rating: "9.2" }
  ],
  "Senegal": [
    { num: 1, name: "E. Mendy", pos: "GK", rating: "8.2" },
    { num: 2, name: "M. Sabaly", pos: "DF", rating: "7.5" },
    { num: 3, name: "K. Koulibaly", pos: "DF", rating: "8.4" },
    { num: 15, name: "A. Diallo", pos: "DF", rating: "7.6" },
    { num: 22, name: "F. Mendy", pos: "DF", rating: "7.4" },
    { num: 8, name: "I. Gana Gueye", pos: "MD", rating: "7.9" },
    { num: 16, name: "P. Gueye", pos: "MD", rating: "7.7" },
    { num: 10, name: "S. Mané", pos: "MD", rating: "8.9" },
    { num: 11, name: "I. Sarr", pos: "FW", rating: "8.0" },
    { num: 9, name: "B. Dia", pos: "FW", rating: "7.8" },
    { num: 7, name: "N. Jackson", pos: "FW", rating: "7.7" }
  ],
  "Nigeria": [
    { num: 1, name: "F. Uzoho", pos: "GK", rating: "7.3" },
    { num: 2, name: "O. Aina", pos: "DF", rating: "7.6" },
    { num: 4, name: "W. Troost-Ekong", pos: "DF", rating: "7.8" },
    { num: 5, name: "K. Ajayi", pos: "DF", rating: "7.5" },
    { num: 3, name: "Z. Sanusi", pos: "DF", rating: "7.2" },
    { num: 6, name: "F. Onyeka", pos: "MD", rating: "7.7" },
    { num: 8, name: "A. Ndidi", pos: "MD", rating: "8.0" },
    { num: 10, name: "A. Lookman", pos: "MD", rating: "8.3" },
    { num: 7, name: "S. Chukwueze", pos: "FW", rating: "8.0" },
    { num: 9, name: "V. Osimhen", pos: "FW", rating: "9.1" },
    { num: 11, name: "C. Eze", pos: "FW", rating: "8.2" }
  ],
  "Morocco": [
    { num: 1, name: "Y. Bounou", pos: "GK", rating: "8.5" },
    { num: 2, name: "A. Hakimi", pos: "DF", rating: "8.6" },
    { num: 5, name: "N. Aguerd", pos: "DF", rating: "8.0" },
    { num: 6, name: "R. Saïss", pos: "DF", rating: "7.8" },
    { num: 3, name: "N. Mazraoui", pos: "DF", rating: "7.7" },
    { num: 8, name: "A. Ounahi", pos: "MD", rating: "8.1" },
    { num: 4, name: "S. Amrabat", pos: "MD", rating: "8.7" },
    { num: 7, name: "H. Ziyech", pos: "MD", rating: "8.3" },
    { num: 11, name: "Y. En-Nesyri", pos: "FW", rating: "8.2" },
    { num: 9, name: "A. Sabiri", pos: "FW", rating: "7.8" },
    { num: 22, name: "S. Boufal", pos: "FW", rating: "8.0" }
  ],
  "Portugal": [
    { num: 1, name: "D. Costa", pos: "GK", rating: "8.1" },
    { num: 21, name: "J. Cancelo", pos: "DF", rating: "8.4" },
    { num: 3, name: "P. Magalhães", pos: "DF", rating: "7.9" },
    { num: 6, name: "R. Dias", pos: "DF", rating: "8.5" },
    { num: 5, name: "N. Mendes", pos: "DF", rating: "7.8" },
    { num: 18, name: "R. Horta", pos: "MD", rating: "7.7" },
    { num: 8, name: "B. Fernandes", pos: "MD", rating: "8.7" },
    { num: 16, name: "V. Oliveira", pos: "MD", rating: "7.5" },
    { num: 11, name: "B. Silva", pos: "FW", rating: "8.8" },
    { num: 9, name: "G. Ramos", pos: "FW", rating: "8.2" },
    { num: 7, name: "C. Ronaldo", pos: "FW", rating: "9.0" }
  ],
  "Spain": [
    { num: 1, name: "U. Simón", pos: "GK", rating: "8.0" },
    { num: 2, name: "D. Carvajal", pos: "DF", rating: "8.2" },
    { num: 24, name: "A. Laporte", pos: "DF", rating: "7.9" },
    { num: 12, name: "R. Le Normand", pos: "DF", rating: "7.8" },
    { num: 3, name: "J. Gayà", pos: "DF", rating: "7.5" },
    { num: 16, name: "Rodri", pos: "MD", rating: "9.2" },
    { num: 5, name: "M. Merino", pos: "MD", rating: "7.7" },
    { num: 8, name: "F. Ruiz", pos: "MD", rating: "8.1" },
    { num: 11, name: "F. Torres", pos: "FW", rating: "7.9" },
    { num: 9, name: "Á. Morata", pos: "FW", rating: "7.8" },
    { num: 26, name: "L. Yamal", pos: "FW", rating: "9.0" }
  ],
  "Italy": [
    { num: 1, name: "G. Donnarumma", pos: "GK", rating: "8.4" },
    { num: 2, name: "G. Di Lorenzo", pos: "DF", rating: "7.9" },
    { num: 15, name: "F. Acerbi", pos: "DF", rating: "7.8" },
    { num: 5, name: "A. Bastoni", pos: "DF", rating: "8.2" },
    { num: 3, name: "F. Dimarco", pos: "DF", rating: "8.0" },
    { num: 16, name: "B. Cristante", pos: "MD", rating: "7.5" },
    { num: 6, name: "M. Verratti", pos: "MD", rating: "7.9" },
    { num: 8, name: "N. Barella", pos: "MD", rating: "8.6" },
    { num: 7, name: "F. Chiesa", pos: "FW", rating: "8.2" },
    { num: 9, name: "G. Scamacca", pos: "FW", rating: "7.8" },
    { num: 11, name: "L. Pellegrini", pos: "FW", rating: "7.9" }
  ],
  "West Ham": [
    { num: 23, name: "A. Areola", pos: "GK", rating: "7.7" },
    { num: 5, name: "V. Coufal", pos: "DF", rating: "7.5" },
    { num: 4, name: "K. Zouma", pos: "DF", rating: "7.6" },
    { num: 27, name: "N. Aguerd", pos: "DF", rating: "7.8" },
    { num: 33, name: "Emerson", pos: "DF", rating: "7.4" },
    { num: 19, name: "E. Álvarez", pos: "MD", rating: "7.9" },
    { num: 28, name: "T. Souček", pos: "MD", rating: "7.6" },
    { num: 7, name: "J. Ward-Prowse", pos: "MD", rating: "8.0" },
    { num: 14, name: "M. Kudus", pos: "FW", rating: "8.2" },
    { num: 20, name: "J. Bowen", pos: "FW", rating: "8.3" },
    { num: 9, name: "M. Antonio", pos: "FW", rating: "7.5" }
  ],
  "Brighton": [
    { num: 1, name: "B. Verbruggen", pos: "GK", rating: "7.6" },
    { num: 2, name: "T. Lamptey", pos: "DF", rating: "7.5" },
    { num: 5, name: "L. Dunk", pos: "DF", rating: "7.9" },
    { num: 29, name: "J. van Hecke", pos: "DF", rating: "7.6" },
    { num: 30, name: "P. Estupiñán", pos: "DF", rating: "8.1" },
    { num: 13, name: "P. Groß", pos: "MD", rating: "8.2" },
    { num: 11, name: "B. Gilmour", pos: "MD", rating: "7.7" },
    { num: 22, name: "K. Mitoma", pos: "FW", rating: "8.2" },
    { num: 20, name: "C. Baleba", pos: "MD", rating: "7.5" },
    { num: 9, name: "João Pedro", pos: "FW", rating: "8.0" },
    { num: 28, name: "E. Ferguson", pos: "FW", rating: "7.8" }
  ],
  "Bayer Leverkusen": [
    { num: 1, name: "L. Hradecky", pos: "GK", rating: "7.8" },
    { num: 4, name: "J. Tah", pos: "DF", rating: "8.2" },
    { num: 3, name: "P. Hincapié", pos: "DF", rating: "7.9" },
    { num: 12, name: "E. Tapsoba", pos: "DF", rating: "8.1" },
    { num: 30, name: "J. Frimpong", pos: "DF", rating: "8.5" },
    { num: 20, name: "Á. Grimaldo", pos: "DF", rating: "8.6" },
    { num: 34, name: "G. Xhaka", pos: "MD", rating: "8.4" },
    { num: 25, name: "E. Palacios", pos: "MD", rating: "8.1" },
    { num: 10, name: "F. Wirtz", pos: "MD", rating: "8.9" },
    { num: 7, name: "J. Hofmann", pos: "MD", rating: "8.0" },
    { num: 22, name: "V. Boniface", pos: "FW", rating: "8.3" }
  ],
  "Napoli": [
    { num: 1, name: "A. Meret", pos: "GK", rating: "7.7" },
    { num: 22, name: "G. Di Lorenzo", pos: "DF", rating: "8.1" },
    { num: 13, name: "A. Rrahmani", pos: "DF", rating: "7.9" },
    { num: 5, name: "Juan Jesus", pos: "DF", rating: "7.4" },
    { num: 17, name: "M. Olivera", pos: "DF", rating: "7.6" },
    { num: 68, name: "S. Lobotka", pos: "MD", rating: "8.2" },
    { num: 99, name: "F. Anguissa", pos: "MD", rating: "8.0" },
    { num: 20, name: "P. Zieliński", pos: "MD", rating: "8.1" },
    { num: 21, name: "M. Politano", pos: "FW", rating: "7.8" },
    { num: 77, name: "K. Kvaratskhelia", pos: "FW", rating: "8.6" },
    { num: 9, name: "V. Osimhen", pos: "FW", rating: "8.9" }
  ],
  "Everton": [
    { num: 1, name: "J. Pickford", pos: "GK", rating: "8.1" },
    { num: 2, name: "N. Patterson", pos: "DF", rating: "7.4" },
    { num: 6, name: "J. Tarkowski", pos: "DF", rating: "7.9" },
    { num: 32, name: "J. Branthwaite", pos: "DF", rating: "8.0" },
    { num: 19, name: "V. Mykolenko", pos: "DF", rating: "7.6" },
    { num: 27, name: "I. Gueye", pos: "MD", rating: "7.5" },
    { num: 8, name: "A. Onana", pos: "MD", rating: "7.8" },
    { num: 16, name: "A. Doucouré", pos: "MD", rating: "7.7" },
    { num: 7, name: "D. McNeil", pos: "FW", rating: "7.6" },
    { num: 11, name: "J. Harrison", pos: "FW", rating: "7.5" },
    { num: 9, name: "D. Calvert-Lewin", pos: "FW", rating: "7.8" }
  ]
};


function getRosterForTeam(teamName) {
  if (teamRosters[teamName]) {
    return teamRosters[teamName];
  }
  for (const key in teamRosters) {
    if (teamName.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(teamName.toLowerCase())) {
      return teamRosters[key];
    }
  }
  // Generic official-style squad line-up if specific club details aren't pre-loaded
  return [
    { num: 1, name: "", pos: "GK", rating: "7.5" },
    { num: 2, name: "", pos: "DF", rating: "7.2" },
    { num: 4, name: "", pos: "DF", rating: "7.8" },
    { num: 5, name: "", pos: "DF", rating: "7.4" },
    { num: 3, name: "", pos: "DF", rating: "7.1" },
    { num: 6, name: "", pos: "MD", rating: "7.6" },
    { num: 8, name: "", pos: "MD", rating: "7.7" },
    { num: 10, name: "", pos: "MD", rating: "8.0" },
    { num: 7, name: "", pos: "FW", rating: "7.9" },
    { num: 9, name: "", pos: "FW", rating: "8.1" },
    { num: 11, name: "", pos: "FW", rating: "7.8" }
  ];
}

function generateSimulatedLineups(homeName, awayName) {
  const container = document.getElementById("lineup-container");
  if (container) container.style.display = "grid";

  const homeTitle = document.getElementById("lineup-home-title");
  const awayTitle = document.getElementById("lineup-away-title");
  if (homeTitle) homeTitle.innerText = homeName;
  if (awayTitle) awayTitle.innerText = awayName;

  const homeList = document.getElementById("lineup-home-list");
  const awayList = document.getElementById("lineup-away-list");
  if (!homeList || !awayList) return;
  homeList.innerHTML = "";
  awayList.innerHTML = "";

  const homeSquad = getRosterForTeam(homeName);
  const awaySquad = getRosterForTeam(awayName);

  homeSquad.forEach(p => {
    const displayName = p.name || `Player ${p.num}`;
    const faceSeed = p.name ? p.name : `Home${p.num}`;
    const faceUrl = `https://i.pravatar.cc/150?u=${encodeURIComponent(faceSeed)}`;
    
    homeList.innerHTML += `
      <div class="player-row" style="display: flex; align-items: center; gap: 12px;">
        <img src="${faceUrl}" alt="player" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.1);">
        <div class="player-info-left" style="flex: 1; display: flex; align-items: center; gap: 8px;">
          <span class="player-number">${p.num}</span>
          <span class="player-name">${displayName}</span>
          <span class="player-position-tag ${p.pos.toLowerCase()}">${p.pos}</span>
        </div>
        <span class="player-rating">${p.rating}</span>
      </div>`;
  });

  awaySquad.forEach(p => {
    const displayName = p.name || `Player ${p.num}`;
    const faceSeed = p.name ? p.name : `Away${p.num}`;
    const faceUrl = `https://i.pravatar.cc/150?u=${encodeURIComponent(faceSeed)}`;
    
    awayList.innerHTML += `
      <div class="player-row" style="display: flex; align-items: center; gap: 12px;">
        <img src="${faceUrl}" alt="player" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.1);">
        <div class="player-info-left" style="flex: 1; display: flex; align-items: center; gap: 8px;">
          <span class="player-number">${p.num}</span>
          <span class="player-name">${displayName}</span>
          <span class="player-position-tag ${p.pos.toLowerCase()}">${p.pos}</span>
        </div>
        <span class="player-rating">${p.rating}</span>
      </div>`;
  });
}

function setupTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const id = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
      const target = document.getElementById(id);
      if (target) target.classList.add("active");
    });
  });
}

let _canvasAnimId = null;

function initStadiumCanvas(homeTeam, awayTeam) {
  const canvas = document.getElementById("match-canvas");
  if (!canvas) return;

  if (_canvasAnimId) {
    cancelAnimationFrame(_canvasAnimId);
    _canvasAnimId = null;
  }

  canvas.style.display = "block";
  const ctx = canvas.getContext("2d");
  const width  = canvas.parentElement.clientWidth  || 800;
  const height = canvas.parentElement.clientHeight || 450;
  canvas.width  = width;
  canvas.height = height;

  const M = 25; // pitch margin

  // ── 4-3-3 formation positions (relative: 0-1 for x, 0-1 for y) ──────────
  // Home team attacks RIGHT, Away team attacks LEFT
  const formation433Home = [
    { rx: 0.06, ry: 0.50 },                                          // GK
    { rx: 0.20, ry: 0.15 }, { rx: 0.20, ry: 0.38 },                 // CB×2
    { rx: 0.18, ry: 0.62 }, { rx: 0.18, ry: 0.85 },                 // LB/RB
    { rx: 0.38, ry: 0.25 }, { rx: 0.40, ry: 0.50 }, { rx: 0.38, ry: 0.75 }, // Mid×3
    { rx: 0.60, ry: 0.18 }, { rx: 0.62, ry: 0.50 }, { rx: 0.60, ry: 0.82 }  // FW×3
  ];
  const formation433Away = [
    { rx: 0.94, ry: 0.50 },                                          // GK
    { rx: 0.80, ry: 0.15 }, { rx: 0.80, ry: 0.38 },                 // CB×2
    { rx: 0.82, ry: 0.62 }, { rx: 0.82, ry: 0.85 },                 // LB/RB
    { rx: 0.62, ry: 0.25 }, { rx: 0.60, ry: 0.50 }, { rx: 0.62, ry: 0.75 }, // Mid×3
    { rx: 0.40, ry: 0.18 }, { rx: 0.38, ry: 0.50 }, { rx: 0.40, ry: 0.82 }  // FW×3
  ];

  const homeRoster = getRosterForTeam(homeTeam);
  const awayRoster = getRosterForTeam(awayTeam);

  // Build player objects with home positions & drift offsets
  function makePlayers(formation, roster, color, side) {
    return formation.map((pos, i) => {
      const hx = M + pos.rx * (width  - 2 * M);
      const hy = M + pos.ry * (height - 2 * M);
      // Extract last name (part after last space, or full name if single word)
      const fullName = roster[i] ? roster[i].name : '';
      const lastName = fullName.includes(' ') ? fullName.split(' ').pop() : fullName;
      return {
        homeX: hx, homeY: hy,          // formation anchor
        x: hx, y: hy,                  // current position
        driftAngle: Math.random() * Math.PI * 2,
        driftSpeed: 0.012 + Math.random() * 0.010,
        driftRadius: 14 + Math.random() * 12,
        color,
        num: roster[i] ? roster[i].num : i + 1,
        name: lastName,
        hasBall: false,
        side
      };
    });
  }

  const homePlayers = makePlayers(formation433Home, homeRoster, "#e63946", "home");
  const awayPlayers = makePlayers(formation433Away, awayRoster, "#4895ef", "away");
  const allPlayers  = [...homePlayers, ...awayPlayers];

  // Ball state
  let ball = { x: width / 2, y: height / 2 };
  let ballHolder = homePlayers[10]; // centre-forward starts with ball
  ballHolder.hasBall = true;

  let passTimer   = 0;
  let passTarget  = null;
  let passDist    = { dx: 0, dy: 0 };
  const PASS_EVERY = 90 + Math.random() * 60; // frames between passes

  function pickPassTarget(holder) {
    const team = holder.side === "home" ? homePlayers : awayPlayers;
    const others = team.filter(p => p !== holder);
    // prefer a nearby teammate in front (towards goal)
    const dirX = holder.side === "home" ? 1 : -1;
    const sorted = others.sort((a, b) => {
      const scoreA = dirX * (a.homeX - holder.x) - Math.abs(a.homeY - holder.y) * 0.5;
      const scoreB = dirX * (b.homeX - holder.x) - Math.abs(b.homeY - holder.y) * 0.5;
      return scoreB - scoreA;
    });
    return sorted[Math.floor(Math.random() * Math.min(3, sorted.length))];
  }

  // ── Draw pitch ─────────────────────────────────────────────────────────────
  function drawPitch() {
    // Grass stripes
    const stripes = 10;
    const sw = width / stripes;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#1e5128" : "#194320";
      ctx.fillRect(i * sw, 0, sw, height);
    }
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 2;
    // Boundary
    ctx.strokeRect(M, M, width - 2*M, height - 2*M);
    // Halfway line
    ctx.beginPath(); ctx.moveTo(width/2, M); ctx.lineTo(width/2, height-M); ctx.stroke();
    // Centre circle
    ctx.beginPath(); ctx.arc(width/2, height/2, 55, 0, Math.PI*2); ctx.stroke();
    // Centre spot
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.beginPath(); ctx.arc(width/2, height/2, 3, 0, Math.PI*2); ctx.fill();
    // Penalty boxes
    const bw = 90, bh = 150;
    ctx.strokeRect(M,           height/2-bh/2, bw, bh);
    ctx.strokeRect(width-M-bw, height/2-bh/2, bw, bh);
    // 6-yard boxes
    const sw6 = 45, sh6 = 80;
    ctx.strokeRect(M,           height/2-sh6/2, sw6, sh6);
    ctx.strokeRect(width-M-sw6, height/2-sh6/2, sw6, sh6);
    // Penalty spots
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.beginPath(); ctx.arc(M+65,       height/2, 3, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(width-M-65, height/2, 3, 0, Math.PI*2); ctx.fill();
    // Goals
    const gh = 70, gd = 14;
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.fillRect(M-gd, height/2-gh/2, gd, gh);
    ctx.fillRect(width-M, height/2-gh/2, gd, gh);
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.strokeRect(M-gd, height/2-gh/2, gd, gh);
    ctx.strokeRect(width-M, height/2-gh/2, gd, gh);
  }

  // ── Draw a player ──────────────────────────────────────────────────────────
  function drawPlayer(p) {
    const x = p.x, y = p.y;
    const isHolder = p.hasBall;
    
    ctx.save();
    
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath(); ctx.ellipse(x, y + 13, 7, 3, 0, 0, Math.PI * 2); ctx.fill();

    // Diversity: Skin and Hair colors based on player number
    const skinColor = (p.num % 3 === 0) ? "#8d5524" : ((p.num % 2 === 0) ? "#e0ac69" : "#f1c27d");
    const hairColor = (p.num % 3 === 0) ? "#111" : ((p.num % 2 === 0) ? "#5c3a21" : "#d4a373");

    // Legs (Skin tone)
    ctx.strokeStyle = skinColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x - 3, y + 5); ctx.lineTo(x - 4, y + 11); ctx.stroke(); // Left leg
    ctx.beginPath(); ctx.moveTo(x + 3, y + 5); ctx.lineTo(x + 4, y + 11); ctx.stroke(); // Right leg

    // Socks (White)
    ctx.strokeStyle = "#fff";
    ctx.beginPath(); ctx.moveTo(x - 4, y + 8); ctx.lineTo(x - 4.5, y + 11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 4, y + 8); ctx.lineTo(x + 4.5, y + 11); ctx.stroke();

    // Boots (Neon colors or Black)
    const bootColor = p.num % 4 === 0 ? "#ff007f" : (p.num % 5 === 0 ? "#00ffcc" : "#222");
    ctx.fillStyle = bootColor;
    ctx.beginPath(); ctx.arc(x - 5, y + 12, 1.8, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y + 12, 1.8, 0, Math.PI*2); ctx.fill();

    // Shorts (Contrasting color)
    const shortsColor = p.side === "home" ? "#1a1a1a" : "#f8f9fa";
    ctx.fillStyle = shortsColor;
    ctx.beginPath(); ctx.roundRect(x - 5.5, y + 1, 11, 6, 2); ctx.fill();

    // Torso / Jersey
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.roundRect(x - 6.5, y - 8, 13, 11, 3); ctx.fill();

    // Arms (Sleeves then skin)
    // Left Arm
    ctx.strokeStyle = p.color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 6, y - 6); ctx.lineTo(x - 9, y - 1); ctx.stroke();
    ctx.strokeStyle = skinColor; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x - 9, y - 1); ctx.lineTo(x - 10, y + 4); ctx.stroke();
    
    // Right Arm
    ctx.strokeStyle = p.color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 6, y - 6); ctx.lineTo(x + 9, y - 1); ctx.stroke();
    ctx.strokeStyle = skinColor; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x + 9, y - 1); ctx.lineTo(x + 10, y + 4); ctx.stroke();

    // Head (Skin)
    ctx.fillStyle = skinColor;
    ctx.beginPath(); ctx.arc(x, y - 12, 4.2, 0, Math.PI * 2); ctx.fill();

    // Hair
    ctx.fillStyle = hairColor;
    ctx.beginPath(); ctx.arc(x, y - 12.5, 4.2, Math.PI, Math.PI * 2); ctx.fill();

    // Highlight if ball holder
    if (isHolder) {
      ctx.strokeStyle = "rgba(255, 215, 0, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
    }

    // Shirt number
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 6.5px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(p.num, x, y - 3);

    ctx.restore();

    // Name label pill
    if (p.name) {
      const label = p.name.length > 9 ? p.name.slice(0, 8) + '.' : p.name;
      ctx.font = "bold 7.5px Arial";
      const tw = ctx.measureText(label).width;
      const pillW = tw + 8, pillH = 11;
      const px = x - pillW / 2, py = y + 17; // just below the feet
      
      ctx.fillStyle = isHolder ? "rgba(255,215,0,0.95)" : "rgba(0,0,0,0.75)";
      ctx.beginPath();
      ctx.roundRect(px, py, pillW, pillH, 4);
      ctx.fill();
      
      ctx.fillStyle = isHolder ? "#000" : "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x, py + pillH / 2);
    }
  }

  // ── Draw ball ─────────────────────────────────────────────────────────────
  function drawBall() {
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(ball.x+2, ball.y+8, 6, 3, 0, 0, Math.PI*2);
    ctx.fill();
    // Ball glow
    ctx.shadowColor = "rgba(255,255,200,0.8)";
    ctx.shadowBlur  = 8;
    ctx.fillStyle   = "#f5f5f5";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, 7, 0, Math.PI*2);
    ctx.fill();
    ctx.shadowBlur = 0;
    // Pentagon patches
    ctx.fillStyle = "#222";
    const patches = [[0,-3.5],[3,1.5],[-3,1.5]];
    patches.forEach(([px,py]) => {
      ctx.beginPath();
      ctx.arc(ball.x+px, ball.y+py, 1.6, 0, Math.PI*2);
      ctx.fill();
    });
  }

  // ── Main loop ─────────────────────────────────────────────────────────────
  function renderMatch() {
    drawPitch();

    passTimer++;

    // Initiate a new pass
    if (passTimer >= PASS_EVERY && !passTarget) {
      passTarget = pickPassTarget(ballHolder);
      if (passTarget) {
        const dx = passTarget.homeX - ball.x;
        const dy = passTarget.homeY - ball.y;
        const dist = Math.sqrt(dx*dx + dy*dy) || 1;
        const speed = 5 + Math.random() * 3;
        passDist = { dx: (dx/dist)*speed, dy: (dy/dist)*speed };
        ballHolder.hasBall = false;
      }
      passTimer = 0;
    }

    // Animate pass in flight
    if (passTarget) {
      ball.x += passDist.dx;
      ball.y += passDist.dy;
      const dx = passTarget.homeX - ball.x;
      const dy = passTarget.homeY - ball.y;
      if (Math.sqrt(dx*dx+dy*dy) < 15) {
        // Ball received
        passTarget.hasBall = true;
        ballHolder = passTarget;
        ball.x = passTarget.x;
        ball.y = passTarget.y;
        passTarget = null;
      }
    } else if (ballHolder) {
      // Ball follows holder
      ball.x += (ballHolder.x - ball.x) * 0.3;
      ball.y += (ballHolder.y - ball.y) * 0.3;
    }

    // Update player positions (drift around formation anchor)
    allPlayers.forEach(p => {
      p.driftAngle += p.driftSpeed;
      const targetX = p.homeX + Math.cos(p.driftAngle) * p.driftRadius;
      const targetY = p.homeY + Math.sin(p.driftAngle) * p.driftRadius;
      // Smooth movement toward drift target
      p.x += (targetX - p.x) * 0.04;
      p.y += (targetY - p.y) * 0.04;
      // If this player has the ball, move slightly toward goal
      if (p.hasBall) {
        const goalX = p.side === "home" ? width - M - 20 : M + 20;
        p.homeX += (goalX - p.homeX) * 0.0005; // very slow push forward
      }
      drawPlayer(p);
    });

    drawBall();

    _canvasAnimId = requestAnimationFrame(renderMatch);
  }

  renderMatch();
}

