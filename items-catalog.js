<!DOCTYPE html>
<html lang="en" data-theme="midnight">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PricePoint — Guess the Real-World Price</title>
  <style>
    /* ========================================================================
       1. THEME VARIABLES (Default + Pro Theme Studio Palettes)
       ======================================================================== */
    :root,
    [data-theme="midnight"] {
      --bg-main: #0b1020;
      --bg-card: #131b31;
      --bg-elevated: #1b2644;
      --border-subtle: rgba(255, 255, 255, 0.1);
      --text-main: #f3f6ff;
      --text-muted: #9aa7c7;
      --accent: #38bdf8;
      --accent-glow: rgba(56, 189, 248, 0.35);
      --success: #22c55e;
      --warning: #f59e0b;
      --danger: #ef4444;
      --pro-gold: #fbbf24;
    }

    [data-theme="emerald"] {
      --bg-main: #071712;
      --bg-card: #0e261f;
      --bg-elevated: #15382e;
      --border-subtle: rgba(52, 211, 153, 0.18);
      --text-main: #ecfdf5;
      --text-muted: #8ec5b3;
      --accent: #10b981;
      --accent-glow: rgba(16, 185, 129, 0.35);
      --success: #34d399;
      --warning: #fbbf24;
      --danger: #f87171;
      --pro-gold: #fde047;
    }

    [data-theme="royal"] {
      --bg-main: #140c24;
      --bg-card: #1f1438;
      --bg-elevated: #2c1d4f;
      --border-subtle: rgba(250, 204, 21, 0.2);
      --text-main: #faf5ff;
      --text-muted: #bba9d9;
      --accent: #facc15;
      --accent-glow: rgba(250, 204, 21, 0.35);
      --success: #4ade80;
      --warning: #fb923c;
      --danger: #f87171;
      --pro-gold: #fde047;
    }

    [data-theme="crimson"] {
      --bg-main: #1a0b12;
      --bg-card: #29121d;
      --bg-elevated: #3b1929;
      --border-subtle: rgba(251, 113, 133, 0.2);
      --text-main: #fff1f2;
      --text-muted: #d69eab;
      --accent: #fb7185;
      --accent-glow: rgba(251, 113, 133, 0.35);
      --success: #4ade80;
      --warning: #fbbf24;
      --danger: #f43f5e;
      --pro-gold: #fcd34d;
    }

    /* ========================================================================
       2. GLOBAL LAYOUT & TYPOGRAPHY
       ======================================================================== */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background: var(--bg-main);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      line-height: 1.5;
      transition: background 0.25s ease, color 0.25s ease;
    }

    .app-shell {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      padding: 16px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* ========================================================================
       3. HEADER & NAVIGATION BAR
       ======================================================================== */
    header.topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: 16px;
      padding: 14px 18px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-badge {
      background: var(--accent);
      color: #06101d;
      font-weight: 800;
      font-size: 0.9rem;
      padding: 6px 10px;
      border-radius: 10px;
      letter-spacing: 0.5px;
    }

    .brand h1 {
      font-size: 1.25rem;
      font-weight: 800;
      letter-spacing: -0.3px;
    }

    .header-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    button {
      font-family: inherit;
      cursor: pointer;
      border: 1px solid var(--border-subtle);
      background: var(--bg-elevated);
      color: var(--text-main);
      padding: 8px 13px;
      border-radius: 10px;
      font-size: 0.88rem;
      font-weight: 600;
      transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
    }

    button:hover:not(:disabled) {
      border-color: var(--accent);
      transform: translateY(-1px);
    }

    button:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    button.primary {
      background: var(--accent);
      color: #06101d;
      border-color: transparent;
      font-weight: 700;
    }

    button.pro-pill {
      border-color: rgba(251, 191, 36, 0.45);
      color: var(--pro-gold);
    }

    /* ========================================================================
       4. MODE SWITCHER & 10-CATEGORY FILTER BAR
       ======================================================================== */
    .controls-panel {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: 16px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .mode-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .mode-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .mode-tab.active {
      background: var(--accent);
      color: #06101d;
      border-color: transparent;
    }

    .hud-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.88rem;
      color: var(--text-muted);
    }

    .hud-stats strong {
      color: var(--text-main);
    }

    .category-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .cat-chip {
      font-size: 0.78rem;
      padding: 5px 10px;
      border-radius: 999px;
      background: var(--bg-elevated);
      color: var(--text-muted);
    }

    .cat-chip.active {
      background: var(--accent);
      color: #06101d;
      font-weight: 700;
    }

    /* ========================================================================
       5. GAMEPLAY STAGE & PRO ANIMATED VS BORDERS
       ======================================================================== */
    .stage-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: 18px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .item-showcase {
      display: grid;
      grid-template-columns: 240px 1fr;
      gap: 20px;
      align-items: center;
    }

    @media (max-width: 680px) {
      .item-showcase {
        grid-template-columns: 1fr;
      }
    }

    .photo-box {
      width: 100%;
      height: 200px;
      border-radius: 14px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .photo-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .photo-fallback {
      padding: 14px;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.85rem;
    }

    .item-meta {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .cat-badge {
      display: inline-block;
      width: fit-content;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: var(--bg-elevated);
      color: var(--accent);
      border: 1px solid var(--border-subtle);
    }

    .item-title {
      font-size: 1.5rem;
      font-weight: 800;
      line-height: 1.25;
    }

    .guess-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      margin-top: 6px;
    }

    .price-input-wrap {
      display: flex;
      align-items: center;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      border-radius: 12px;
      padding: 0 12px;
      flex: 1;
      min-width: 180px;
    }

    .price-input-wrap span {
      font-weight: 700;
      color: var(--accent);
      margin-right: 6px;
      font-size: 1.1rem;
    }

    .price-input-wrap input {
      width: 100%;
      background: transparent;
      border: none;
      color: var(--text-main);
      font-size: 1.15rem;
      font-weight: 700;
      padding: 11px 0;
      outline: none;
    }

    /* VS Mode Grid */
    .vs-grid {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 14px;
      align-items: stretch;
    }

    @media (max-width: 720px) {
      .vs-grid {
        grid-template-columns: 1fr;
      }
    }

    .vs-card {
      background: var(--bg-elevated);
      border: 2px solid var(--border-subtle);
      border-radius: 16px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      position: relative;
    }

    /* Pro Pass Cosmetic: Animated VS Card Borders */
    .pro-animated-borders .vs-card {
      border: 2px solid transparent;
      background-image: linear-gradient(var(--bg-elevated), var(--bg-elevated)),
        linear-gradient(120deg, var(--accent), var(--pro-gold), #a855f7, var(--accent));
      background-origin: border-box;
      background-clip: padding-box, border-box;
      background-size: 100% 100%, 300% 300%;
      animation: proBorderFlow 4s linear infinite;
    }

    @keyframes proBorderFlow {
      0% { background-position: 0% 0%, 0% 50%; }
      50% { background-position: 0% 0%, 100% 50%; }
      100% { background-position: 0% 0%, 0% 50%; }
    }

    .vs-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      color: var(--accent);
      font-size: 1.1rem;
    }

    .vs-price-tag {
      font-size: 1.45rem;
      font-weight: 800;
      color: var(--success);
    }

    /* Round Result Banner */
    .result-banner {
      background: var(--bg-elevated);
      border-left: 4px solid var(--accent);
      border-radius: 12px;
      padding: 14px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .result-banner.good { border-left-color: var(--success); }
    .result-banner.mid { border-left-color: var(--warning); }
    .result-banner.bad { border-left-color: var(--danger); }

    /* ========================================================================
       6. MODALS (Social Leaderboard & Monthly Loyalty Pro Pass)
       ======================================================================== */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(3, 7, 18, 0.78);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 50;
    }

    .modal-backdrop.open {
      display: flex;
    }

    .modal-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: 18px;
      width: 100%;
      max-width: 620px;
      max-height: 88vh;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-subtle);
      padding-bottom: 10px;
    }

    .section-box {
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .inline-form {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .inline-form input,
    .inline-form select {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      color: var(--text-main);
      padding: 8px 12px;
      border-radius: 10px;
      font-size: 0.9rem;
      flex: 1;
      min-width: 140px;
    }

    .progress-track {
      width: 100%;
      height: 10px;
      background: var(--bg-card);
      border-radius: 999px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--accent), var(--pro-gold));
      width: 0%;
      transition: width 0.3s ease;
    }

    .leaderboard-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 10px;
      border-radius: 8px;
      background: var(--bg-card);
      font-size: 0.88rem;
    }

    .toast {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: var(--bg-elevated);
      border: 1px solid var(--accent);
      color: var(--text-main);
      padding: 10px 16px;
      border-radius: 12px;
      font-size: 0.88rem;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
      opacity: 0;
      pointer-events: none;
      transform: translateY(8px);
      transition: opacity 0.2s ease, transform 0.2s ease;
      z-index: 80;
    }

    .toast.show {
      opacity: 1;
      transform: translateY(0);
    }

    footer.app-footer {
      text-align: center;
      padding: 16px;
      color: var(--text-muted);
      font-size: 0.82rem;
    }
  </style>
</head>
<body>
  <div class="app-shell" id="appShell">
    <!-- TOP HEADER -->
    <header class="topbar">
      <div class="brand">
        <span class="brand-badge">PRICEPOINT</span>
        <div>
          <h1>Real-World Price Challenge</h1>
          <div style="font-size: 0.78rem; color: var(--text-muted);" id="catalogCountLabel">
            Loading catalog...
          </div>
        </div>
      </div>

      <div class="header-actions">
        <button id="btnOpenSocial" title="Friends & Global Leaderboard">🏆 Leaderboard & Friends</button>
        <button id="btnOpenLoyalty" class="pro-pill" title="Monthly Play Reward Pass">⭐ Pro Pass</button>
        <button id="btnToggleSound" title="Toggle Sound Effects">🔊 Sound: On</button>
      </div>
    </header>

    <!-- MODES & 10-CATEGORY FILTERS -->
    <section class="controls-panel">
      <div class="mode-row">
        <div class="mode-tabs">
          <button class="mode-tab active" data-mode="classic">🎯 Classic (5 Rounds)</button>
          <button class="mode-tab" data-mode="daily">📅 Daily Challenge</button>
          <button class="mode-tab" data-mode="vs">⚡ Higher / Lower VS</button>
        </div>

        <div class="hud-stats" id="hudStats">
          <span>Round: <strong id="hudRound">1 / 5</strong></span>
          <span>Score: <strong id="hudScore">0</strong></span>
          <span>Daily Streak: <strong id="hudStreak">0🔥</strong></span>
        </div>
      </div>

      <div class="category-bar" id="categoryBar"></div>
    </section>

    <!-- MAIN GAME STAGE -->
    <main class="stage-card" id="stageCard">
      <div style="color: var(--text-muted);">Initializing game...</div>
    </main>
  </div>

  <footer class="app-footer">
    PricePoint • Prices reflect approximate retail/launch values in USD • Built with Vanilla JS
  </footer>

  <!-- MODAL 1: GLOBAL LEADERBOARD & FRIENDS -->
  <div class="modal-backdrop" id="socialModal">
    <div class="modal-card">
      <div class="modal-header">
        <h2>🏆 Global Leaderboard & Friends</h2>
        <button data-close-modal="socialModal">✕ Close</button>
      </div>

      <div class="section-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <div style="font-size:0.8rem; color:var(--text-muted);">Your Permanent Friend Code</div>
            <div style="font-size:1.25rem; font-weight:800; color:var(--accent);" id="myFriendCodeText">PP-0000</div>
          </div>
          <button id="btnCopyFriendCode" class="primary">📋 Copy Code</button>
        </div>

        <div class="inline-form">
          <input type="text" id="inputDisplayName" maxlength="20" placeholder="Your Display Name" />
          <button id="btnSaveProfile">Save Name</button>
        </div>
      </div>

      <div class="section-box">
        <strong>Add a Friend by Code</strong>
        <div class="inline-form">
          <input type="text" id="inputAddFriendCode" maxlength="10" placeholder="e.g. PP-8492" />
          <button id="btnAddFriend" class="primary">Add Friend</button>
        </div>
        <div id="friendStatusMsg" style="font-size:0.82rem; color:var(--text-muted);"></div>
        <div id="friendsListContainer" style="display:flex; flex-direction:column; gap:6px;"></div>
      </div>

      <div class="section-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Today's Daily Challenge Leaderboard</strong>
          <span id="leaderboardSourceBadge" style="font-size:0.75rem; color:var(--text-muted);">Local Cache</span>
        </div>
        <div id="leaderboardList" style="display:flex; flex-direction:column; gap:6px;"></div>
      </div>
    </div>
  </div>

  <!-- MODAL 2: MONTHLY LOYALTY PRO PASS -->
  <div class="modal-backdrop" id="loyaltyModal">
    <div class="modal-card">
      <div class="modal-header">
        <h2>⭐ Monthly Loyalty Pro Pass (15-Day Reward)</h2>
        <button data-close-modal="loyaltyModal">✕ Close</button>
      </div>

      <div class="section-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <strong id="loyaltyStatusHeadline">Status: Standard Member</strong>
          <span id="loyaltyDaysCounter" style="font-size:0.85rem; color:var(--accent); font-weight:700;">0 / 15 Active Days</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" id="loyaltyProgressFill"></div>
        </div>
        <p style="font-size:0.84rem; color:var(--text-muted);">
          Finish a Daily Challenge or a 5-round Classic game on <strong>15 unique days</strong> in any calendar month (or hit a 30-day streak) to automatically unlock a free <strong>3-day Cosmetic Pro Pass</strong>!
        </p>
      </div>

      <!-- PERK 1: PRO THEME STUDIO -->
      <div class="section-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>🎨 Perk 1: Pro Theme Studio</strong>
          <span class="perk-lock-badge" style="font-size:0.78rem;"></span>
        </div>
        <div class="inline-form" id="themeButtonsRow">
          <button data-set-theme="midnight">Midnight (Free)</button>
          <button data-set-theme="emerald" data-pro-required="true">Cyber Emerald</button>
          <button data-set-theme="royal" data-pro-required="true">Royal Gold</button>
          <button data-set-theme="crimson" data-pro-required="true">Sunset Crimson</button>
        </div>
      </div>

      <!-- PERK 2: ANIMATED VS BORDERS -->
      <div class="section-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>✨ Perk 2: Animated VS Card Borders</strong>
          <span class="perk-lock-badge" style="font-size:0.78rem;"></span>
        </div>
        <p style="font-size:0.83rem; color:var(--text-muted);">
          Automatically wraps Higher/Lower VS cards in an animated gradient glow while your Pro Pass is active.
        </p>
      </div>

      <!-- PERK 3: PRICE-SENSE BIAS ANALYZER -->
      <div class="section-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>📊 Perk 3: Price-Sense Bias Analyzer</strong>
          <span class="perk-lock-badge" style="font-size:0.78rem;"></span>
        </div>
        <div id="biasAnalyzerContent" style="font-size:0.84rem; color:var(--text-muted);"></div>
      </div>
    </div>
  </div>

  <div class="toast" id="toastBanner"></div>

  <!-- EXTERNAL CATALOG FILE (Load all 100-item batches before starting the game) -->
  <script>
    window.PRICEPOINT_CATALOG = window.PRICEPOINT_CATALOG || [];
  </script>
  <script src="items-catalog.js"></script>

  <!-- UNIFIED APPLICATION SCRIPT -->
  <script>
    (function initPricePointApp() {
      /* ======================================================================
         A. ADJUSTABLE CONFIGURATION (15 Active Days -> 3-Day Pro Pass)
         ====================================================================== */
      const SOCIAL_LOYALTY_CONFIG = {
        // Paste your Firebase Realtime Database URL here after the update, e.g.:
        // "https://your-project-default-rtdb.firebaseio.com"
        FIREBASE_DB_URL: "",

        FRIEND_CODE_PREFIX: "PP-",
        FRIEND_CODE_LENGTH: 4,
        LEADERBOARD_TOP_LIMIT: 50,
        MAX_FRIENDS_SAVED: 25,

        // Confirmed 15-3 Rule:
        MONTHLY_ACTIVE_DAYS_TARGET: 15,
        STREAK_DAYS_TARGET: 30,
        TRIAL_PASS_DAYS: 3,

        STORAGE_SOCIAL_KEY: "pricepoint_social_v1",
        STORAGE_LOYALTY_KEY: "pricepoint_loyalty_v1",
        STORAGE_BIAS_KEY: "pricepoint_bias_stats_v1",
        STORAGE_GAME_KEY: "pricepoint_game_meta_v1",

        CATEGORIES_10: [
          "Tech",
          "Cars",
          "Fashion",
          "Companies",
          "Luxury",
          "Everyday",
          "Collectibles",
          "Sports & Gear",
          "Food & Dining",
          "Travel & Experiences"
        ]
      };

      /* ======================================================================
         B. SAFE STORAGE & DATE HELPERS
         ====================================================================== */
      function readJson(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback };
        } catch {
          return { ...fallback };
        }
      }

      function writeJson(key, val) {
        try {
          localStorage.setItem(key, JSON.stringify(val));
        } catch {}
      }

      function getUtcDate(dateObj = new Date()) {
        return dateObj.toISOString().slice(0, 10);
      }

      function getUtcMonth(dateObj = new Date()) {
        return dateObj.toISOString().slice(0, 7);
      }

      function sanitizeText(raw, maxLen = 20) {
        return String(raw || "").replace(/[<>]/g, "").trim().slice(0, maxLen);
      }

      function formatCurrency(num) {
        const n = Number(num) || 0;
        if (n >= 1_000_000_000) return "$" + (n / 1_000_000_000).toFixed(2).replace(/\.00$/, "") + "B";
        if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2).replace(/\.00$/, "") + "M";
        return "$" + n.toLocaleString("en-US");
      }

      function showToast(msg) {
        const el = document.getElementById("toastBanner");
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
      }

      /* ======================================================================
         C. LIVE SOCIAL SERVICE (Firebase REST + Offline Fallback)
         ====================================================================== */
      const LiveSocialService = {
        isOnlineConfigured() {
          return Boolean(
            SOCIAL_LOYALTY_CONFIG.FIREBASE_DB_URL &&
            /^https:\/\/.+firebaseio\.com$/i.test(SOCIAL_LOYALTY_CONFIG.FIREBASE_DB_URL.trim())
          );
        },

        generateCode() {
          const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
          let out = "";
          for (let i = 0; i < SOCIAL_LOYALTY_CONFIG.FRIEND_CODE_LENGTH; i++) {
            out += chars[Math.floor(Math.random() * chars.length)];
          }
          return `${SOCIAL_LOYALTY_CONFIG.FRIEND_CODE_PREFIX}${out}`;
        },

        getState() {
          const st = readJson(SOCIAL_LOYALTY_CONFIG.STORAGE_SOCIAL_KEY, {
            friendCode: "",
            displayName: "Player",
            friends: [],
            cachedLeaderboard: {}
          });
          if (!st.friendCode) {
            st.friendCode = this.generateCode();
            writeJson(SOCIAL_LOYALTY_CONFIG.STORAGE_SOCIAL_KEY, st);
          }
          return st;
        },

        saveState(st) {
          writeJson(SOCIAL_LOYALTY_CONFIG.STORAGE_SOCIAL_KEY, st);
        },

        async request(path, method = "GET", body = null) {
          if (!this.isOnlineConfigured()) return { ok: false, data: null };
          const base = SOCIAL_LOYALTY_CONFIG.FIREBASE_DB_URL.replace(/\/+$/, "");
          try {
            const res = await fetch(`${base}/${path.replace(/^\/+/, "")}.json`, {
              method,
              headers: { "Content-Type": "application/json" },
              body: body !== null ? JSON.stringify(body) : null
            });
            if (!res.ok) return { ok: false, data: null };
            return { ok: true, data: await res.json() };
          } catch {
            return { ok: false, data: null };
          }
        },

        async addFriendByCode(rawInput) {
          const cleaned = String(rawInput || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").trim();
          const code = cleaned.startsWith("PP-") ? cleaned : (cleaned ? `PP-${cleaned}` : "");
          const st = this.getState();

          if (code.length < 6) return { success: false, message: "Enter a valid code like PP-8492." };
          if (code === st.friendCode) return { success: false, message: "That is your own Friend Code." };
          if (!this.isOnlineConfigured()) {
            return { success: false, message: "Friend lookup will go live once Firebase URL is connected after the update." };
          }

          const res = await this.request(`profiles/${code}`, "GET");
          if (!res.ok || !res.data) {
            return { success: false, message: `No player found for ${code}.` };
          }

          const friend = {
            code,
            name: sanitizeText(res.data.name, 20) || code,
            addedAt: Date.now()
          };
          st.friends = [friend, ...st.friends.filter((f) => f.code !== code)].slice(0, SOCIAL_LOYALTY_CONFIG.MAX_FRIENDS_SAVED);
          this.saveState(st);
          return { success: true, friend };
        },

        async submitDailyScore(dateStr, score, streak) {
          const st = this.getState();
          const entry = {
            code: st.friendCode,
            name: st.displayName,
            score: Number(score) || 0,
            streak: Number(streak) || 0,
            updatedAt: Date.now()
          };

          const existing = Array.isArray(st.cachedLeaderboard[dateStr])
            ? st.cachedLeaderboard[dateStr].filter((r) => r.code !== st.friendCode)
            : [];
          existing.push(entry);
          existing.sort((a, b) => b.score - a.score);
          st.cachedLeaderboard[dateStr] = existing.slice(0, SOCIAL_LOYALTY_CONFIG.LEADERBOARD_TOP_LIMIT);
          this.saveState(st);

          await this.request(`profiles/${st.friendCode}`, "PUT", {
            code: st.friendCode,
            name: st.displayName,
            updatedAt: Date.now()
          });
          return this.request(`daily_leaderboard/${dateStr}/${st.friendCode}`, "PUT", entry);
        },

        async fetchDailyLeaderboard(dateStr = getUtcDate()) {
          const st = this.getState();
          const res = await this.request(`daily_leaderboard/${dateStr}`, "GET");
          if (res.ok && res.data && typeof res.data === "object") {
            const rows = Object.values(res.data)
              .filter((r) => r && typeof r.score === "number")
              .sort((a, b) => b.score - a.score)
              .slice(0, SOCIAL_LOYALTY_CONFIG.LEADERBOARD_TOP_LIMIT);
            st.cachedLeaderboard[dateStr] = rows;
            this.saveState(st);
            return { source: "Live Global", entries: rows };
          }
          return { source: "Local Cache", entries: st.cachedLeaderboard[dateStr] || [] };
        }
      };

      /* ======================================================================
         D. LOYALTY TRIAL SYSTEM (15 Active Days -> 3-Day Pro Pass)
         ====================================================================== */
      const LoyaltyTrialSystem = {
        getState() {
          return readJson(SOCIAL_LOYALTY_CONFIG.STORAGE_LOYALTY_KEY, {
            activeDates: [],
            activeUntil: 0,
            grantedMilestones: [],
            selectedTheme: "midnight"
          });
        },

        saveState(st) {
          writeJson(SOCIAL_LOYALTY_CONFIG.STORAGE_LOYALTY_KEY, st);
        },

        recordActiveDay(dateStr = getUtcDate(), currentStreak = 0) {
          const st = this.getState();
          if (!st.activeDates.includes(dateStr)) {
            st.activeDates.push(dateStr);
            st.activeDates = st.activeDates.slice(-90);
          }

          const monthKey = dateStr.slice(0, 7);
          const monthCount = st.activeDates.filter((d) => d.startsWith(monthKey)).length;
          const mMilestone = `month-${monthKey}`;
          const sMilestone = `streak-${SOCIAL_LOYALTY_CONFIG.STREAK_DAYS_TARGET}-${dateStr}`;

          let unlocked = false;
          if (monthCount >= SOCIAL_LOYALTY_CONFIG.MONTHLY_ACTIVE_DAYS_TARGET && !st.grantedMilestones.includes(mMilestone)) {
            st.grantedMilestones.push(mMilestone);
            st.activeUntil = Math.max(Date.now(), st.activeUntil || 0) + SOCIAL_LOYALTY_CONFIG.TRIAL_PASS_DAYS * 86400000;
            unlocked = true;
          } else if (currentStreak >= SOCIAL_LOYALTY_CONFIG.STREAK_DAYS_TARGET && !st.grantedMilestones.includes(sMilestone)) {
            st.grantedMilestones.push(sMilestone);
            st.activeUntil = Math.max(Date.now(), st.activeUntil || 0) + SOCIAL_LOYALTY_CONFIG.TRIAL_PASS_DAYS * 86400000;
            unlocked = true;
          }

          this.saveState(st);
          this.applyCosmetics();
          if (unlocked) {
            showToast("🎉 15-Day Milestone Reached! 3-Day Cosmetic Pro Pass Unlocked!");
          }
          return unlocked;
        },

        getStatus() {
          const st = this.getState();
          const remainingMs = Math.max(0, (st.activeUntil || 0) - Date.now());
          const isProActive = remainingMs > 0;
          const monthPrefix = getUtcMonth();
          const monthlyDaysCount = st.activeDates.filter((d) => d.startsWith(monthPrefix)).length;

          return {
            isProActive,
            daysRemaining: Math.ceil(remainingMs / 86400000),
            monthlyDaysCount,
            monthlyTarget: SOCIAL_LOYALTY_CONFIG.MONTHLY_ACTIVE_DAYS_TARGET,
            selectedTheme: isProActive ? st.selectedTheme : "midnight"
          };
        },

        applyCosmetics() {
          const status = this.getStatus();
          document.documentElement.setAttribute("data-theme", status.selectedTheme || "midnight");
          const shell = document.getElementById("appShell");
          if (status.isProActive) {
            shell.classList.add("pro-animated-borders");
          } else {
            shell.classList.remove("pro-animated-borders");
          }
        },

        recordBias(category, guess, actual) {
          if (!category || !actual || actual <= 0) return;
          const stats = readJson(SOCIAL_LOYALTY_CONFIG.STORAGE_BIAS_KEY, {});
          const row = stats[category] || { count: 0, pctSum: 0 };
          const signedPct = Math.max(-100, Math.min(200, ((guess - actual) / actual) * 100));
          row.count += 1;
          row.pctSum += signedPct;
          stats[category] = row;
          writeJson(SOCIAL_LOYALTY_CONFIG.STORAGE_BIAS_KEY, stats);
        },

        getBiasReport() {
          const stats = readJson(SOCIAL_LOYALTY_CONFIG.STORAGE_BIAS_KEY, {});
          return Object.entries(stats).map(([cat, row]) => {
            const avg = row.count > 0 ? Math.round(row.pctSum / row.count) : 0;
            const label = avg >= 8 ? `Overprices by +${avg}%` : avg <= -8 ? `Underprices by ${avg}%` : "Spot-On (~0%)";
            return { category: cat, rounds: row.count, avg, label };
          });
        }
      };

      /* ======================================================================
         E. WEB AUDIO SOUND EFFECTS & WIKIMEDIA PHOTO LOADER
         ====================================================================== */
      let soundEnabled = true;
      let audioCtx = null;

      function playTone(freq, duration = 0.14, type = "sine") {
        if (!soundEnabled) return;
        try {
          audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = type;
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + duration);
        } catch {}
      }

      const photoCache = {};
      async function loadWikiPhoto(item, imgEl, fallbackEl) {
        const query = encodeURIComponent((item.wiki || item.title).replace(/\s+/g, "_"));
        if (photoCache[query]) {
          imgEl.src = photoCache[query];
          imgEl.style.display = "block";
          fallbackEl.style.display = "none";
          return;
        }
        try {
          const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${query}`);
          if (!res.ok) return;
          const data = await res.json();
          const thumb = data && data.thumbnail && data.thumbnail.source;
          if (thumb) {
            photoCache[query] = thumb;
            imgEl.src = thumb;
            imgEl.style.display = "block";
            fallbackEl.style.display = "none";
          }
        } catch {}
      }

      /* ======================================================================
         F. GAME ENGINE STATE & CONTROLLERS
         ====================================================================== */
      const catalog = Array.isArray(window.PRICEPOINT_CATALOG) ? window.PRICEPOINT_CATALOG : [];

      const gameMeta = readJson(SOCIAL_LOYALTY_CONFIG.STORAGE_GAME_KEY, {
        dailyStreak: 0,
        lastDailyCompleted: "",
        dailyScores: {}
      });

      const state = {
        mode: "classic",       // "classic" | "daily" | "vs"
        category: "All",
        round: 1,
        maxRounds: 5,
        score: 0,
        vsStreak: 0,
        deck: [],
        currentItem: null,
        vsItemA: null,
        vsItemB: null,
        roundAnswered: false,
        lastResult: null
      };

      function getFilteredItems(category = state.category) {
        if (category === "All") return catalog;
        return catalog.filter((item) => item.category === category);
      }

      function seededRandom(seedStr) {
        let h = 2166136261 >>> 0;
        for (let i = 0; i < seedStr.length; i++) {
          h ^= seedStr.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        return function () {
          h += 0x6d2b79f5;
          let t = Math.imul(h ^ (h >>> 15), 1 | h);
          t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function buildDeck(mode, category) {
        if (mode === "daily") {
          const today = getUtcDate();
          const sorted = [...catalog].sort((a, b) => a.title.localeCompare(b.title));
          const rng = seededRandom(`pricepoint-daily-${today}`);
          const picked = [];
          const used = new Set();
          while (picked.length < 5 && used.size < sorted.length) {
            const idx = Math.floor(rng() * sorted.length);
            if (!used.has(idx)) {
              used.add(idx);
              picked.push(sorted[idx]);
            }
          }
          return picked;
        }

        const pool = [...getFilteredItems(category)];
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        return pool;
      }

      function startSession(mode = state.mode, category = state.category) {
        state.mode = mode;
        state.category = mode === "daily" ? "All" : category;
        state.round = 1;
        state.maxRounds = 5;
        state.score = 0;
        state.vsStreak = 0;
        state.roundAnswered = false;
        state.lastResult = null;
        state.deck = buildDeck(state.mode, state.category);

        if (state.deck.length < 2) {
          renderEmptyState();
          return;
        }

        if (state.mode === "vs") {
          state.vsItemA = state.deck[0];
          state.vsItemB = state.deck[1];
        } else {
          state.currentItem = state.deck[0];
        }

        renderCategoryBar();
        renderHud();
        renderStage();
      }

      function calculateAccuracyPoints(guess, actual) {
        if (actual <= 0) return 0;
        const ratio = Math.abs(guess - actual) / actual;
        const accuracy = Math.max(0, 1 - ratio);
        return Math.round(Math.pow(accuracy, 1.35) * 1000);
      }

      function handlePriceGuessSubmit() {
        if (state.roundAnswered) return;
        const inputEl = document.getElementById("guessPriceInput");
        const guess = Number(inputEl && inputEl.value);
        if (!guess || guess <= 0) {
          showToast("Enter a dollar amount greater than $0.");
          return;
        }

        const actual = state.currentItem.price;
        const points = calculateAccuracyPoints(guess, actual);
        state.score += points;
        state.roundAnswered = true;

        LoyaltyTrialSystem.recordBias(state.currentItem.category, guess, actual);

        const diffPct = Math.round(((guess - actual) / actual) * 100);
        const tier = points >= 800 ? "good" : points >= 450 ? "mid" : "bad";
        playTone(points >= 700 ? 660 : points >= 400 ? 440 : 220, 0.18, "triangle");

        state.lastResult = {
          tier,
          points,
          guess,
          actual,
          diffText: diffPct === 0 ? "Exact match!" : diffPct > 0 ? `${diffPct}% too high` : `${Math.abs(diffPct)}% too low`
        };

        renderHud();
        renderStage();
      }

      function handleVsChoice(choice) {
        if (state.roundAnswered) return;
        const a = state.vsItemA.price;
        const b = state.vsItemB.price;
        const isCorrect = choice === "higher" ? b >= a : b <= a;

        state.roundAnswered = true;
        if (isCorrect) {
          state.vsStreak += 1;
          state.score += 250;
          playTone(620, 0.16, "triangle");
          state.lastResult = {
            tier: "good",
            headline: `Correct! ${state.vsItemB.title} costs ${formatCurrency(b)}.`
          };
        } else {
          playTone(190, 0.24, "sawtooth");
          state.lastResult = {
            tier: "bad",
            headline: `Game Over! ${state.vsItemB.title} actually costs ${formatCurrency(b)}. Final Streak: ${state.vsStreak}`
          };
          state.vsStreak = 0;
        }

        renderHud();
        renderStage();
      }

      async function advanceRound() {
        if (state.mode === "vs") {
          const nextIdx = (state.round + 1) % state.deck.length;
          state.round += 1;
          state.vsItemA = state.vsItemB;
          state.vsItemB = state.deck[nextIdx];
          state.roundAnswered = false;
          state.lastResult = null;
          renderHud();
          renderStage();
          return;
        }

        if (state.round >= state.maxRounds) {
          const today = getUtcDate();
          if (state.mode === "daily") {
            if (gameMeta.lastDailyCompleted !== today) {
              const yesterday = getUtcDate(new Date(Date.now() - 86400000));
              gameMeta.dailyStreak = gameMeta.lastDailyCompleted === yesterday ? gameMeta.dailyStreak + 1 : 1;
              gameMeta.lastDailyCompleted = today;
            }
            gameMeta.dailyScores[today] = Math.max(gameMeta.dailyScores[today] || 0, state.score);
            writeJson(SOCIAL_LOYALTY_CONFIG.STORAGE_GAME_KEY, gameMeta);
            await LiveSocialService.submitDailyScore(today, gameMeta.dailyScores[today], gameMeta.dailyStreak);
          }

          LoyaltyTrialSystem.recordActiveDay(today, gameMeta.dailyStreak);
          renderSessionComplete();
          return;
        }

        state.round += 1;
        state.currentItem = state.deck[state.round - 1];
        state.roundAnswered = false;
        state.lastResult = null;
        renderHud();
        renderStage();
      }

      /* ======================================================================
         G. UI RENDERING FUNCTIONS
         ====================================================================== */
      function renderCategoryBar() {
        const bar = document.getElementById("categoryBar");
        document.getElementById("catalogCountLabel").textContent =
          `${catalog.length.toLocaleString()} Unique Items Loaded across ${SOCIAL_LOYALTY_CONFIG.CATEGORIES_10.length} Categories`;

        const allCategories = ["All", ...SOCIAL_LOYALTY_CONFIG.CATEGORIES_10];
        bar.innerHTML = "";

        allCategories.forEach((cat) => {
          const count = cat === "All" ? catalog.length : catalog.filter((i) => i.category === cat).length;
          const btn = document.createElement("button");
          btn.className = `cat-chip ${state.category === cat ? "active" : ""}`;
          btn.textContent = `${cat} (${count})`;
          btn.disabled = state.mode === "daily" || count < 2;
          btn.onclick = () => startSession(state.mode, cat);
          bar.appendChild(btn);
        });
      }

      function renderHud() {
        document.getElementById("hudRound").textContent =
          state.mode === "vs" ? `Streak ${state.vsStreak}` : `${state.round} / ${state.maxRounds}`;
        document.getElementById("hudScore").textContent = state.score.toLocaleString();
        document.getElementById("hudStreak").textContent = `${gameMeta.dailyStreak}🔥`;
      }

      function renderEmptyState() {
        document.getElementById("stageCard").innerHTML = `
          <div style="text-align:center; padding:24px;">
            <h3>No items loaded for this category yet</h3>
            <p style="color:var(--text-muted); margin-top:6px;">
              Make sure <code>items-catalog.js</code> is in the same folder as <code>index.html</code>, or select a category that already has items loaded.
            </p>
          </div>
        `;
      }

      function renderStage() {
        const stage = document.getElementById("stageCard");

        if (state.mode === "vs") {
          const a = state.vsItemA;
          const b = state.vsItemB;
          stage.innerHTML = `
            <div class="vs-grid">
              <div class="vs-card">
                <div class="photo-box">
                  <img id="vsImgA" alt="${a.title}" style="display:none;" />
                  <div id="vsFbA" class="photo-fallback">${a.category}</div>
                </div>
                <span class="cat-badge">${a.category}</span>
                <div class="item-title" style="font-size:1.2rem;">${a.title}</div>
                <div class="vs-price-tag">${formatCurrency(a.price)}</div>
              </div>

              <div class="vs-divider">VS</div>

              <div class="vs-card">
                <div class="photo-box">
                  <img id="vsImgB" alt="${b.title}" style="display:none;" />
                  <div id="vsFbB" class="photo-fallback">${b.category}</div>
                </div>
                <span class="cat-badge">${b.category}</span>
                <div class="item-title" style="font-size:1.2rem;">${b.title}</div>
                ${
                  state.roundAnswered
                    ? `<div class="vs-price-tag">${formatCurrency(b.price)}</div>`
                    : `<div style="display:flex; gap:8px; margin-top:auto;">
                        <button id="btnVsHigher" class="primary" style="flex:1;">▲ Higher</button>
                        <button id="btnVsLower" style="flex:1;">▼ Lower</button>
                      </div>`
                }
              </div>
            </div>
            ${
              state.roundAnswered
                ? `<div class="result-banner ${state.lastResult.tier}">
                    <strong>${state.lastResult.headline}</strong>
                    <button id="btnNextRound" class="primary">Next Matchup →</button>
                  </div>`
                : ""
            }
          `;
          loadWikiPhoto(a, document.getElementById("vsImgA"), document.getElementById("vsFbA"));
          loadWikiPhoto(b, document.getElementById("vsImgB"), document.getElementById("vsFbB"));

          if (!state.roundAnswered) {
            document.getElementById("btnVsHigher").onclick = () => handleVsChoice("higher");
            document.getElementById("btnVsLower").onclick = () => handleVsChoice("lower");
          } else {
            document.getElementById("btnNextRound").onclick = advanceRound;
          }
          return;
        }

        const item = state.currentItem;
        stage.innerHTML = `
          <div class="item-showcase">
            <div class="photo-box">
              <img id="itemPhotoImg" alt="${item.title}" style="display:none;" />
              <div id="itemPhotoFallback" class="photo-fallback">${item.category}</div>
            </div>

            <div class="item-meta">
              <span class="cat-badge">${item.category}</span>
              <h2 class="item-title">${item.title}</h2>
              <p style="color:var(--text-muted); font-size:0.9rem;">
                Estimate the real-world retail / launch price in USD:
              </p>

              ${
                !state.roundAnswered
                  ? `<div class="guess-controls">
                      <div class="price-input-wrap">
                        <span>$</span>
                        <input type="number" id="guessPriceInput" min="1" step="any" placeholder="Enter price..." />
                      </div>
                      <button id="btnSubmitGuess" class="primary">Lock In Guess</button>
                    </div>`
                  : ""
              }
            </div>
          </div>

          ${
            state.roundAnswered
              ? `<div class="result-banner ${state.lastResult.tier}">
                  <div>
                    <div style="font-weight:800; font-size:1.05rem;">
                      Actual Price: ${formatCurrency(state.lastResult.actual)} • +${state.lastResult.points} pts
                    </div>
                    <div style="font-size:0.86rem; color:var(--text-muted);">
                      Your guess: ${formatCurrency(state.lastResult.guess)} (${state.lastResult.diffText})
                    </div>
                  </div>
                  <button id="btnNextRound" class="primary">
                    ${state.round >= state.maxRounds ? "Finish Game →" : "Next Item →"}
                  </button>
                </div>`
              : ""
          }
        `;

        loadWikiPhoto(item, document.getElementById("itemPhotoImg"), document.getElementById("itemPhotoFallback"));

        if (!state.roundAnswered) {
          const inputEl = document.getElementById("guessPriceInput");
          inputEl.focus();
          inputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter") handlePriceGuessSubmit();
          });
          document.getElementById("btnSubmitGuess").onclick = handlePriceGuessSubmit;
        } else {
          document.getElementById("btnNextRound").onclick = advanceRound;
        }
      }

      function renderSessionComplete() {
        const stage = document.getElementById("stageCard");
        const status = LoyaltyTrialSystem.getStatus();
        stage.innerHTML = `
          <div style="text-align:center; padding:18px; display:flex; flex-direction:column; gap:12px; align-items:center;">
            <span class="cat-badge">${state.mode === "daily" ? "Daily Challenge Complete" : "5-Round Session Complete"}</span>
            <h2 style="font-size:1.8rem;">Final Score: ${state.score.toLocaleString()} / 5,000</h2>
            <p style="color:var(--text-muted); max-width:480px;">
              Monthly Pro Pass Progress: <strong>${status.monthlyDaysCount} / ${status.monthlyTarget} active days</strong> this month.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:6px;">
              <button id="btnPlayAgain" class="primary">Play Again</button>
              <button id="btnViewBoardAfter">🏆 View Leaderboard</button>
            </div>
          </div>
        `;
        document.getElementById("btnPlayAgain").onclick = () => startSession(state.mode === "daily" ? "classic" : state.mode, state.category);
        document.getElementById("btnViewBoardAfter").onclick = openSocialModal;
      }

      /* ======================================================================
         H. MODAL CONTROLLERS (Social & Loyalty UI)
         ====================================================================== */
      async function openSocialModal() {
        const st = LiveSocialService.getState();
        document.getElementById("myFriendCodeText").textContent = st.friendCode;
        document.getElementById("inputDisplayName").value = st.displayName;

        const friendsContainer = document.getElementById("friendsListContainer");
        friendsContainer.innerHTML = st.friends.length
          ? st.friends.map((f) => `<div class="leaderboard-row"><span><strong>${f.name}</strong> (${f.code})</span><span>Friend</span></div>`).join("")
          : `<div style="font-size:0.82rem; color:var(--text-muted);">No friends saved yet.</div>`;

        const board = await LiveSocialService.fetchDailyLeaderboard(getUtcDate());
        document.getElementById("leaderboardSourceBadge").textContent = board.source;
        const boardEl = document.getElementById("leaderboardList");
        boardEl.innerHTML = board.entries.length
          ? board.entries.map((row, i) => `
              <div class="leaderboard-row">
                <span>#${i + 1} <strong>${row.name}</strong> <small style="color:var(--text-muted);">(${row.code})</small></span>
                <strong>${Number(row.score).toLocaleString()} pts</strong>
              </div>
            `).join("")
          : `<div style="font-size:0.82rem; color:var(--text-muted);">Complete today's Daily Challenge to post your score!</div>`;

        document.getElementById("socialModal").classList.add("open");
      }

      function openLoyaltyModal() {
        const status = LoyaltyTrialSystem.getStatus();
        const pct = Math.min(100, Math.round((status.monthlyDaysCount / status.monthlyTarget) * 100));

        document.getElementById("loyaltyStatusHeadline").textContent = status.isProActive
          ? `Status: ⭐ PRO PASS ACTIVE (${status.daysRemaining}d left)`
          : "Status: Standard Member";
        document.getElementById("loyaltyDaysCounter").textContent =
          `${status.monthlyDaysCount} / ${status.monthlyTarget} Active Days`;
        document.getElementById("loyaltyProgressFill").style.width = `${pct}%`;

        document.querySelectorAll(".perk-lock-badge").forEach((el) => {
          el.textContent = status.isProActive ? "✅ Unlocked" : "🔒 Unlocks at 15 Days";
          el.style.color = status.isProActive ? "var(--success)" : "var(--text-muted)";
        });

        document.querySelectorAll("[data-set-theme]").forEach((btn) => {
          const needsPro = btn.getAttribute("data-pro-required") === "true";
          btn.disabled = needsPro && !status.isProActive;
        });

        const biasEl = document.getElementById("biasAnalyzerContent");
        if (!status.isProActive) {
          biasEl.textContent = "Play on 15 days this month to unlock your personalized overpricing/underpricing breakdown across all 10 categories.";
        } else {
          const report = LoyaltyTrialSystem.getBiasReport();
          biasEl.innerHTML = report.length
            ? report.map((r) => `<div class="leaderboard-row" style="margin-top:6px;"><span><strong>${r.category}</strong> (${r.rounds} rounds)</span><span>${r.label}</span></div>`).join("")
            : "Play a few rounds while your Pro Pass is active to generate your category bias report!";
        }

        document.getElementById("loyaltyModal").classList.add("open");
      }

      /* ======================================================================
         I. EVENT LISTENERS & STARTUP
         ====================================================================== */
      document.querySelectorAll(".mode-tab").forEach((btn) => {
        btn.onclick = () => {
          document.querySelectorAll(".mode-tab").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          startSession(btn.getAttribute("data-mode"), state.category);
        };
      });

      document.getElementById("btnOpenSocial").onclick = openSocialModal;
      document.getElementById("btnOpenLoyalty").onclick = openLoyaltyModal;

      document.getElementById("btnToggleSound").onclick = (e) => {
        soundEnabled = !soundEnabled;
        e.target.textContent = soundEnabled ? "🔊 Sound: On" : "🔇 Sound: Off";
      };

      document.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.onclick = () => {
          document.getElementById(btn.getAttribute("data-close-modal")).classList.remove("open");
        };
      });

      document.getElementById("btnCopyFriendCode").onclick = () => {
        const code = LiveSocialService.getState().friendCode;
        navigator.clipboard?.writeText(code);
        showToast(`Copied Friend Code: ${code}`);
      };

      document.getElementById("btnSaveProfile").onclick = () => {
        const st = LiveSocialService.getState();
        st.displayName = sanitizeText(document.getElementById("inputDisplayName").value, 20) || "Player";
        LiveSocialService.saveState(st);
        showToast("Display name saved!");
      };

      document.getElementById("btnAddFriend").onclick = async () => {
        const raw = document.getElementById("inputAddFriendCode").value;
        const res = await LiveSocialService.addFriendByCode(raw);
        document.getElementById("friendStatusMsg").textContent = res.message || `Added ${res.friend.name}!`;
        if (res.success) openSocialModal();
      };

      document.querySelectorAll("[data-set-theme]").forEach((btn) => {
        btn.onclick = () => {
          const theme = btn.getAttribute("data-set-theme");
          const st = LoyaltyTrialSystem.getState();
          st.selectedTheme = theme;
          LoyaltyTrialSystem.saveState(st);
          LoyaltyTrialSystem.applyCosmetics();
          showToast(`Theme switched to ${theme}`);
        };
      });

      LoyaltyTrialSystem.applyCosmetics();
      startSession("classic", "All");
    })();
  </script>
</body>
</html>

/* ============================================================================
   PRICEPOINT ITEM CATALOG (Modular 100-Item Batches)
   Paste each new 100-item batch at the bottom of this file.
   ============================================================================ */
window.PRICEPOINT_CATALOG = window.PRICEPOINT_CATALOG || [];

/* ----------------------------------------------------------------------------
   BATCH 1 OF 10: TECH (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Smartphones
  { title: "Apple iPhone 16 Pro Max (256GB)", price: 1199, category: "Tech", wiki: "IPhone 16 Pro" },
  { title: "Samsung Galaxy S24 Ultra (256GB)", price: 1299, category: "Tech", wiki: "Samsung Galaxy S24" },
  { title: "Google Pixel 9 Pro (128GB)", price: 999, category: "Tech", wiki: "Pixel 9" },
  { title: "OnePlus 12 (256GB)", price: 799, category: "Tech", wiki: "OnePlus 12" },
  { title: "Apple iPhone SE (3rd Gen)", price: 429, category: "Tech", wiki: "IPhone SE (3rd generation)" },
  { title: "Samsung Galaxy Z Fold 6", price: 1899, category: "Tech", wiki: "Samsung Galaxy Z Fold 6" },
  { title: "Samsung Galaxy Z Flip 6", price: 1099, category: "Tech", wiki: "Samsung Galaxy Z Flip 6" },
  { title: "Motorola Razr+ (2024)", price: 999, category: "Tech", wiki: "Motorola Razr (2020)" },
  { title: "Nothing Phone (2)", price: 599, category: "Tech", wiki: "Nothing Phone 2" },
  { title: "Fairphone 5", price: 750, category: "Tech", wiki: "Fairphone 5" },

  // 11 - 20: Laptops & Desktops
  { title: "Apple MacBook Air 13-inch (M3)", price: 1099, category: "Tech", wiki: "MacBook Air" },
  { title: "Apple MacBook Pro 16-inch (M3 Max)", price: 3499, category: "Tech", wiki: "MacBook Pro" },
  { title: "Dell XPS 13 Laptop", price: 1299, category: "Tech", wiki: "Dell XPS" },
  { title: "Lenovo ThinkPad X1 Carbon Gen 12", price: 1799, category: "Tech", wiki: "ThinkPad X1 series" },
  { title: "ASUS ROG Zephyrus G14 Gaming Laptop", price: 1599, category: "Tech", wiki: "Republic of Gamers" },
  { title: "Microsoft Surface Laptop 7", price: 999, category: "Tech", wiki: "Surface Laptop" },
  { title: "Apple Mac Studio (M2 Max)", price: 1999, category: "Tech", wiki: "Mac Studio" },
  { title: "Apple Mac Mini (M2)", price: 599, category: "Tech", wiki: "Mac Mini" },
  { title: "Apple iMac 24-inch (M3)", price: 1299, category: "Tech", wiki: "IMac" },
  { title: "Framework Laptop 13 DIY Edition", price: 849, category: "Tech", wiki: "Framework Computer" },

  // 21 - 30: Tablets & E-Readers
  { title: "Apple iPad Pro 13-inch (M4)", price: 1299, category: "Tech", wiki: "IPad Pro" },
  { title: "Apple iPad Air 11-inch (M2)", price: 599, category: "Tech", wiki: "IPad Air" },
  { title: "Apple iPad Mini (6th Gen)", price: 499, category: "Tech", wiki: "IPad Mini" },
  { title: "Samsung Galaxy Tab S9 Ultra", price: 1199, category: "Tech", wiki: "Samsung Galaxy Tab S9" },
  { title: "Amazon Kindle Paperwhite (16GB)", price: 159, category: "Tech", wiki: "Amazon Kindle" },
  { title: "Amazon Kindle Scribe", price: 339, category: "Tech", wiki: "Amazon Kindle" },
  { title: "reMarkable 2 Paper Tablet", price: 399, category: "Tech", wiki: "Remarkable (tablet)" },
  { title: "Kobo Libra Colour E-Reader", price: 219, category: "Tech", wiki: "Kobo eReader" },
  { title: "Microsoft Surface Pro 11", price: 999, category: "Tech", wiki: "Microsoft Surface Pro" },
  { title: "Lenovo Tab P12", price: 349, category: "Tech", wiki: "Lenovo" },

  // 31 - 40: Gaming Consoles & Handhelds
  { title: "Sony PlayStation 5 Disc Edition", price: 499, category: "Tech", wiki: "PlayStation 5" },
  { title: "Sony PlayStation 5 Pro", price: 699, category: "Tech", wiki: "PlayStation 5" },
  { title: "Microsoft Xbox Series X", price: 499, category: "Tech", wiki: "Xbox Series X and Series S" },
  { title: "Microsoft Xbox Series S", price: 299, category: "Tech", wiki: "Xbox Series X and Series S" },
  { title: "Nintendo Switch OLED Model", price: 349, category: "Tech", wiki: "Nintendo Switch" },
  { title: "Nintendo Switch Lite", price: 199, category: "Tech", wiki: "Nintendo Switch Lite" },
  { title: "Valve Steam Deck OLED (512GB)", price: 549, category: "Tech", wiki: "Steam Deck" },
  { title: "ASUS ROG Ally X Handheld", price: 799, category: "Tech", wiki: "Asus ROG Ally" },
  { title: "Lenovo Legion Go Handheld", price: 699, category: "Tech", wiki: "Lenovo Legion Go" },
  { title: "Analogue Pocket Handheld", price: 219, category: "Tech", wiki: "Analogue Pocket" },

  // 41 - 50: Audio, Headphones & Speakers
  { title: "Apple AirPods Pro (2nd Gen)", price: 249, category: "Tech", wiki: "AirPods Pro" },
  { title: "Apple AirPods Max", price: 549, category: "Tech", wiki: "AirPods Max" },
  { title: "Sony WH-1000XM5 Wireless Headphones", price: 399, category: "Tech", wiki: "Sony WH-1000XM5" },
  { title: "Bose QuietComfort Ultra Headphones", price: 429, category: "Tech", wiki: "Bose QuietComfort" },
  { title: "Sennheiser Momentum 4 Wireless", price: 379, category: "Tech", wiki: "Sennheiser" },
  { title: "Sonos Arc Soundbar", price: 899, category: "Tech", wiki: "Sonos" },
  { title: "Sonos Era 100 Smart Speaker", price: 249, category: "Tech", wiki: "Sonos" },
  { title: "JBL Flip 6 Portable Speaker", price: 129, category: "Tech", wiki: "JBL" },
  { title: "Teenage Engineering OP-1 Field Synthesizer", price: 1999, category: "Tech", wiki: "Teenage Engineering OP-1" },
  { title: "Shure SM7B Dynamic Microphone", price: 399, category: "Tech", wiki: "Shure SM7B" },

  // 51 - 60: Cameras & Drones
  { title: "Sony Alpha a7 IV Mirrorless Camera", price: 2499, category: "Tech", wiki: "Sony Alpha 7 IV" },
  { title: "Canon EOS R5 Mirrorless Camera", price: 3899, category: "Tech", wiki: "Canon EOS R5" },
  { title: "Fujifilm X100VI Digital Camera", price: 1599, category: "Tech", wiki: "Fujifilm X100" },
  { title: "Nikon Z8 Mirrorless Camera", price: 3999, category: "Tech", wiki: "Nikon Z8" },
  { title: "Leica Q3 Full-Frame Camera", price: 5995, category: "Tech", wiki: "Leica Q" },
  { title: "GoPro HERO13 Black Action Camera", price: 399, category: "Tech", wiki: "GoPro" },
  { title: "DJI Osmo Pocket 3 Gimbal Camera", price: 519, category: "Tech", wiki: "DJI" },
  { title: "DJI Mini 4 Pro Drone", price: 759, category: "Tech", wiki: "DJI" },
  { title: "DJI Mavic 3 Pro Drone", price: 2199, category: "Tech", wiki: "DJI Mavic" },
  { title: "Insta360 X4 8K 360 Camera", price: 499, category: "Tech", wiki: "Insta360" },

  // 61 - 70: Wearables & VR/AR Headsets
  { title: "Apple Watch Series 10 (42mm)", price: 399, category: "Tech", wiki: "Apple Watch" },
  { title: "Apple Watch Ultra 2", price: 799, category: "Tech", wiki: "Apple Watch Ultra" },
  { title: "Samsung Galaxy Watch Ultra", price: 649, category: "Tech", wiki: "Samsung Galaxy Watch series" },
  { title: "Garmin Fenix 8 Multisport Watch", price: 999, category: "Tech", wiki: "Garmin Fenix" },
  { title: "Oura Ring Gen 3", price: 299, category: "Tech", wiki: "Oura Health" },
  { title: "Whoop 4.0 Fitness Band (12-Month)", price: 239, category: "Tech", wiki: "Whoop (company)" },
  { title: "Meta Ray-Ban Smart Glasses", price: 299, category: "Tech", wiki: "Ray-Ban Meta" },
  { title: "Apple Vision Pro (256GB)", price: 3499, category: "Tech", wiki: "Apple Vision Pro" },
  { title: "Meta Quest 3 (512GB)", price: 499, category: "Tech", wiki: "Meta Quest 3" },
  { title: "Sony PlayStation VR2", price: 549, category: "Tech", wiki: "PlayStation VR2" },

  // 71 - 80: PC Components & Displays
  { title: "NVIDIA GeForce RTX 4090 GPU", price: 1599, category: "Tech", wiki: "GeForce RTX 40 series" },
  { title: "NVIDIA GeForce RTX 4070 Super GPU", price: 599, category: "Tech", wiki: "GeForce RTX 40 series" },
  { title: "AMD Ryzen 9 7950X3D Processor", price: 699, category: "Tech", wiki: "Ryzen" },
  { title: "Intel Core i9-14900K Processor", price: 589, category: "Tech", wiki: "Raptor Lake" },
  { title: "Samsung Odyssey G9 49-inch Curved Monitor", price: 1299, category: "Tech", wiki: "Samsung Electronics" },
  { title: "Apple Studio Display 27-inch 5K", price: 1599, category: "Tech", wiki: "Apple Studio Display" },
  { title: "LG C4 42-inch 4K OLED TV", price: 1399, category: "Tech", wiki: "OLED" },
  { title: "Samsung 990 PRO 2TB NVMe SSD", price: 169, category: "Tech", wiki: "Solid-state drive" },
  { title: "Raspberry Pi 5 (8GB RAM)", price: 80, category: "Tech", wiki: "Raspberry Pi" },
  { title: "Flipper Zero Multi-Tool Device", price: 169, category: "Tech", wiki: "Flipper Zero" },

  // 81 - 90: Smart Home, Networking & Accessories
  { title: "Dyson V15 Detect Cordless Vacuum", price: 749, category: "Tech", wiki: "Dyson (company)" },
  { title: "Dyson Supersonic Hair Dryer", price: 429, category: "Tech", wiki: "Dyson (company)" },
  { title: "Roborock S8 MaxV Ultra Robot Vacuum", price: 1799, category: "Tech", wiki: "Roborock" },
  { title: "Philips Hue Play Gradient Lightstrip (65\")", price: 299, category: "Tech", wiki: "Philips Hue" },
  { title: "Google Nest Learning Thermostat (4th Gen)", price: 279, category: "Tech", wiki: "Nest Thermostat" },
  { title: "Starlink Standard Satellite Kit", price: 349, category: "Tech", wiki: "Starlink" },
  { title: "Ubiquiti UniFi Dream Machine Pro", price: 379, category: "Tech", wiki: "Ubiquiti" },
  { title: "Logitech MX Master 3S Wireless Mouse", price: 99, category: "Tech", wiki: "Logitech" },
  { title: "Keychron Q1 Pro Mechanical Keyboard", price: 199, category: "Tech", wiki: "Mechanical keyboard" },
  { title: "Elgato Stream Deck MK.2", price: 149, category: "Tech", wiki: "Elgato" },

  // 91 - 100: Creator Gear, 3D Printers & Peripherals
  { title: "Wacom Cintiq 16 Drawing Tablet", price: 649, category: "Tech", wiki: "Wacom" },
  { title: "Bambu Lab P1S 3D Printer", price: 699, category: "Tech", wiki: "3D printing" },
  { title: "Prusa MK4S 3D Printer Kit", price: 799, category: "Tech", wiki: "Prusa Research" },
  { title: "Synology DiskStation DS923+ NAS", price: 599, category: "Tech", wiki: "Synology" },
  { title: "Anker Prime 27,650mAh Power Bank", price: 179, category: "Tech", wiki: "Anker Innovations" },
  { title: "Yubico YubiKey 5C NFC Security Key", price: 55, category: "Tech", wiki: "YubiKey" },
  { title: "Apple AirTag (4-Pack)", price: 99, category: "Tech", wiki: "AirTag" },
  { title: "Sonos Ace Wireless Headphones", price: 449, category: "Tech", wiki: "Sonos" },
  { title: "Bose SoundLink Max Portable Speaker", price: 399, category: "Tech", wiki: "Bose Corporation" },
  { title: "Analogue 3D Retro Console", price: 249, category: "Tech", wiki: "Analogue (company)" }
);

/* ----------------------------------------------------------------------------
   BATCH 2 OF 10: CARS (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Everyday Sedans & Hatchbacks
  { title: "Toyota Corolla LE", price: 22050, category: "Cars", wiki: "Toyota Corolla" },
  { title: "Honda Civic Sport", price: 25550, category: "Cars", wiki: "Honda Civic" },
  { title: "Toyota Camry SE", price: 28400, category: "Cars", wiki: "Toyota Camry" },
  { title: "Honda Accord EX", price: 29910, category: "Cars", wiki: "Honda Accord" },
  { title: "Mazda3 Sedan", price: 24170, category: "Cars", wiki: "Mazda3" },
  { title: "Hyundai Elantra SEL", price: 23625, category: "Cars", wiki: "Hyundai Elantra" },
  { title: "Kia K5 GT-Line", price: 27990, category: "Cars", wiki: "Kia K5" },
  { title: "Subaru Impreza", price: 22995, category: "Cars", wiki: "Subaru Impreza" },
  { title: "Volkswagen Golf GTI", price: 31965, category: "Cars", wiki: "Volkswagen Golf GTI" },
  { title: "Nissan Versa S", price: 16680, category: "Cars", wiki: "Nissan Versa" },

  // 11 - 20: Compact & Midsize SUVs
  { title: "Toyota RAV4 XLE", price: 30185, category: "Cars", wiki: "Toyota RAV4" },
  { title: "Honda CR-V EX", price: 32010, category: "Cars", wiki: "Honda CR-V" },
  { title: "Mazda CX-5", price: 29300, category: "Cars", wiki: "Mazda CX-5" },
  { title: "Subaru Outback Premium", price: 31195, category: "Cars", wiki: "Subaru Outback" },
  { title: "Subaru Forester", price: 29695, category: "Cars", wiki: "Subaru Forester" },
  { title: "Hyundai Tucson SEL", price: 29750, category: "Cars", wiki: "Hyundai Tucson" },
  { title: "Kia Sportage EX", price: 29090, category: "Cars", wiki: "Kia Sportage" },
  { title: "Ford Bronco Sport", price: 29795, category: "Cars", wiki: "Ford Bronco Sport" },
  { title: "Jeep Compass Latitude", price: 28400, category: "Cars", wiki: "Jeep Compass" },
  { title: "Nissan Rogue SV", price: 30090, category: "Cars", wiki: "Nissan Rogue" },

  // 21 - 30: Full-Size SUVs & Minivans
  { title: "Toyota Highlander XLE", price: 42420, category: "Cars", wiki: "Toyota Highlander" },
  { title: "Kia Telluride SX", price: 45790, category: "Cars", wiki: "Kia Telluride" },
  { title: "Hyundai Palisade Calligraphy", price: 50100, category: "Cars", wiki: "Hyundai Palisade" },
  { title: "Honda Pilot Touring", price: 46900, category: "Cars", wiki: "Honda Pilot" },
  { title: "Ford Explorer ST", price: 55505, category: "Cars", wiki: "Ford Explorer" },
  { title: "Chevrolet Tahoe Z71", price: 66300, category: "Cars", wiki: "Chevrolet Tahoe" },
  { title: "GMC Yukon Denali", price: 79500, category: "Cars", wiki: "GMC Yukon" },
  { title: "Toyota 4Runner TRD Pro", price: 55170, category: "Cars", wiki: "Toyota 4Runner" },
  { title: "Honda Odyssey Touring", price: 45500, category: "Cars", wiki: "Honda Odyssey" },
  { title: "Toyota Sienna Platinum", price: 53145, category: "Cars", wiki: "Toyota Sienna" },

  // 31 - 40: Pickup Trucks & Off-Roaders
  { title: "Ford F-150 XLT", price: 47620, category: "Cars", wiki: "Ford F-Series" },
  { title: "Ford F-150 Raptor", price: 78330, category: "Cars", wiki: "Ford Raptor" },
  { title: "Chevrolet Silverado 1500 LT", price: 48000, category: "Cars", wiki: "Chevrolet Silverado" },
  { title: "Ram 1500 TRX", price: 96585, category: "Cars", wiki: "Ram 1500" },
  { title: "Toyota Tacoma TRD Off-Road", price: 41800, category: "Cars", wiki: "Toyota Tacoma" },
  { title: "Toyota Tundra Capstone", price: 78845, category: "Cars", wiki: "Toyota Tundra" },
  { title: "Jeep Wrangler Rubicon", price: 46995, category: "Cars", wiki: "Jeep Wrangler" },
  { title: "Ford Bronco Badlands", price: 50095, category: "Cars", wiki: "Ford Bronco" },
  { title: "GMC Hummer EV Pickup", price: 98845, category: "Cars", wiki: "GMC Hummer EV" },
  { title: "Ford Maverick XL", price: 23920, category: "Cars", wiki: "Ford Maverick (2022)" },

  // 41 - 50: Electric Vehicles (EVs)
  { title: "Tesla Model 3 Long Range", price: 47490, category: "Cars", wiki: "Tesla Model 3" },
  { title: "Tesla Model Y Performance", price: 51490, category: "Cars", wiki: "Tesla Model Y" },
  { title: "Tesla Model S Plaid", price: 89990, category: "Cars", wiki: "Tesla Model S" },
  { title: "Tesla Model X Plaid", price: 94990, category: "Cars", wiki: "Tesla Model X" },
  { title: "Tesla Cybertruck Cyberbeast", price: 99990, category: "Cars", wiki: "Tesla Cybertruck" },
  { title: "Rivian R1T Adventure", price: 73000, category: "Cars", wiki: "Rivian R1T" },
  { title: "Rivian R1S Adventure", price: 78000, category: "Cars", wiki: "Rivian R1S" },
  { title: "Ford Mustang Mach-E GT", price: 53995, category: "Cars", wiki: "Ford Mustang Mach-E" },
  { title: "Hyundai Ioniq 5 Limited", price: 53500, category: "Cars", wiki: "Hyundai Ioniq 5" },
  { title: "Lucid Air Sapphire", price: 249000, category: "Cars", wiki: "Lucid Air" },

  // 51 - 60: Sports Cars & Muscle Cars
  { title: "Ford Mustang Dark Horse", price: 60635, category: "Cars", wiki: "Ford Mustang" },
  { title: "Chevrolet Camaro ZL1", price: 72100, category: "Cars", wiki: "Chevrolet Camaro" },
  { title: "Dodge Challenger SRT Demon 170", price: 96666, category: "Cars", wiki: "Dodge Challenger" },
  { title: "Chevrolet Corvette Stingray", price: 68300, category: "Cars", wiki: "Chevrolet Corvette (C8)" },
  { title: "Chevrolet Corvette Z06", price: 112700, category: "Cars", wiki: "Chevrolet Corvette (C8)" },
  { title: "Toyota GR Supra 3.0", price: 55400, category: "Cars", wiki: "Toyota Supra" },
  { title: "Mazda MX-5 Miata Club", price: 32485, category: "Cars", wiki: "Mazda MX-5" },
  { title: "Subaru WRX", price: 32735, category: "Cars", wiki: "Subaru WRX" },
  { title: "Honda Civic Type R", price: 44795, category: "Cars", wiki: "Honda Civic Type R" },
  { title: "Nissan Z Nismo", price: 65750, category: "Cars", wiki: "Nissan Z (RZ34)" },

  // 61 - 70: Luxury Sedans & Grand Tourers
  { title: "BMW 330i Sedan", price: 44500, category: "Cars", wiki: "BMW 3 Series" },
  { title: "BMW M3 Competition", price: 80200, category: "Cars", wiki: "BMW M3" },
  { title: "Mercedes-Benz C 300 Sedan", price: 46950, category: "Cars", wiki: "Mercedes-Benz C-Class" },
  { title: "Mercedes-Benz S 580 Sedan", price: 128150, category: "Cars", wiki: "Mercedes-Benz S-Class" },
  { title: "Audi RS 6 Avant", price: 125800, category: "Cars", wiki: "Audi RS 6" },
  { title: "Porsche 911 Carrera", price: 114400, category: "Cars", wiki: "Porsche 911" },
  { title: "Porsche 911 GT3 RS", price: 241300, category: "Cars", wiki: "Porsche 911 GT3" },
  { title: "Porsche Taycan Turbo S", price: 209000, category: "Cars", wiki: "Porsche Taycan" },
  { title: "Lexus LC 500 Coupe", price: 99800, category: "Cars", wiki: "Lexus LC" },
  { title: "Bentley Continental GT", price: 245000, category: "Cars", wiki: "Bentley Continental GT" },

  // 71 - 80: Luxury SUVs
  { title: "Mercedes-Benz G 550", price: 143000, category: "Cars", wiki: "Mercedes-Benz G-Class" },
  { title: "Mercedes-AMG G 63", price: 183000, category: "Cars", wiki: "Mercedes-Benz G-Class" },
  { title: "Land Rover Range Rover Autobiography", price: 166400, category: "Cars", wiki: "Range Rover" },
  { title: "Porsche Cayenne Turbo GT", price: 196300, category: "Cars", wiki: "Porsche Cayenne" },
  { title: "BMW X5 M Competition", price: 122300, category: "Cars", wiki: "BMW X5" },
  { title: "Cadillac Escalade-V", price: 152295, category: "Cars", wiki: "Cadillac Escalade" },
  { title: "Lamborghini Urus Performante", price: 269885, category: "Cars", wiki: "Lamborghini Urus" },
  { title: "Aston Martin DBX707", price: 242000, category: "Cars", wiki: "Aston Martin DBX" },
  { title: "Rolls-Royce Cullinan", price: 391750, category: "Cars", wiki: "Rolls-Royce Cullinan" },
  { title: "Ferrari Purosangue", price: 398350, category: "Cars", wiki: "Ferrari Purosangue" },

  // 81 - 90: Supercars
  { title: "Lamborghini Huracan Tecnica", price: 249865, category: "Cars", wiki: "Lamborghini Huracán" },
  { title: "Lamborghini Revuelto", price: 608358, category: "Cars", wiki: "Lamborghini Revuelto" },
  { title: "Ferrari 296 GTB", price: 342205, category: "Cars", wiki: "Ferrari 296 GTB" },
  { title: "Ferrari SF90 Stradale", price: 524815, category: "Cars", wiki: "Ferrari SF90 Stradale" },
  { title: "McLaren 750S", price: 324000, category: "Cars", wiki: "McLaren 750S" },
  { title: "Audi R8 V10 Performance", price: 209700, category: "Cars", wiki: "Audi R8" },
  { title: "Aston Martin Vantage", price: 191000, category: "Cars", wiki: "Aston Martin Vantage" },
  { title: "Maserati MC20", price: 243000, category: "Cars", wiki: "Maserati MC20" },
  { title: "Ford GT", price: 500000, category: "Cars", wiki: "Ford GT" },
  { title: "Nissan GT-R Nismo", price: 221090, category: "Cars", wiki: "Nissan GT-R" },

  // 91 - 100: Hypercars & Iconic Classics
  { title: "Bugatti Chiron", price: 3000000, category: "Cars", wiki: "Bugatti Chiron" },
  { title: "Bugatti Tourbillon", price: 4100000, category: "Cars", wiki: "Bugatti Tourbillon" },
  { title: "Koenigsegg Jesko", price: 3000000, category: "Cars", wiki: "Koenigsegg Jesko" },
  { title: "Pagani Utopia", price: 2190000, category: "Cars", wiki: "Pagani Utopia" },
  { title: "Rimac Nevera", price: 2200000, category: "Cars", wiki: "Rimac Nevera" },
  { title: "Mercedes-AMG One", price: 2720000, category: "Cars", wiki: "Mercedes-AMG One" },
  { title: "Aston Martin Valkyrie", price: 3500000, category: "Cars", wiki: "Aston Martin Valkyrie" },
  { title: "McLaren F1", price: 20500000, category: "Cars", wiki: "McLaren F1" },
  { title: "Ferrari 250 GTO", price: 51700000, category: "Cars", wiki: "Ferrari 250 GTO" },
  { title: "DeLorean DMC-12", price: 25000, category: "Cars", wiki: "DMC DeLorean" }
);

/* ----------------------------------------------------------------------------
   BATCH 3 OF 10: FASHION (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Classic & Everyday Sneakers
  { title: "Nike Air Force 1 '07", price: 115, category: "Fashion", wiki: "Air Force (shoe)" },
  { title: "Adidas Samba OG", price: 100, category: "Fashion", wiki: "Adidas Samba" },
  { title: "Converse Chuck Taylor All-Star High Top", price: 65, category: "Fashion", wiki: "Chuck Taylor All-Stars" },
  { title: "Vans Old Skool", price: 70, category: "Fashion", wiki: "Vans" },
  { title: "New Balance 574 Core", price: 90, category: "Fashion", wiki: "New Balance" },
  { title: "Adidas Stan Smith", price: 100, category: "Fashion", wiki: "Adidas Stan Smith" },
  { title: "Nike Dunk Low Retro", price: 115, category: "Fashion", wiki: "Nike Dunk" },
  { title: "Asics Gel-Kayano 14", price: 150, category: "Fashion", wiki: "Asics" },
  { title: "Salomon XT-6 Trail Sneakers", price: 200, category: "Fashion", wiki: "Salomon Group" },
  { title: "On Cloud 5 Running Shoes", price: 140, category: "Fashion", wiki: "On (company)" },

  // 11 - 20: Iconic & Collectible Sneakers (Retail MSRP)
  { title: "Air Jordan 1 Retro High OG", price: 180, category: "Fashion", wiki: "Air Jordan" },
  { title: "Air Jordan 4 Retro", price: 215, category: "Fashion", wiki: "Air Jordan" },
  { title: "Air Jordan 11 Retro", price: 230, category: "Fashion", wiki: "Air Jordan" },
  { title: "Nike Air Max 90", price: 130, category: "Fashion", wiki: "Nike Air Max" },
  { title: "Nike Air Max 95", price: 175, category: "Fashion", wiki: "Nike Air Max" },
  { title: "New Balance 990v6 Made in USA", price: 200, category: "Fashion", wiki: "New Balance" },
  { title: "Adidas Gazelle Indoor", price: 120, category: "Fashion", wiki: "Adidas Gazelle" },
  { title: "Puma Suede Classic", price: 75, category: "Fashion", wiki: "Puma" },
  { title: "Reebok Club C 85", price: 85, category: "Fashion", wiki: "Reebok" },
  { title: "Hoka Clifton 9", price: 145, category: "Fashion", wiki: "Hoka One One" },

  // 21 - 30: Denim, Basics & Heritage Workwear
  { title: "Levi's 501 Original Fit Jeans", price: 80, category: "Fashion", wiki: "Levi's 501" },
  { title: "Carhartt Detroit Jacket", price: 110, category: "Fashion", wiki: "Carhartt" },
  { title: "Dickies 874 Original Work Pants", price: 30, category: "Fashion", wiki: "Dickies" },
  { title: "Champion Reverse Weave Hoodie", price: 70, category: "Fashion", wiki: "Champion (sportswear)" },
  { title: "Uniqlo Ultra Light Down Jacket", price: 80, category: "Fashion", wiki: "Uniqlo" },
  { title: "Lululemon Align High-Rise Pants", price: 98, category: "Fashion", wiki: "Lululemon Athletica" },
  { title: "Patagonia Better Sweater Fleece Jacket", price: 159, category: "Fashion", wiki: "Patagonia (clothing)" },
  { title: "Ralph Lauren Classic Fit Polo Shirt", price: 110, category: "Fashion", wiki: "Ralph Lauren Corporation" },
  { title: "Lacoste L.12.12 Classic Pique Polo", price: 110, category: "Fashion", wiki: "Lacoste" },
  { title: "Fred Perry Twin Tipped Polo Shirt", price: 115, category: "Fashion", wiki: "Fred Perry" },

  // 31 - 40: Outerwear, Parkas & Trench Coats
  { title: "The North Face 1996 Retro Nuptse Jacket", price: 330, category: "Fashion", wiki: "The North Face" },
  { title: "Canada Goose Expedition Parka", price: 1675, category: "Fashion", wiki: "Canada Goose (clothing)" },
  { title: "Burberry Heritage Kensington Trench Coat", price: 2590, category: "Fashion", wiki: "Trench coat" },
  { title: "Moncler Maya Short Down Jacket", price: 2180, category: "Fashion", wiki: "Moncler" },
  { title: "Arc'teryx Alpha SV Hardshell Jacket", price: 900, category: "Fashion", wiki: "Arc'teryx" },
  { title: "Barbour Bedale Waxed Cotton Jacket", price: 425, category: "Fashion", wiki: "J. Barbour and Sons" },
  { title: "Schott NYC Perfecto Leather Motorcycle Jacket", price: 995, category: "Fashion", wiki: "Perfecto motorcycle jacket" },
  { title: "Stone Island Crinkle Reps Down Jacket", price: 1250, category: "Fashion", wiki: "Stone Island" },
  { title: "Mackintosh Classic Rubberized Cotton Coat", price: 1350, category: "Fashion", wiki: "Mackintosh" },
  { title: "AllSaints Balfern Leather Biker Jacket", price: 569, category: "Fashion", wiki: "AllSaints" },

  // 41 - 50: Boots & Classic Footwear
  { title: "Dr. Martens 1460 Smooth Leather Boots", price: 170, category: "Fashion", wiki: "Dr. Martens" },
  { title: "Timberland 6-Inch Premium Waterproof Boots", price: 198, category: "Fashion", wiki: "Timberland (brand)" },
  { title: "Red Wing Iron Ranger 6-Inch Boots", price: 350, category: "Fashion", wiki: "Red Wing Shoes" },
  { title: "Blundstone Classic 550 Chelsea Boots", price: 210, category: "Fashion", wiki: "Blundstone Footwear" },
  { title: "UGG Classic Short II Boots", price: 180, category: "Fashion", wiki: "Ugg boots" },
  { title: "Birkenstock Boston Suede Clogs", price: 160, category: "Fashion", wiki: "Birkenstock" },
  { title: "Crocs Classic Clog", price: 50, category: "Fashion", wiki: "Crocs" },
  { title: "Gucci Horsebit 1953 Leather Loafers", price: 990, category: "Fashion", wiki: "Gucci" },
  { title: "Christian Louboutin So Kate 120 Pumps", price: 845, category: "Fashion", wiki: "Christian Louboutin" },
  { title: "Manolo Blahnik Hangisi Satin Pumps", price: 1195, category: "Fashion", wiki: "Manolo Blahnik" },

  // 51 - 60: Sunglasses & Eyewear
  { title: "Ray-Ban Wayfarer Classic Sunglasses", price: 180, category: "Fashion", wiki: "Ray-Ban Wayfarer" },
  { title: "Ray-Ban Aviator Classic Sunglasses", price: 180, category: "Fashion", wiki: "Ray-Ban Aviator" },
  { title: "Oakley Holbrook Sunglasses", price: 166, category: "Fashion", wiki: "Oakley, Inc." },
  { title: "Persol 714 Folding Steve McQueen Sunglasses", price: 460, category: "Fashion", wiki: "Persol" },
  { title: "Prada Symbole Geometric Sunglasses", price: 520, category: "Fashion", wiki: "Prada" },
  { title: "Gentle Monster Lang 01 Sunglasses", price: 260, category: "Fashion", wiki: "Gentle Monster" },
  { title: "Cartier Panthere CT0061O Rimless Glasses", price: 1195, category: "Fashion", wiki: "Cartier (jeweler)" },
  { title: "Maui Jim Peahi Polarized Sunglasses", price: 269, category: "Fashion", wiki: "Maui Jim" },
  { title: "Warby Parker Haskell Eyeglasses", price: 95, category: "Fashion", wiki: "Warby Parker" },
  { title: "Tom Ford FT5178 Eyeglass Frames", price: 440, category: "Fashion", wiki: "Tom Ford" },

  // 61 - 70: Everyday & Contemporary Bags
  { title: "Fjallraven Kanken Classic Backpack", price: 90, category: "Fashion", wiki: "Fjällräven" },
  { title: "Herschel Little America Backpack", price: 120, category: "Fashion", wiki: "Herschel Supply Co." },
  { title: "Tumi Alpha Bravo Navigation Backpack", price: 575, category: "Fashion", wiki: "Tumi Inc." },
  { title: "Longchamp Le Pliage Original Large Tote", price: 155, category: "Fashion", wiki: "Longchamp" },
  { title: "Coach Tabby Shoulder Bag 26", price: 450, category: "Fashion", wiki: "Coach New York" },
  { title: "Marc Jacobs The Medium Tote Bag", price: 195, category: "Fashion", wiki: "Marc Jacobs" },
  { title: "Telfar Medium Shopping Bag", price: 202, category: "Fashion", wiki: "Telfar" },
  { title: "Freitag F13 Top Cat Messenger Bag", price: 290, category: "Fashion", wiki: "Freitag" },
  { title: "Porter-Yoshida Tanker 2Way Briefcase", price: 495, category: "Fashion", wiki: "Yoshida & Co." },
  { title: "L.L.Bean Boat and Tote (Medium)", price: 40, category: "Fashion", wiki: "L.L.Bean" },

  // 71 - 80: Designer Handbags & Leather Goods
  { title: "Louis Vuitton Neverfull MM Tote", price: 2030, category: "Fashion", wiki: "Louis Vuitton" },
  { title: "Louis Vuitton Speedy Bandouliere 25", price: 1890, category: "Fashion", wiki: "Louis Vuitton" },
  { title: "Chanel Classic Medium Double Flap Bag", price: 10800, category: "Fashion", wiki: "Chanel" },
  { title: "Hermes Birkin 30 Togo Leather Bag", price: 11400, category: "Fashion", wiki: "Birkin bag" },
  { title: "Hermes Kelly 28 Sellier Bag", price: 11900, category: "Fashion", wiki: "Kelly bag" },
  { title: "Dior Medium Lady Dior Bag", price: 6500, category: "Fashion", wiki: "Lady Dior" },
  { title: "Gucci Jackie 1961 Small Shoulder Bag", price: 3600, category: "Fashion", wiki: "Gucci" },
  { title: "Prada Re-Edition 2005 Re-Nylon Bag", price: 1990, category: "Fashion", wiki: "Prada" },
  { title: "Bottega Veneta Jodie Mini Intrecciato Bag", price: 2800, category: "Fashion", wiki: "Bottega Veneta" },
  { title: "Goyard Saint Louis PM Tote", price: 1620, category: "Fashion", wiki: "Goyard" },

  // 81 - 90: Streetwear & High-Fashion Statement Pieces
  { title: "Supreme Box Logo Hooded Sweatshirt", price: 168, category: "Fashion", wiki: "Supreme (brand)" },
  { title: "BAPE Shark Full Zip Hoodie", price: 459, category: "Fashion", wiki: "A Bathing Ape" },
  { title: "Essentials Fear of God Hoodie", price: 100, category: "Fashion", wiki: "Fear of God (brand)" },
  { title: "Stussy Basic Logo Hoodie", price: 130, category: "Fashion", wiki: "Stüssy" },
  { title: "Chrome Hearts Horseshoe Zip-Up Hoodie", price: 750, category: "Fashion", wiki: "Chrome Hearts" },
  { title: "Off-White Industrial Belt", price: 260, category: "Fashion", wiki: "Off-White (company)" },
  { title: "Balenciaga Triple S Sneakers", price: 1150, category: "Fashion", wiki: "Balenciaga" },
  { title: "Rick Owens DRKSHDW Ramones High-Tops", price: 660, category: "Fashion", wiki: "Rick Owens" },
  { title: "Comme des Garcons PLAY Striped Long-Sleeve Tee", price: 150, category: "Fashion", wiki: "Comme des Garçons" },
  { title: "Thom Browne 4-Bar Cashmere Cardigan", price: 1450, category: "Fashion", wiki: "Thom Browne" },

  // 91 - 100: Belts, Scarves, Hats & Accessories
  { title: "Hermes Carre 90 Silk Twill Scarf", price: 550, category: "Fashion", wiki: "Hermès" },
  { title: "Burberry Classic Check Cashmere Scarf", price: 570, category: "Fashion", wiki: "Burberry" },
  { title: "Gucci GG Marmont Leather Belt", price: 520, category: "Fashion", wiki: "Gucci" },
  { title: "Hermes H Belt Buckle & Reversible Leather Strap", price: 960, category: "Fashion", wiki: "Hermès" },
  { title: "Louis Vuitton Monogram Canvas Belt", price: 595, category: "Fashion", wiki: "Louis Vuitton" },
  { title: "New Era 59FIFTY Fitted Baseball Cap", price: 45, category: "Fashion", wiki: "New Era Cap Company" },
  { title: "Canada Goose Arctic Disc Rib Toque Beanie", price: 175, category: "Fashion", wiki: "Canada Goose (clothing)" },
  { title: "Prada Re-Nylon Bucket Hat", price: 675, category: "Fashion", wiki: "Prada" },
  { title: "Acne Studios Canada New Wool Scarf", price: 290, category: "Fashion", wiki: "Acne Studios" },
  { title: "Bottega Veneta Intrecciato Bi-Fold Wallet", price: 620, category: "Fashion", wiki: "Bottega Veneta" }
);

/* ----------------------------------------------------------------------------
   BATCH 4 OF 10: COMPANIES (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Mega-Cap Tech Giants
  { title: "Apple Inc.", price: 3400000000000, category: "Companies", wiki: "Apple Inc." },
  { title: "Microsoft Corporation", price: 3100000000000, category: "Companies", wiki: "Microsoft" },
  { title: "NVIDIA Corporation", price: 3200000000000, category: "Companies", wiki: "Nvidia" },
  { title: "Alphabet (Google)", price: 2100000000000, category: "Companies", wiki: "Alphabet Inc." },
  { title: "Amazon.com", price: 2000000000000, category: "Companies", wiki: "Amazon (company)" },
  { title: "Meta Platforms", price: 1400000000000, category: "Companies", wiki: "Meta Platforms" },
  { title: "Taiwan Semiconductor (TSMC)", price: 950000000000, category: "Companies", wiki: "TSMC" },
  { title: "Broadcom Inc.", price: 800000000000, category: "Companies", wiki: "Broadcom" },
  { title: "Oracle Corporation", price: 450000000000, category: "Companies", wiki: "Oracle Corporation" },
  { title: "Samsung Electronics", price: 350000000000, category: "Companies", wiki: "Samsung Electronics" },

  // 11 - 20: Software, Cloud & Cybersecurity
  { title: "Salesforce", price: 280000000000, category: "Companies", wiki: "Salesforce" },
  { title: "Adobe Inc.", price: 230000000000, category: "Companies", wiki: "Adobe Inc." },
  { title: "SAP SE", price: 260000000000, category: "Companies", wiki: "SAP" },
  { title: "ServiceNow", price: 190000000000, category: "Companies", wiki: "ServiceNow" },
  { title: "Intuit", price: 180000000000, category: "Companies", wiki: "Intuit" },
  { title: "Palantir Technologies", price: 130000000000, category: "Companies", wiki: "Palantir Technologies" },
  { title: "CrowdStrike", price: 85000000000, category: "Companies", wiki: "CrowdStrike" },
  { title: "Palo Alto Networks", price: 120000000000, category: "Companies", wiki: "Palo Alto Networks" },
  { title: "Snowflake Inc.", price: 45000000000, category: "Companies", wiki: "Snowflake Inc." },
  { title: "Atlassian", price: 55000000000, category: "Companies", wiki: "Atlassian" },

  // 21 - 30: Automakers & Mobility
  { title: "Tesla, Inc.", price: 800000000000, category: "Companies", wiki: "Tesla, Inc." },
  { title: "Toyota Motor Corporation", price: 250000000000, category: "Companies", wiki: "Toyota" },
  { title: "Ferrari N.V.", price: 85000000000, category: "Companies", wiki: "Ferrari" },
  { title: "Porsche AG", price: 75000000000, category: "Companies", wiki: "Porsche" },
  { title: "Mercedes-Benz Group", price: 65000000000, category: "Companies", wiki: "Mercedes-Benz Group" },
  { title: "BMW Group", price: 55000000000, category: "Companies", wiki: "BMW" },
  { title: "General Motors", price: 55000000000, category: "Companies", wiki: "General Motors" },
  { title: "Ford Motor Company", price: 44000000000, category: "Companies", wiki: "Ford Motor Company" },
  { title: "Uber Technologies", price: 160000000000, category: "Companies", wiki: "Uber" },
  { title: "Airbnb, Inc.", price: 85000000000, category: "Companies", wiki: "Airbnb" },

  // 31 - 40: Retail & E-Commerce
  { title: "Walmart Inc.", price: 650000000000, category: "Companies", wiki: "Walmart" },
  { title: "Costco Wholesale", price: 400000000000, category: "Companies", wiki: "Costco" },
  { title: "The Home Depot", price: 390000000000, category: "Companies", wiki: "The Home Depot" },
  { title: "Lowe's Companies", price: 150000000000, category: "Companies", wiki: "Lowe's" },
  { title: "Target Corporation", price: 70000000000, category: "Companies", wiki: "Target Corporation" },
  { title: "Shopify Inc.", price: 110000000000, category: "Companies", wiki: "Shopify" },
  { title: "Alibaba Group", price: 220000000000, category: "Companies", wiki: "Alibaba Group" },
  { title: "MercadoLibre", price: 100000000000, category: "Companies", wiki: "MercadoLibre" },
  { title: "Best Buy Co.", price: 20000000000, category: "Companies", wiki: "Best Buy" },
  { title: "Etsy, Inc.", price: 6500000000, category: "Companies", wiki: "Etsy" },

  // 41 - 50: Food, Beverage & Restaurants
  { title: "The Coca-Cola Company", price: 280000000000, category: "Companies", wiki: "The Coca-Cola Company" },
  { title: "PepsiCo", price: 230000000000, category: "Companies", wiki: "PepsiCo" },
  { title: "Nestle S.A.", price: 250000000000, category: "Companies", wiki: "Nestlé" },
  { title: "McDonald's Corporation", price: 210000000000, category: "Companies", wiki: "McDonald's" },
  { title: "Starbucks Corporation", price: 110000000000, category: "Companies", wiki: "Starbucks" },
  { title: "Chipotle Mexican Grill", price: 80000000000, category: "Companies", wiki: "Chipotle Mexican Grill" },
  { title: "Monster Beverage", price: 55000000000, category: "Companies", wiki: "Monster Beverage" },
  { title: "The Hershey Company", price: 38000000000, category: "Companies", wiki: "The Hershey Company" },
  { title: "Domino's Pizza", price: 15000000000, category: "Companies", wiki: "Domino's" },
  { title: "Shake Shack", price: 4500000000, category: "Companies", wiki: "Shake Shack" },

  // 51 - 60: Entertainment, Media & Gaming
  { title: "Netflix, Inc.", price: 320000000000, category: "Companies", wiki: "Netflix" },
  { title: "The Walt Disney Company", price: 180000000000, category: "Companies", wiki: "The Walt Disney Company" },
  { title: "Sony Group Corporation", price: 115000000000, category: "Companies", wiki: "Sony" },
  { title: "Nintendo Co., Ltd.", price: 65000000000, category: "Companies", wiki: "Nintendo" },
  { title: "Spotify Technology", price: 80000000000, category: "Companies", wiki: "Spotify" },
  { title: "Electronic Arts", price: 38000000000, category: "Companies", wiki: "Electronic Arts" },
  { title: "Take-Two Interactive", price: 28000000000, category: "Companies", wiki: "Take-Two Interactive" },
  { title: "Roblox Corporation", price: 30000000000, category: "Companies", wiki: "Roblox Corporation" },
  { title: "Warner Bros. Discovery", price: 22000000000, category: "Companies", wiki: "Warner Bros. Discovery" },
  { title: "Paramount Global", price: 8000000000, category: "Companies", wiki: "Paramount Global" },

  // 61 - 70: Finance, Banking & Payments
  { title: "Berkshire Hathaway", price: 980000000000, category: "Companies", wiki: "Berkshire Hathaway" },
  { title: "JPMorgan Chase", price: 630000000000, category: "Companies", wiki: "JPMorgan Chase" },
  { title: "Visa Inc.", price: 560000000000, category: "Companies", wiki: "Visa Inc." },
  { title: "Mastercard Incorporated", price: 470000000000, category: "Companies", wiki: "Mastercard" },
  { title: "Bank of America", price: 320000000000, category: "Companies", wiki: "Bank of America" },
  { title: "Goldman Sachs", price: 170000000000, category: "Companies", wiki: "Goldman Sachs" },
  { title: "American Express", price: 190000000000, category: "Companies", wiki: "American Express" },
  { title: "BlackRock", price: 150000000000, category: "Companies", wiki: "BlackRock" },
  { title: "PayPal Holdings", price: 80000000000, category: "Companies", wiki: "PayPal" },
  { title: "Coinbase Global", price: 50000000000, category: "Companies", wiki: "Coinbase" },

  // 71 - 80: Fashion, Luxury & Apparel Brands
  { title: "LVMH Moet Hennessy Louis Vuitton", price: 350000000000, category: "Companies", wiki: "LVMH" },
  { title: "Hermes International", price: 230000000000, category: "Companies", wiki: "Hermès" },
  { title: "Nike, Inc.", price: 125000000000, category: "Companies", wiki: "Nike, Inc." },
  { title: "Inditex (Zara)", price: 170000000000, category: "Companies", wiki: "Inditex" },
  { title: "Christian Dior SE", price: 120000000000, category: "Companies", wiki: "Dior" },
  { title: "Lululemon Athletica", price: 38000000000, category: "Companies", wiki: "Lululemon Athletica" },
  { title: "Adidas AG", price: 42000000000, category: "Companies", wiki: "Adidas" },
  { title: "Kering (Gucci)", price: 32000000000, category: "Companies", wiki: "Kering" },
  { title: "Prada S.p.A.", price: 18000000000, category: "Companies", wiki: "Prada" },
  { title: "Ralph Lauren Corporation", price: 13000000000, category: "Companies", wiki: "Ralph Lauren Corporation" },

  // 81 - 90: Aerospace, Energy & Industrials
  { title: "Saudi Aramco", price: 1800000000000, category: "Companies", wiki: "Saudi Aramco" },
  { title: "ExxonMobil", price: 520000000000, category: "Companies", wiki: "ExxonMobil" },
  { title: "Chevron Corporation", price: 270000000000, category: "Companies", wiki: "Chevron Corporation" },
  { title: "GE Aerospace", price: 195000000000, category: "Companies", wiki: "GE Aerospace" },
  { title: "Caterpillar Inc.", price: 190000000000, category: "Companies", wiki: "Caterpillar Inc." },
  { title: "Lockheed Martin", price: 135000000000, category: "Companies", wiki: "Lockheed Martin" },
  { title: "The Boeing Company", price: 110000000000, category: "Companies", wiki: "Boeing" },
  { title: "Airbus SE", price: 120000000000, category: "Companies", wiki: "Airbus" },
  { title: "John Deere (Deere & Company)", price: 115000000000, category: "Companies", wiki: "John Deere" },
  { title: "SpaceX (Private Valuation)", price: 210000000000, category: "Companies", wiki: "SpaceX" },

  // 91 - 100: Healthcare, Telecom & Famous Private/Recent Brands
  { title: "Eli Lilly and Company", price: 850000000000, category: "Companies", wiki: "Eli Lilly and Company" },
  { title: "UnitedHealth Group", price: 540000000000, category: "Companies", wiki: "UnitedHealth Group" },
  { title: "Johnson & Johnson", price: 390000000000, category: "Companies", wiki: "Johnson & Johnson" },
  { title: "Pfizer Inc.", price: 165000000000, category: "Companies", wiki: "Pfizer" },
  { title: "T-Mobile US", price: 250000000000, category: "Companies", wiki: "T-Mobile US" },
  { title: "AT&T Inc.", price: 160000000000, category: "Companies", wiki: "AT&T" },
  { title: "Verizon Communications", price: 180000000000, category: "Companies", wiki: "Verizon Communications" },
  { title: "OpenAI (Private Valuation)", price: 157000000000, category: "Companies", wiki: "OpenAI" },
  { title: "Stripe (Private Valuation)", price: 70000000000, category: "Companies", wiki: "Stripe, Inc." },
  { title: "Discord (Private Valuation)", price: 15000000000, category: "Companies", wiki: "Discord" }
);

/* ----------------------------------------------------------------------------
   BATCH 5 OF 10: LUXURY (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Swiss Luxury Watches (Icons)
  { title: "Rolex Submariner Date (126610LN)", price: 10250, category: "Luxury", wiki: "Rolex Submariner" },
  { title: "Rolex Daytona Cosmograph (Steel)", price: 15100, category: "Luxury", wiki: "Rolex Daytona" },
  { title: "Rolex Datejust 41 (Fluted Bezel)", price: 10500, category: "Luxury", wiki: "Rolex Datejust" },
  { title: "Rolex Day-Date 40 (Yellow Gold)", price: 41500, category: "Luxury", wiki: "Rolex Day-Date" },
  { title: "Omega Speedmaster Moonwatch Professional", price: 7000, category: "Luxury", wiki: "Omega Speedmaster" },
  { title: "Omega Seamaster Diver 300M", price: 5900, category: "Luxury", wiki: "Omega Seamaster" },
  { title: "Cartier Tank Must Watch (Large)", price: 3450, category: "Luxury", wiki: "Cartier Tank" },
  { title: "Cartier Santos de Cartier (Medium)", price: 7050, category: "Luxury", wiki: "Cartier Santos" },
  { title: "TAG Heuer Carrera Chronograph", price: 6450, category: "Luxury", wiki: "TAG Heuer Carrera" },
  { title: "Breitling Navitimer B01 Chronograph", price: 9400, category: "Luxury", wiki: "Breitling Navitimer" },

  // 11 - 20: Haute Horlogerie (Ultra-High-End Watches)
  { title: "Patek Philippe Nautilus 5811/1G", price: 70820, category: "Luxury", wiki: "Patek Philippe Nautilus" },
  { title: "Patek Philippe Calatrava 6119R", price: 32140, category: "Luxury", wiki: "Patek Philippe Calatrava" },
  { title: "Audemars Piguet Royal Oak Selfwinding (41mm)", price: 27800, category: "Luxury", wiki: "Audemars Piguet Royal Oak" },
  { title: "Vacheron Constantin Overseas Self-Winding", price: 24900, category: "Luxury", wiki: "Vacheron Constantin" },
  { title: "A. Lange & Sohne Lange 1", price: 45500, category: "Luxury", wiki: "A. Lange & Söhne" },
  { title: "Jaeger-LeCoultre Reverso Classic Duoface", price: 12900, category: "Luxury", wiki: "Jaeger-LeCoultre Reverso" },
  { title: "Richard Mille RM 11-03 Automatic Flyback", price: 215000, category: "Luxury", wiki: "Richard Mille" },
  { title: "IWC Portugieser Chronograph", price: 8400, category: "Luxury", wiki: "IWC Schaffhausen" },
  { title: "Panerai Luminor Marina", price: 8600, category: "Luxury", wiki: "Panerai" },
  { title: "Tudor Black Bay 58", price: 4000, category: "Luxury", wiki: "Tudor Watches" },

  // 21 - 30: Iconic Fine Jewelry (Bracelets & Rings)
  { title: "Cartier Love Bracelet (18k Yellow Gold)", price: 7350, category: "Luxury", wiki: "Love bracelet (Cartier)" },
  { title: "Cartier Juste un Clou Bracelet (18k Gold)", price: 8000, category: "Luxury", wiki: "Cartier (jeweler)" },
  { title: "Van Cleef & Arpels Vintage Alhambra 5-Motif Bracelet", price: 4750, category: "Luxury", wiki: "Van Cleef & Arpels" },
  { title: "Tiffany & Co. Tiffany T1 Narrow Diamond Hinged Bangle", price: 6800, category: "Luxury", wiki: "Tiffany & Co." },
  { title: "Bulgari Serpenti Viper 18k Rose Gold Bracelet", price: 7650, category: "Luxury", wiki: "Bulgari" },
  { title: "David Yurman Cable Classics Bracelet with Gold", price: 650, category: "Luxury", wiki: "David Yurman" },
  { title: "Cartier Trinity Ring (Classic 18k Gold)", price: 1960, category: "Luxury", wiki: "Cartier (jeweler)" },
  { title: "Tiffany & Co. Tiffany Setting Engagement Ring (1 Carat)", price: 14500, category: "Luxury", wiki: "Tiffany & Co." },
  { title: "Graff Butterfly Silhouette Diamond Ring", price: 16500, category: "Luxury", wiki: "Graff Diamonds" },
  { title: "Chopard Ice Cube Pure 18k Gold Ring", price: 1270, category: "Luxury", wiki: "Chopard" },

  // 31 - 40: Fine Necklaces, Earrings & High Jewelry
  { title: "Van Cleef & Arpels Magic Alhambra Long Necklace (16 Motifs)", price: 26900, category: "Luxury", wiki: "Van Cleef & Arpels" },
  { title: "Tiffany & Co. Return to Tiffany Heart Tag Necklace", price: 325, category: "Luxury", wiki: "Tiffany & Co." },
  { title: "Tiffany & Co. Victoria Diamond Vine Drop Earrings", price: 15000, category: "Luxury", wiki: "Tiffany & Co." },
  { title: "Bulgari B.zero1 18k Rose Gold Pendant Necklace", price: 3150, category: "Luxury", wiki: "Bulgari" },
  { title: "Mikimoto Akoya Cultured Pearl Strand Necklace", price: 4800, category: "Luxury", wiki: "Mikimoto Pearl Island" },
  { title: "Harry Winston Lily Cluster Diamond Pendant", price: 11500, category: "Luxury", wiki: "Harry Winston" },
  { title: "Boucheron Quatre Classique Large Ring", price: 6450, category: "Luxury", wiki: "Boucheron" },
  { title: "Piaget Possession Open Bangle Bracelet", price: 5400, category: "Luxury", wiki: "Piaget SA" },
  { title: "Chaumet Jeux de Liens Harmony Pendant", price: 2180, category: "Luxury", wiki: "Chaumet" },
  { title: "Swarovski Millenia Crystal Tennis Necklace", price: 350, category: "Luxury", wiki: "Swarovski" },

  // 41 - 50: Luxury Luggage, Trunks & Travel Gear
  { title: "Rimowa Original Cabin Aluminum Suitcase", price: 1430, category: "Luxury", wiki: "Rimowa" },
  { title: "Rimowa Classic Trunk Aluminum Suitcase", price: 2100, category: "Luxury", wiki: "Rimowa" },
  { title: "Louis Vuitton Horizon 55 Rolling Luggage", price: 3400, category: "Luxury", wiki: "Louis Vuitton" },
  { title: "Louis Vuitton Keepall Bandouliere 50 Duffle", price: 2570, category: "Luxury", wiki: "Louis Vuitton" },
  { title: "Louis Vuitton Malle Courrier 110 Hard Trunk", price: 46500, category: "Luxury", wiki: "Louis Vuitton" },
  { title: "Globe-Trotter Centenary Carry-On Suitcase", price: 2495, category: "Luxury", wiki: "Globe-Trotter" },
  { title: "Goyard Boeing 55 Duffle Bag", price: 3850, category: "Luxury", wiki: "Goyard" },
  { title: "Tumi 19 Degree Aluminum International Carry-On", price: 1195, category: "Luxury", wiki: "Tumi Inc." },
  { title: "Briggs & Riley Baseline Domestic Carry-On", price: 699, category: "Luxury", wiki: "Briggs & Riley" },
  { title: "Away The Bigger Carry-On Aluminum Edition", price: 625, category: "Luxury", wiki: "Away (luggage)" },

  // 51 - 60: Luxury Pens, Crystal & Desk Accessories
  { title: "Montblanc Meisterstuck 149 Fountain Pen", price: 1035, category: "Luxury", wiki: "Meisterstück" },
  { title: "Montblanc StarWalker BlackCosmos Ballpoint Pen", price: 460, category: "Luxury", wiki: "Montblanc" },
  { title: "S.T. Dupont Ligne 2 Cling Luxury Lighter", price: 1395, category: "Luxury", wiki: "S. T. Dupont" },
  { title: "Pelikan Souveran M800 Fountain Pen", price: 680, category: "Luxury", wiki: "Pelikan" },
  { title: "Caran d'Ache Leman Fountain Pen", price: 920, category: "Luxury", wiki: "Caran d'Ache" },
  { title: "Hermes Avalon Wool and Cashmere Throw Blanket", price: 1775, category: "Luxury", wiki: "Hermès" },
  { title: "Baccarat Harcourt 1841 Crystal Tumbler (Pair)", price: 490, category: "Luxury", wiki: "Baccarat (company)" },
  { title: "Lalique Champs-Elysees Crystal Centerpiece Bowl", price: 2800, category: "Luxury", wiki: "Lalique" },
  { title: "Christofle Mood 24-Piece Silver-Plated Flatware Egg", price: 1850, category: "Luxury", wiki: "Christofle" },
  { title: "Leica Noctivid 10x42 Luxury Binoculars", price: 3195, category: "Luxury", wiki: "Leica Camera" },

  // 61 - 70: Designer Furniture & High-End Audio
  { title: "Herman Miller Eames Lounge Chair and Ottoman", price: 6995, category: "Luxury", wiki: "Eames Lounge Chair" },
  { title: "Herman Miller Aeron Ergonomic Office Chair", price: 1805, category: "Luxury", wiki: "Aeron chair" },
  { title: "Knoll Barcelona Chair (Mies van der Rohe)", price: 8217, category: "Luxury", wiki: "Barcelona chair" },
  { title: "Ligne Roset Togo 3-Seat Sofa", price: 6495, category: "Luxury", wiki: "Ligne Roset" },
  { title: "Roche Bobois Mah Jong Modular Sofa", price: 18500, category: "Luxury", wiki: "Roche Bobois" },
  { title: "Restoration Hardware Cloud Modular Sectional", price: 11200, category: "Luxury", wiki: "RH (company)" },
  { title: "Hastens 2000T Luxury King Mattress", price: 64900, category: "Luxury", wiki: "Hästens" },
  { title: "Bang & Olufsen Beolab 90 Floorstanding Speakers (Pair)", price: 135000, category: "Luxury", wiki: "Bang & Olufsen" },
  { title: "Bang & Olufsen Beosound A9 Wireless Speaker", price: 3699, category: "Luxury", wiki: "Bang & Olufsen" },
  { title: "McIntosh MC275 Vacuum Tube Amplifier", price: 6500, category: "Luxury", wiki: "McIntosh Laboratory" },

  // 71 - 80: Haute Parfumerie & Luxury Grooming
  { title: "Creed Aventus Eau de Parfum (100ml)", price: 495, category: "Luxury", wiki: "Creed (perfume house)" },
  { title: "Maison Francis Kurkdjian Baccarat Rouge 540 (70ml)", price: 325, category: "Luxury", wiki: "Maison Francis Kurkdjian" },
  { title: "Tom Ford Oud Wood Eau de Parfum (100ml)", price: 445, category: "Luxury", wiki: "Tom Ford" },
  { title: "Le Labo Santal 33 Eau de Parfum (100ml)", price: 322, category: "Luxury", wiki: "Le Labo" },
  { title: "Byredo Gypsy Water Eau de Parfum (100ml)", price: 320, category: "Luxury", wiki: "Byredo" },
  { title: "Parfums de Marly Layton Eau de Parfum (125ml)", price: 365, category: "Luxury", wiki: "Parfums de Marly" },
  { title: "Chanel No. 5 Eau de Parfum (100ml)", price: 172, category: "Luxury", wiki: "Chanel No. 5" },
  { title: "La Mer Creme de la Mer Moisturizing Cream (60ml)", price: 390, category: "Luxury", wiki: "La Mer (brand)" },
  { title: "Dyson Airwrap Multi-Styler Complete Long", price: 599, category: "Luxury", wiki: "Dyson (company)" },
  { title: "Mason Pearson Handy Bristle Hairbrush", price: 215, category: "Luxury", wiki: "Mason Pearson" },

  // 81 - 90: Grand Pianos, Espresso & Ultra-Luxury Appliances
  { title: "Steinway & Sons Model D Concert Grand Piano", price: 213000, category: "Luxury", wiki: "Steinway & Sons" },
  { title: "Bosendorfer 280VC Concert Grand Piano", price: 245000, category: "Luxury", wiki: "Bösendorfer" },
  { title: "Fazioli F308 Concert Grand Piano", price: 295000, category: "Luxury", wiki: "Fazioli" },
  { title: "La Marzocco Linea Mini Home Espresso Machine", price: 5900, category: "Luxury", wiki: "La Marzocco" },
  { title: "Jura Z10 Automatic Espresso Machine", price: 3999, category: "Luxury", wiki: "Jura Elektroapparate" },
  { title: "Sub-Zero 48-Inch Built-In Side-by-Side Refrigerator", price: 14800, category: "Luxury", wiki: "Sub-Zero (company)" },
  { title: "Wolf 48-Inch Dual Fuel Pro Range Stove", price: 14200, category: "Luxury", wiki: "Sub-Zero (company)" },
  { title: "La Cornue Chateau 150 Custom French Range", price: 58000, category: "Luxury", wiki: "La Cornue" },
  { title: "Miele G 7966 SCVi AutoDos Built-In Dishwasher", price: 3499, category: "Luxury", wiki: "Miele" },
  { title: "Peloton Tread+ Smart Treadmill", price: 5995, category: "Luxury", wiki: "Peloton Interactive" },

  // 91 - 100: Private Jets, Helicopters & Superyachts
  { title: "Cirrus Vision Jet SF50 Personal Jet", price: 3250000, category: "Luxury", wiki: "Cirrus Vision SF50" },
  { title: "Pilatus PC-12 NGX Turboprop Aircraft", price: 5800000, category: "Luxury", wiki: "Pilatus PC-12" },
  { title: "Cessna Citation Latitude Business Jet", price: 19500000, category: "Luxury", wiki: "Cessna Citation Latitude" },
  { title: "Bombardier Global 7500 Ultra-Long-Range Jet", price: 75000000, category: "Luxury", wiki: "Bombardier Global 7500" },
  { title: "Gulfstream G700 Flagship Business Jet", price: 78000000, category: "Luxury", wiki: "Gulfstream G700" },
  { title: "Airbus ACH130 Aston Martin Edition Helicopter", price: 3600000, category: "Luxury", wiki: "Eurocopter EC130" },
  { title: "Riva Aquarama Classic Wooden Runabout Boat", price: 950000, category: "Luxury", wiki: "Riva Aquarama" },
  { title: "Sunseeker Predator 75 Luxury Motor Yacht", price: 4500000, category: "Luxury", wiki: "Sunseeker" },
  { title: "Benetti Oasis 40M Superyacht", price: 26000000, category: "Luxury", wiki: "Benetti" },
  { title: "Lurssen Dilbar 156-Meter Megayacht", price: 600000000, category: "Luxury", wiki: "Dilbar (yacht)" }
);

/* ----------------------------------------------------------------------------
   BATCH 6 OF 10: EVERYDAY (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Kitchen Appliances & Coffee Gear
  { title: "KitchenAid Artisan Series 5-Quart Stand Mixer", price: 449, category: "Everyday", wiki: "KitchenAid" },
  { title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker (6 Qt)", price: 99, category: "Everyday", wiki: "Instant Pot" },
  { title: "Ninja Air Fryer Max XL", price: 149, category: "Everyday", wiki: "Air fryer" },
  { title: "Vitamix 5200 Professional-Grade Blender", price: 479, category: "Everyday", wiki: "Vitamix" },
  { title: "Nespresso VertuoPlus Coffee and Espresso Maker", price: 169, category: "Everyday", wiki: "Nespresso" },
  { title: "Breville Barista Express Espresso Machine", price: 749, category: "Everyday", wiki: "Breville" },
  { title: "Keurig K-Classic Single-Serve Coffee Maker", price: 129, category: "Everyday", wiki: "Keurig" },
  { title: "Technivorm Moccamaster KBGV Select Coffee Maker", price: 359, category: "Everyday", wiki: "Technivorm" },
  { title: "Chemex Classic Pour-Over Glass Coffeemaker (8-Cup)", price: 49, category: "Everyday", wiki: "Chemex Coffeemaker" },
  { title: "AeroPress Original Coffee Maker", price: 40, category: "Everyday", wiki: "AeroPress" },

  // 11 - 20: Cookware, Knives & Tableware
  { title: "Le Creuset Enameled Cast Iron Signature Dutch Oven (5.5 Qt)", price: 420, category: "Everyday", wiki: "Le Creuset" },
  { title: "Lodge 12-Inch Pre-Seasoned Cast Iron Skillet", price: 35, category: "Everyday", wiki: "Lodge (company)" },
  { title: "All-Clad D3 Stainless Steel 10-Piece Cookware Set", price: 849, category: "Everyday", wiki: "All-Clad" },
  { title: "Staub Cast Iron 4-Quart Round Cocotte", price: 370, category: "Everyday", wiki: "Staub (cookware)" },
  { title: "Wusthof Classic 8-Inch Chef's Knife", price: 170, category: "Everyday", wiki: "Wüsthof" },
  { title: "Shun Classic 8-Inch Chef's Knife", price: 180, category: "Everyday", wiki: "Shun Cutlery" },
  { title: "Yeti Rambler 20 oz Stainless Steel Tumbler", price: 35, category: "Everyday", wiki: "Yeti Holdings" },
  { title: "Stanley Quencher H2.0 FlowState Tumbler (40 oz)", price: 45, category: "Everyday", wiki: "Stanley bottle" },
  { title: "Hydro Flask 32 oz Wide Mouth Water Bottle", price: 45, category: "Everyday", wiki: "Hydro Flask" },
  { title: "Pyrex 8-Piece Sculpted Glass Mixing Bowl Set", price: 35, category: "Everyday", wiki: "Pyrex" },

  // 21 - 30: Home & Bedroom Essentials
  { title: "Casper Original Foam Queen Mattress", price: 1295, category: "Everyday", wiki: "Casper Sleep" },
  { title: "Purple Original Queen Mattress", price: 1399, category: "Everyday", wiki: "Purple (mattress)" },
  { title: "Brooklinen Luxe Core Queen Sheet Set", price: 179, category: "Everyday", wiki: "Bed sheet" },
  { title: "Coop Home Goods Original Adjustable Loft Pillow", price: 75, category: "Everyday", wiki: "Pillow" },
  { title: "Weighted Blanket (15 lb Queen Size)", price: 89, category: "Everyday", wiki: "Weighted blanket" },
  { title: "Philips SmartSleep Wake-Up Light Alarm Clock", price: 109, category: "Everyday", wiki: "Alarm clock" },
  { title: "Hatch Restore 2 Smart Sleep Machine", price: 169, category: "Everyday", wiki: "Alarm clock" },
  { title: "Dyson Pure Cool TP07 Air Purifier Fan", price: 649, category: "Everyday", wiki: "Dyson (company)" },
  { title: "Coway Airmega AP-1512HH HEPA Air Purifier", price: 229, category: "Everyday", wiki: "Coway" },
  { title: "Levoit Classic 300S Ultrasonic Smart Humidifier", price: 79, category: "Everyday", wiki: "Humidifier" },

  // 31 - 40: Bathroom & Personal Care
  { title: "Philips Sonicare DiamondClean 9000 Electric Toothbrush", price: 249, category: "Everyday", wiki: "Sonicare" },
  { title: "Oral-B iO Series 9 Electric Toothbrush", price: 299, category: "Everyday", wiki: "Oral-B" },
  { title: "Waterpik Aquarius Water Flosser", price: 99, category: "Everyday", wiki: "Waterpik" },
  { title: "Braun Series 9 Pro Electric Foil Shaver", price: 329, category: "Everyday", wiki: "Braun (company)" },
  { title: "Philips Norelco OneBlade Hybrid Electric Trimmer", price: 38, category: "Everyday", wiki: "Philips Norelco" },
  { title: "Gillette Fusion5 ProGlide Razor Handle + 4 Cartridges", price: 24, category: "Everyday", wiki: "Gillette" },
  { title: "CeraVe Moisturizing Cream Tub (19 oz)", price: 19, category: "Everyday", wiki: "CeraVe" },
  { title: "La Roche-Posay Anthelios Melt-In Milk Sunscreen SPF 60", price: 36, category: "Everyday", wiki: "La Roche-Posay" },
  { title: "Olaplex No. 3 Hair Perfector Repairing Treatment (100ml)", price: 30, category: "Everyday", wiki: "Olaplex" },
  { title: "Tushy Classic 3.0 Non-Electric Bidet Attachment", price: 99, category: "Everyday", wiki: "Bidet" },

  // 41 - 50: Cleaning, Laundry & Home Maintenance
  { title: "iRobot Roomba j7+ Self-Emptying Robot Vacuum", price: 799, category: "Everyday", wiki: "Roomba" },
  { title: "Shark Navigator Lift-Away Upright Vacuum", price: 199, category: "Everyday", wiki: "SharkNinja" },
  { title: "Bissell Little Green Portable Carpet Cleaner", price: 123, category: "Everyday", wiki: "Bissell" },
  { title: "Tineco Floor ONE S5 Smart Wet Dry Vacuum", price: 449, category: "Everyday", wiki: "Vacuum cleaner" },
  { title: "Tide Pods Liquid Laundry Detergent Pacs (81 Count)", price: 24, category: "Everyday", wiki: "Tide (brand)" },
  { title: "Dyson V8 Origin Cordless Stick Vacuum", price: 429, category: "Everyday", wiki: "Dyson (company)" },
  { title: "Simplehuman 45-Liter Rectangular Step Trash Can", price: 130, category: "Everyday", wiki: "Waste container" },
  { title: "OXO Good Grips 10-Piece POP Food Storage Container Set", price: 110, category: "Everyday", wiki: "OXO (kitchenware brand)" },
  { title: "Brita Standard 10-Cup Water Filter Pitcher", price: 36, category: "Everyday", wiki: "Brita" },
  { title: "SodaStream Terra Sparkling Water Maker", price: 99, category: "Everyday", wiki: "SodaStream" },

  // 51 - 60: Everyday Tools, Hardware & Garage
  { title: "DeWalt 20V MAX Cordless Drill and Impact Driver Combo Kit", price: 229, category: "Everyday", wiki: "DeWalt" },
  { title: "Milwaukee M18 FUEL 1/2-Inch Hammer Drill Kit", price: 299, category: "Everyday", wiki: "Milwaukee Tool" },
  { title: "Leatherman Wave+ 18-in-1 Multi-Tool", price: 119, category: "Everyday", wiki: "Leatherman" },
  { title: "Victorinox Swiss Army Huntsman Pocket Knife", price: 45, category: "Everyday", wiki: "Swiss Army knife" },
  { title: "Craftsman 230-Piece Mechanics Tool Set", price: 199, category: "Everyday", wiki: "Craftsman (tools)" },
  { title: "Yeti Tundra 45 Hard Cooler", price: 325, category: "Everyday", wiki: "Yeti Holdings" },
  { title: "Igloo Playmate Pal 7-Quart Cooler", price: 28, category: "Everyday", wiki: "Igloo Products" },
  { title: "Weber Original Kettle 22-Inch Charcoal Grill", price: 139, category: "Everyday", wiki: "Weber Inc." },
  { title: "Weber Spirit II E-310 3-Burner Gas Grill", price: 569, category: "Everyday", wiki: "Weber Inc." },
  { title: "Traeger Pro 575 Wood Pellet Grill", price: 799, category: "Everyday", wiki: "Traeger" },

  // 61 - 70: Office, School & Desk Supplies
  { title: "Moleskine Classic Hardcover Notebook (Large)", price: 25, category: "Everyday", wiki: "Moleskine" },
  { title: "Leuchtturm1917 Medium A5 Dotted Hardcover Notebook", price: 24, category: "Everyday", wiki: "Leuchtturm1917" },
  { title: "Pilot G2 Gel Ink Rolling Ball Pens (12-Pack)", price: 16, category: "Everyday", wiki: "Pilot (pen company)" },
  { title: "Sharpie Permanent Markers Fine Point (12-Pack)", price: 11, category: "Everyday", wiki: "Sharpie (marker)" },
  { title: "Post-it Super Sticky Notes (12-Pad Pack)", price: 18, category: "Everyday", wiki: "Post-it Note" },
  { title: "Texas Instruments TI-84 Plus CE Graphing Calculator", price: 149, category: "Everyday", wiki: "TI-84 Plus series" },
  { title: "Casio FX-991EX Scientific Calculator", price: 22, category: "Everyday", wiki: "Casio" },
  { title: "Swingline 747 Classic Desktop Stapler", price: 24, category: "Everyday", wiki: "Swingline" },
  { title: "Dymo LabelWriter 550 Thermal Label Printer", price: 119, category: "Everyday", wiki: "Dymo" },
  { title: "Brother HL-L2350DW Compact Monochrome Laser Printer", price: 159, category: "Everyday", wiki: "Brother Industries" },

  // 71 - 80: Everyday Grocery & Pantry Staples
  { title: "Nutella Hazelnut Spread Jar (26.5 oz)", price: 8, category: "Everyday", wiki: "Nutella" },
  { title: "Heinz Tomato Ketchup Squeeze Bottle (38 oz)", price: 6, category: "Everyday", wiki: "Heinz Tomato Ketchup" },
  { title: "Sriracha Hot Chili Sauce Bottle (28 oz)", price: 7, category: "Everyday", wiki: "Sriracha sauce" },
  { title: "Skippy Creamy Peanut Butter (40 oz Jar)", price: 7, category: "Everyday", wiki: "Skippy" },
  { title: "Jif Creamy Peanut Butter (40 oz Jar)", price: 7, category: "Everyday", wiki: "Jif (peanut butter)" },
  { title: "Oreo Chocolate Sandwich Cookies Family Size Pack", price: 5, category: "Everyday", wiki: "Oreo" },
  { title: "Cheerios Toasted Whole Grain Oat Cereal (18 oz Box)", price: 6, category: "Everyday", wiki: "Cheerios" },
  { title: "Barilla Classic Blue Box Spaghetti (16 oz)", price: 2, category: "Everyday", wiki: "Barilla Group" },
  { title: "Kerrygold Pure Irish Butter (8 oz Pack)", price: 5, category: "Everyday", wiki: "Kerrygold" },
  { title: "Manuka Health MGO 400+ Raw Manuka Honey (250g)", price: 48, category: "Everyday", wiki: "Mānuka honey" },

  // 81 - 90: Pet Supplies & Everyday Family Items
  { title: "KONG Classic Dog Toy (Large)", price: 14, category: "Everyday", wiki: "Kong Company" },
  { title: "Litter-Robot 4 Automatic Self-Cleaning Cat Litter Box", price: 699, category: "Everyday", wiki: "Litter box" },
  { title: "Furminator Undercoat deShedding Tool for Dogs", price: 38, category: "Everyday", wiki: "Dog grooming" },
  { title: "Greenies Original Dental Dog Treats (36 oz Tub)", price: 42, category: "Everyday", wiki: "Greenies" },
  { title: "UPPAbaby Vista V2 Baby Stroller", price: 999, category: "Everyday", wiki: "UPPAbaby" },
  { title: "Graco 4Ever DLX 4-in-1 Convertible Car Seat", price: 329, category: "Everyday", wiki: "Graco" },
  { title: "BabyBjorn Bouncer Balance Soft", price: 210, category: "Everyday", wiki: "BabyBjörn" },
  { title: "Nanit Pro Smart Baby Monitor & Wall Mount", price: 299, category: "Everyday", wiki: "Baby monitor" },
  { title: "Pampers Swaddlers Diapers Super Pack (Size 3, 136 Count)", price: 45, category: "Everyday", wiki: "Pampers" },
  { title: "Huggies Natural Care Baby Wipes (10-Pack, 560 Wipes)", price: 22, category: "Everyday", wiki: "Huggies" },

  // 91 - 100: Everyday Lighting, Luggage & Household Utility
  { title: "Maglite Heavy-Duty Incandescent 3-Cell D Flashlight", price: 36, category: "Everyday", wiki: "Maglite" },
  { title: "Duracell Coppertop AA Batteries (24-Pack)", price: 21, category: "Everyday", wiki: "Duracell" },
  { title: "Anker 6-Outlet Surge Protector Power Strip", price: 22, category: "Everyday", wiki: "Surge protector" },
  { title: "Ring Video Doorbell (Battery)", price: 99, category: "Everyday", wiki: "Ring (company)" },
  { title: "August Wi-Fi Smart Lock (4th Gen)", price: 229, category: "Everyday", wiki: "August Home" },
  { title: "SimpliSafe 9-Piece Wireless Home Security System", price: 299, category: "Everyday", wiki: "SimpliSafe" },
  { title: "Brother CS7000X Computerized Sewing and Quilting Machine", price: 229, category: "Everyday", wiki: "Brother Industries" },
  { title: "Cricut Maker 3 Smart Cutting Machine", price: 399, category: "Everyday", wiki: "Cricut" },
  { title: "Theragun Prime Percussive Therapy Massage Gun", price: 299, category: "Everyday", wiki: "Therabody" },
  { title: "Omron Platinum Wireless Upper Arm Blood Pressure Monitor", price: 79, category: "Everyday", wiki: "Omron" }
);

/* ----------------------------------------------------------------------------
   BATCH 7 OF 10: COLLECTIBLES (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Trading Card Games (Pokemon, Magic, Yu-Gi-Oh!)
  { title: "Pokemon Illustrator Holo Promo Card (PSA 10)", price: 5275000, category: "Collectibles", wiki: "Pokémon Trading Card Game" },
  { title: "1999 Pokemon Base Set 1st Edition Charizard (PSA 10)", price: 420000, category: "Collectibles", wiki: "Charizard" },
  { title: "1999 Pokemon Base Set 1st Edition Booster Box (Sealed)", price: 360000, category: "Collectibles", wiki: "Pokémon Trading Card Game" },
  { title: "Magic: The Gathering Alpha Black Lotus (PSA 10)", price: 3000000, category: "Collectibles", wiki: "Black Lotus" },
  { title: "Magic: The Gathering One of One The One Ring Card", price: 2000000, category: "Collectibles", wiki: "Magic: The Gathering" },
  { title: "Magic: The Gathering Alpha Ancestral Recall (PSA 10)", price: 95000, category: "Collectibles", wiki: "Power Nine" },
  { title: "Yu-Gi-Oh! Tournament Black Luster Soldier (Stainless Steel)", price: 2000000, category: "Collectibles", wiki: "Yu-Gi-Oh! Trading Card Game" },
  { title: "Yu-Gi-Oh! 1st Edition Blue-Eyes White Dragon (LOB-001 PSA 10)", price: 85000, category: "Collectibles", wiki: "Yu-Gi-Oh! Trading Card Game" },
  { title: "Pokemon Umbreon VMAX Alternate Art (Moonbreon PSA 10)", price: 1450, category: "Collectibles", wiki: "Umbreon" },
  { title: "Disney Lorcana D23 Expo Mickey Mouse Brave Little Tailor", price: 12000, category: "Collectibles", wiki: "Disney Lorcana" },

  // 11 - 20: Iconic Sports Trading Cards
  { title: "1952 Topps Mickey Mantle #311 (SGC 9.5)", price: 12600000, category: "Collectibles", wiki: "Mickey Mantle" },
  { title: "T206 Honus Wagner Baseball Card", price: 7250000, category: "Collectibles", wiki: "T206 Honus Wagner" },
  { title: "2003 Upper Deck Exquisite LeBron James Rookie Patch Auto", price: 5200000, category: "Collectibles", wiki: "LeBron James" },
  { title: "1986 Fleer Michael Jordan #57 Rookie Card (PSA 10)", price: 420000, category: "Collectibles", wiki: "Michael Jordan" },
  { title: "2000 Playoff Contenders Tom Brady Championship Ticket Auto", price: 3100000, category: "Collectibles", wiki: "Tom Brady" },
  { title: "1979 O-Pee-Chee Wayne Gretzky #18 Rookie Card (PSA 10)", price: 3750000, category: "Collectibles", wiki: "Wayne Gretzky" },
  { title: "2017 Panini National Treasures Patrick Mahomes Rookie Patch Auto", price: 4300000, category: "Collectibles", wiki: "Patrick Mahomes" },
  { title: "1951 Bowman Willie Mays #305 Rookie Card (PSA 9)", price: 450000, category: "Collectibles", wiki: "Willie Mays" },
  { title: "2009 Bowman Chrome Draft Mike Trout Superfractor Auto", price: 3930000, category: "Collectibles", wiki: "Mike Trout" },
  { title: "1958 Alifabolaget Pele #635 Rookie Card (PSA 9)", price: 1330000, category: "Collectibles", wiki: "Pelé" },

  // 21 - 30: Collector LEGO Sets (Retail MSRP)
  { title: "LEGO Star Wars UCS Millennium Falcon (75192)", price: 850, category: "Collectibles", wiki: "Lego Star Wars" },
  { title: "LEGO Star Wars UCS AT-AT (75313)", price: 850, category: "Collectibles", wiki: "AT-AT" },
  { title: "LEGO Icons Titanic (10294)", price: 680, category: "Collectibles", wiki: "RMS Titanic" },
  { title: "LEGO Icons Eiffel Tower (10307)", price: 630, category: "Collectibles", wiki: "Eiffel Tower" },
  { title: "LEGO Lord of the Rings Rivendell (10316)", price: 500, category: "Collectibles", wiki: "Rivendell" },
  { title: "LEGO Harry Potter Hogwarts Castle (71043)", price: 470, category: "Collectibles", wiki: "Hogwarts" },
  { title: "LEGO Technic Bugatti Chiron (42083)", price: 350, category: "Collectibles", wiki: "Lego Technic" },
  { title: "LEGO Architecture Taj Mahal (21056)", price: 120, category: "Collectibles", wiki: "Lego Architecture" },
  { title: "LEGO Ideas NASA Apollo Saturn V (92176)", price: 120, category: "Collectibles", wiki: "Saturn V" },
  { title: "LEGO Star Wars UCS Venator-Class Republic Attack Cruiser (75367)", price: 650, category: "Collectibles", wiki: "Lego Star Wars" },

  // 31 - 40: Key Comic Books (Auction Record Values)
  { title: "Action Comics #1 (1938 First Appearance of Superman)", price: 6000000, category: "Collectibles", wiki: "Action Comics 1" },
  { title: "Detective Comics #27 (1939 First Appearance of Batman)", price: 1740000, category: "Collectibles", wiki: "Detective Comics 27" },
  { title: "Amazing Fantasy #15 (1962 First Appearance of Spider-Man)", price: 3600000, category: "Collectibles", wiki: "Amazing Fantasy" },
  { title: "Captain America Comics #1 (1941)", price: 3120000, category: "Collectibles", wiki: "Captain America Comics" },
  { title: "The Incredible Hulk #1 (1962)", price: 490000, category: "Collectibles", wiki: "Hulk" },
  { title: "The X-Men #1 (1963)", price: 872000, category: "Collectibles", wiki: "The X-Men" },
  { title: "Fantastic Four #1 (1961)", price: 1500000, category: "Collectibles", wiki: "Fantastic Four" },
  { title: "All-Star Comics #8 (1941 First Appearance of Wonder Woman)", price: 1620000, category: "Collectibles", wiki: "All-Star Comics" },
  { title: "Giant-Size X-Men #1 (1975)", price: 35000, category: "Collectibles", wiki: "Giant-Size X-Men" },
  { title: "The Incredible Hulk #181 (1974 First Full Wolverine)", price: 150000, category: "Collectibles", wiki: "Wolverine (character)" },

  // 41 - 50: Sealed Retro Video Games & Rare Cartridges
  { title: "Super Mario 64 Sealed Copy (Wata 9.8 A++)", price: 1560000, category: "Collectibles", wiki: "Super Mario 64" },
  { title: "Super Mario Bros. NES Sealed Hangtab Copy (Wata 9.6 A+)", price: 2000000, category: "Collectibles", wiki: "Super Mario Bros." },
  { title: "The Legend of Zelda NES Sealed Copy (Wata 9.0 A)", price: 870000, category: "Collectibles", wiki: "The Legend of Zelda (video game)" },
  { title: "Nintendo World Championships 1990 Gold Cartridge", price: 250000, category: "Collectibles", wiki: "Nintendo World Championships" },
  { title: "Stadium Events NES Factory Sealed Copy", price: 42000, category: "Collectibles", wiki: "Stadium Events" },
  { title: "Chrono Trigger SNES Sealed Copy (Wata 9.6 A++)", price: 96000, category: "Collectibles", wiki: "Chrono Trigger" },
  { title: "Pokemon Red Version Game Boy Sealed (Wata 9.8 A++)", price: 84000, category: "Collectibles", wiki: "Pokémon Red, Blue, and Yellow" },
  { title: "EarthBound SNES Big Box Complete in Box", price: 2800, category: "Collectibles", wiki: "EarthBound" },
  { title: "Neo Geo AES Metal Slug English Cartridge", price: 25000, category: "Collectibles", wiki: "Metal Slug (1996 video game)" },
  { title: "Nintendo PlayStation Prototype Console", price: 360000, category: "Collectibles", wiki: "Super NES CD-ROM" },

  // 51 - 60: Rare Coins & Precious Metal Bullion
  { title: "1933 Saint-Gaudens Double Eagle $20 Gold Coin", price: 18872250, category: "Collectibles", wiki: "1933 double eagle" },
  { title: "1794 Flowing Hair Silver Dollar", price: 12000000, category: "Collectibles", wiki: "Flowing Hair dollar" },
  { title: "1913 Liberty Head Nickel (V Nickel)", price: 4200000, category: "Collectibles", wiki: "1913 Liberty Head nickel" },
  { title: "1804 Draped Bust Silver Dollar (Class I)", price: 7680000, category: "Collectibles", wiki: "1804 dollar" },
  { title: "1909-S VDB Lincoln Wheat Cent (MS-67 Red)", price: 115000, category: "Collectibles", wiki: "1909-S VDB Lincoln Cent" },
  { title: "1955 Doubled Die Obverse Lincoln Cent (MS-65 Red)", price: 65000, category: "Collectibles", wiki: "1955 doubled die cent" },
  { title: "American Gold Eagle 1 oz Bullion Coin", price: 2750, category: "Collectibles", wiki: "American Gold Eagle" },
  { title: "South African Krugerrand 1 oz Gold Coin", price: 2720, category: "Collectibles", wiki: "Krugerrand" },
  { title: "American Silver Eagle 1 oz Bullion Coin", price: 36, category: "Collectibles", wiki: "American Silver Eagle" },
  { title: "1893-S Morgan Silver Dollar (MS-65)", price: 350000, category: "Collectibles", wiki: "Morgan dollar" },

  // 61 - 70: Rare Stamps & Historical Documents
  { title: "British Guiana 1c Magenta Postage Stamp (1856)", price: 8307000, category: "Collectibles", wiki: "British Guiana 1c magenta" },
  { title: "Treskilling Yellow Swedish Postage Stamp (1855)", price: 2300000, category: "Collectibles", wiki: "Treskilling Yellow" },
  { title: "Inverted Jenny 24-Cent US Airmail Stamp (1918)", price: 2000000, category: "Collectibles", wiki: "Inverted Jenny" },
  { title: "Mauritius Post Office Two Pence Blue Stamp (1847)", price: 1400000, category: "Collectibles", wiki: "Mauritius \"Post Office\" stamps" },
  { title: "1840 Penny Black First Postage Stamp (Unused Mint)", price: 12000, category: "Collectibles", wiki: "Penny Black" },
  { title: "Apple-1 Computer Signed by Steve Wozniak (Working)", price: 450000, category: "Collectibles", wiki: "Apple I" },
  { title: "Original Apple Computer Company Founding Contract (1976)", price: 1597500, category: "Collectibles", wiki: "Apple Inc." },
  { title: "First Printing of the US Constitution (1787)", price: 43200000, category: "Collectibles", wiki: "Constitution of the United States" },
  { title: "Signed Abraham Lincoln Emancipation Proclamation Copy", price: 2170000, category: "Collectibles", wiki: "Emancipation Proclamation" },
  { title: "Albert Einstein Hand-Written God Letter (1954)", price: 2892500, category: "Collectibles", wiki: "Religious and philosophical views of Albert Einstein" },

  // 71 - 80: Designer Toys, Vinyl Figures & Pop Culture Replicas
  { title: "KAWS Companion Open Edition Vinyl Figure (11-Inch)", price: 380, category: "Collectibles", wiki: "Kaws" },
  { title: "KAWS Companion 4-Foot Fiberglass Sculpture", price: 145000, category: "Collectibles", wiki: "Kaws" },
  { title: "Medicom BE@RBRICK 1000% Designer Vinyl Figure", price: 650, category: "Collectibles", wiki: "Bearbrick" },
  { title: "Medicom BE@RBRICK 400% & 100% Set", price: 180, category: "Collectibles", wiki: "Bearbrick" },
  { title: "Funko Pop! Willy Wonka & Oompa Loompa Golden Ticket 2-Pack", price: 100000, category: "Collectibles", wiki: "Funko" },
  { title: "Funko Pop! Star Wars Holographic Darth Maul (2012 SDCC)", price: 6500, category: "Collectibles", wiki: "Darth Maul" },
  { title: "Hot Toys Iron Man Mark LXXXV 1/6 Scale Diecast Figure", price: 425, category: "Collectibles", wiki: "Hot Toys" },
  { title: "Star Wars Black Series Force FX Elite Luke Skywalker Lightsaber", price: 279, category: "Collectibles", wiki: "Lightsaber" },
  { title: "Original 1978 Kenner Star Wars Jawa Vinyl Cape Action Figure", price: 28000, category: "Collectibles", wiki: "Kenner Star Wars action figures" },
  { title: "1959 Original Debut Blonde Ponytail Barbie Doll (Mint)", price: 27450, category: "Collectibles", wiki: "Barbie" },

  // 81 - 90: Iconic Sports & Music Memorabilia
  { title: "Michael Jordan 1998 NBA Finals Game 1 Last Dance Jersey", price: 10091000, category: "Collectibles", wiki: "Michael Jordan" },
  { title: "Babe Ruth 1932 Called Shot Game-Worn Yankees Jersey", price: 24120000, category: "Collectibles", wiki: "Babe Ruth's called shot" },
  { title: "Diego Maradona 1986 Hand of God Match-Worn Jersey", price: 9280000, category: "Collectibles", wiki: "The hand of God" },
  { title: "Mark McGwire 70th Home Run Baseball (1998)", price: 3005000, category: "Collectibles", wiki: "Mark McGwire" },
  { title: "Official MLB Game Baseball Signed by Babe Ruth", price: 85000, category: "Collectibles", wiki: "Babe Ruth" },
  { title: "Kurt Cobain 1993 MTV Unplugged Martin D-18E Guitar", price: 6010000, category: "Collectibles", wiki: "MTV Unplugged in New York" },
  { title: "David Gilmour Black Strat Fender Stratocaster Guitar", price: 3975000, category: "Collectibles", wiki: "The Black Strat" },
  { title: "Michael Jackson Thriller Music Video Red Leather Jacket", price: 1800000, category: "Collectibles", wiki: "Michael Jackson's Thriller jacket" },
  { title: "The Beatles White Album Vinyl #0000001 (Ringo Starr Copy)", price: 790000, category: "Collectibles", wiki: "The Beatles (album)" },
  { title: "Original 1977 Star Wars Style A Theatrical Movie Poster", price: 3500, category: "Collectibles", wiki: "Star Wars (film)" },

  // 91 - 100: Fine Art Prints, Fossils & Museum Collectibles
  { title: "Stan the Tyrannosaurus Rex Complete Fossil Skeleton", price: 31800000, category: "Collectibles", wiki: "Stan (dinosaur)" },
  { title: "Sue the Tyrannosaurus Rex Fossil Skeleton", price: 8360000, category: "Collectibles", wiki: "Sue (dinosaur)" },
  { title: "Authentic Megalodon Fossil Shark Tooth (6-Inch Museum Grade)", price: 2500, category: "Collectibles", wiki: "Megalodon" },
  { title: "Banksy Girl with Balloon Signed Screenprint", price: 350000, category: "Collectibles", wiki: "Girl with Balloon" },
  { title: "Andy Warhol Campbell's Soup Cans Signed Screenprint", price: 75000, category: "Collectibles", wiki: "Campbell's Soup Cans" },
  { title: "Takashi Murakami Signed Limited Edition Offset Lithograph", price: 2800, category: "Collectibles", wiki: "Takashi Murakami" },
  { title: "1945 Romanee-Conti Grand Cru Burgundy Wine Bottle", price: 558000, category: "Collectibles", wiki: "Domaine de la Romanée-Conti" },
  { title: "The Macallan 1926 Fine and Rare 60-Year-Old Whisky", price: 2700000, category: "Collectibles", wiki: "The Macallan" },
  { title: "Honus Wagner Game-Used Louisville Slugger Baseball Bat", price: 1200000, category: "Collectibles", wiki: "Honus Wagner" },
  { title: "Apollo 11 Lunar Surface Flown Checklist Page", price: 745000, category: "Collectibles", wiki: "Apollo 11" }
);

/* ----------------------------------------------------------------------------
   BATCH 8 OF 10: SPORTS & GEAR (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Bicycles & Cycling Gear
  { title: "Specialized S-Works Tarmac SL8 Road Bike", price: 14000, category: "Sports & Gear", wiki: "Specialized Bicycle Components" },
  { title: "Trek Domane SL 5 Road Bike", price: 3500, category: "Sports & Gear", wiki: "Trek Bicycle Corporation" },
  { title: "Brompton C Line Explore Folding Bike", price: 1850, category: "Sports & Gear", wiki: "Brompton Bicycle" },
  { title: "Peloton Bike+ Indoor Exercise Bike", price: 2495, category: "Sports & Gear", wiki: "Peloton Interactive" },
  { title: "Super73-S2 Electric Fat-Tire Bike", price: 3295, category: "Sports & Gear", wiki: "Electric bicycle" },
  { title: "Wahoo KICKR Smart Bike Trainer", price: 1300, category: "Sports & Gear", wiki: "Bicycle trainer" },
  { title: "Garmin Edge 1040 Solar Cycling Computer", price: 750, category: "Sports & Gear", wiki: "Garmin" },
  { title: "Giro Aether Spherical Cycling Helmet", price: 325, category: "Sports & Gear", wiki: "Bicycle helmet" },
  { title: "Shimano Dura-Ace R9200 Road Groupset", price: 4300, category: "Sports & Gear", wiki: "Shimano" },
  { title: "Kryptonite New York Fahgettaboudit U-Lock", price: 135, category: "Sports & Gear", wiki: "Bicycle lock" },

  // 11 - 20: Golf Clubs, Balls & Launch Monitors
  { title: "Titleist Pro V1 Golf Balls (1 Dozen)", price: 55, category: "Sports & Gear", wiki: "Titleist" },
  { title: "TaylorMade Qi10 Max Driver", price: 600, category: "Sports & Gear", wiki: "TaylorMade Golf" },
  { title: "Callaway Paradym Ai Smoke Driver", price: 600, category: "Sports & Gear", wiki: "Callaway Golf" },
  { title: "Scotty Cameron Super Select Newport 2 Putter", price: 450, category: "Sports & Gear", wiki: "Scotty Cameron" },
  { title: "Titleist Vokey Design SM10 Wedge", price: 189, category: "Sports & Gear", wiki: "Titleist" },
  { title: "Ping G430 Max 10K Driver", price: 600, category: "Sports & Gear", wiki: "Ping (golf)" },
  { title: "Bushnell Pro X3+ Golf Laser Rangefinder", price: 600, category: "Sports & Gear", wiki: "Rangefinder" },
  { title: "TrackMan 4 Dual Radar Golf Launch Monitor", price: 24995, category: "Sports & Gear", wiki: "TrackMan" },
  { title: "Sun Mountain C-130 Golf Cart Bag", price: 280, category: "Sports & Gear", wiki: "Golf bag" },
  { title: "FootJoy Premiere Series Packard Golf Shoes", price: 220, category: "Sports & Gear", wiki: "FootJoy" },

  // 21 - 30: Camping & Backpacking Gear
  { title: "Coleman Sundome 4-Person Camping Tent", price: 110, category: "Sports & Gear", wiki: "Coleman (brand)" },
  { title: "Big Agnes Copper Spur HV UL2 Backpacking Tent", price: 550, category: "Sports & Gear", wiki: "Tent" },
  { title: "Osprey Atmos AG 65 Backpacking Pack", price: 340, category: "Sports & Gear", wiki: "Osprey Packs" },
  { title: "Therm-a-Rest NeoAir XLite NXT Sleeping Pad", price: 210, category: "Sports & Gear", wiki: "Therm-a-Rest" },
  { title: "Jetboil Flash Camping Stove System", price: 130, category: "Sports & Gear", wiki: "Jetboil" },
  { title: "Black Diamond Spot 400 Headlamp", price: 50, category: "Sports & Gear", wiki: "Black Diamond Equipment" },
  { title: "Sawyer Squeeze Water Filtration System", price: 46, category: "Sports & Gear", wiki: "Portable water purification" },
  { title: "Garmin inReach Mini 2 Satellite Communicator", price: 400, category: "Sports & Gear", wiki: "Garmin" },
  { title: "Helinox Chair One Packable Camp Chair", price: 110, category: "Sports & Gear", wiki: "Folding chair" },
  { title: "BioLite CampStove 2+ Wood Burning Electricity Generator", price: 150, category: "Sports & Gear", wiki: "BioLite" },

  // 31 - 40: Water Sports, Surfing & Watercraft
  { title: "Oru Kayak Bay ST Foldable Kayak", price: 1499, category: "Sports & Gear", wiki: "Folding kayak" },
  { title: "Hobie Mirage Pro Angler 14 Fishing Kayak", price: 4999, category: "Sports & Gear", wiki: "Hobie Cat" },
  { title: "Red Paddle Co 10'6\" Ride Inflatable Paddle Board", price: 1199, category: "Sports & Gear", wiki: "Standup paddleboarding" },
  { title: "Channel Islands CI Pro Shortboard Surfboard", price: 865, category: "Sports & Gear", wiki: "Surfboard" },
  { title: "O'Neill Hyperfreak 4/3mm Chest Zip Wetsuit", price: 360, category: "Sports & Gear", wiki: "Wetsuit" },
  { title: "Cressi Frog Plus Scuba Diving Fins", price: 95, category: "Sports & Gear", wiki: "Swimfin" },
  { title: "Suunto D5 Wrist Scuba Dive Computer", price: 799, category: "Sports & Gear", wiki: "Dive computer" },
  { title: "Sea-Doo Spark Trixx Personal Watercraft", price: 9099, category: "Sports & Gear", wiki: "Sea-Doo" },
  { title: "Yamaha WaveRunner FX Cruiser SVHO", price: 19499, category: "Sports & Gear", wiki: "WaveRunner" },
  { title: "Intex Challenger K2 Inflatable 2-Person Kayak", price: 150, category: "Sports & Gear", wiki: "Inflatable boat" },

  // 41 - 50: Winter Sports (Skiing & Snowboarding)
  { title: "Burton Custom Camber Snowboard", price: 660, category: "Sports & Gear", wiki: "Burton Snowboards" },
  { title: "Salomon QST 98 All-Mountain Skis", price: 650, category: "Sports & Gear", wiki: "Salomon Group" },
  { title: "Rossignol Hero Elite ST Ti Racing Skis", price: 1100, category: "Sports & Gear", wiki: "Skis Rossignol" },
  { title: "Oakley Flight Deck L Snow Goggles", price: 221, category: "Sports & Gear", wiki: "Oakley, Inc." },
  { title: "Smith Vantage MIPS Snow Helmet", price: 270, category: "Sports & Gear", wiki: "Ski helmet" },
  { title: "Lange RX 120 Alpine Ski Boots", price: 750, category: "Sports & Gear", wiki: "Ski boot" },
  { title: "Burton Step On Re:Flex Snowboard Bindings", price: 300, category: "Sports & Gear", wiki: "Snowboard" },
  { title: "MSR Lightning Ascent Snowshoes", price: 360, category: "Sports & Gear", wiki: "Snowshoe" },
  { title: "Black Diamond Recon Stretch Ski Shell Jacket", price: 450, category: "Sports & Gear", wiki: "Black Diamond Equipment" },
  { title: "Ski-Doo Summit X Turbo R Snowmobile", price: 19549, category: "Sports & Gear", wiki: "Ski-Doo" },

  // 51 - 60: Strength Training & Home Gym Equipment
  { title: "Concept2 RowErg Indoor Rowing Machine", price: 990, category: "Sports & Gear", wiki: "Concept2" },
  { title: "Rogue Ohio Power Bar (20kg Barbell)", price: 315, category: "Sports & Gear", wiki: "Rogue Fitness" },
  { title: "Bowflex SelectTech 552 Adjustable Dumbbells (Pair)", price: 429, category: "Sports & Gear", wiki: "Bowflex" },
  { title: "PowerBlock Elite EXP Stage 1 Adjustable Dumbbells", price: 449, category: "Sports & Gear", wiki: "Dumbbell" },
  { title: "Kettlebell Kings Powder Coat Kettlebell (24kg)", price: 135, category: "Sports & Gear", wiki: "Kettlebell" },
  { title: "TRX PRO4 Suspension Trainer System", price: 270, category: "Sports & Gear", wiki: "TRX System" },
  { title: "Rogue Echo Bike V3.0 Air Bike", price: 895, category: "Sports & Gear", wiki: "Stationary bicycle" },
  { title: "Tonal Smart Home Gym Wall System", price: 3995, category: "Sports & Gear", wiki: "Strength training" },
  { title: "Hydrow Pro Connected Rower", price: 2495, category: "Sports & Gear", wiki: "Indoor rower" },
  { title: "Eleiko IWF Weightlifting Competition Bumper Plate Set", price: 3200, category: "Sports & Gear", wiki: "Eleiko" },

  // 61 - 70: Racquet Sports (Tennis, Pickleball & Table Tennis)
  { title: "Wilson Pro Staff 97 v14 Tennis Racket", price: 279, category: "Sports & Gear", wiki: "Wilson Sporting Goods" },
  { title: "Babolat Pure Aero Tennis Racket", price: 259, category: "Sports & Gear", wiki: "Babolat" },
  { title: "Yonex EZONE 98 Tennis Racket", price: 269, category: "Sports & Gear", wiki: "Yonex" },
  { title: "Joola Ben Johns Perseus CFS 16 Pickleball Paddle", price: 250, category: "Sports & Gear", wiki: "Pickleball" },
  { title: "Selkirk Vanguard Power Air Invikta Pickleball Paddle", price: 250, category: "Sports & Gear", wiki: "Pickleball" },
  { title: "Penn Championship Extra Duty Tennis Balls (3-Ball Can)", price: 4, category: "Sports & Gear", wiki: "Tennis ball" },
  { title: "Wilson US Open Tournament Tennis Ball Case (24 Cans)", price: 115, category: "Sports & Gear", wiki: "Wilson Sporting Goods" },
  { title: "Butterfly Viscaria Table Tennis Blade", price: 185, category: "Sports & Gear", wiki: "Butterfly (table tennis)" },
  { title: "STIGA Advantage Pro Indoor Table Tennis Table", price: 699, category: "Sports & Gear", wiki: "Stiga" },
  { title: "Yonex Astrox 100 ZZ Badminton Racket", price: 290, category: "Sports & Gear", wiki: "Yonex" },

  // 71 - 80: Team Sports (Basketball, Football, Baseball & Soccer)
  { title: "Wilson Official NBA Authentic Game Basketball", price: 250, category: "Sports & Gear", wiki: "Basketball (ball)" },
  { title: "Spalding NBA Street Outdoor Basketball", price: 25, category: "Sports & Gear", wiki: "Spalding" },
  { title: "Wilson Official NFL The Duke Game Football", price: 150, category: "Sports & Gear", wiki: "The Duke (football)" },
  { title: "Riddell SpeedFlex Adult Football Helmet", price: 499, category: "Sports & Gear", wiki: "Football helmet" },
  { title: "Rawlings Heart of the Hide Baseball Glove", price: 300, category: "Sports & Gear", wiki: "Rawlings" },
  { title: "DeMarini Voodoo One BBCOR Baseball Bat", price: 400, category: "Sports & Gear", wiki: "DeMarini" },
  { title: "Rawlings Official Major League Baseball (Single Ball)", price: 25, category: "Sports & Gear", wiki: "Baseball (ball)" },
  { title: "Adidas Euro 2024 Fussballliebe Official Match Soccer Ball", price: 170, category: "Sports & Gear", wiki: "Adidas" },
  { title: "Nike Mercurial Superfly 9 Elite Soccer Cleats", price: 285, category: "Sports & Gear", wiki: "Nike Mercurial" },
  { title: "Bauer Vapor Hyperlite 2 Ice Hockey Stick", price: 340, category: "Sports & Gear", wiki: "Bauer Hockey" },

  // 81 - 90: Fishing & Archery Gear
  { title: "Shimano Stella FK Spinning Fishing Reel", price: 750, category: "Sports & Gear", wiki: "Shimano" },
  { title: "Penn Battle III Spinning Reel", price: 130, category: "Sports & Gear", wiki: "Penn Fishing" },
  { title: "Ugly Stik GX2 Spinning Fishing Rod", price: 50, category: "Sports & Gear", wiki: "Ugly Stik" },
  { title: "St. Croix Legend Tournament Bass Casting Rod", price: 320, category: "Sports & Gear", wiki: "St. Croix Rods" },
  { title: "Garmin Echomap UHD2 93sv Fishfinder", price: 1099, category: "Sports & Gear", wiki: "Fishfinder" },
  { title: "Plano Guide Series 3700 Tackle Bag", price: 95, category: "Sports & Gear", wiki: "Tackle box" },
  { title: "Orvis Clearwater Fly Fishing Rod Outfit", price: 429, category: "Sports & Gear", wiki: "Orvis" },
  { title: "Hoyt VTM 31 Compound Bow", price: 1350, category: "Sports & Gear", wiki: "Hoyt Archery" },
  { title: "Mathews LIFT 29.5 Compound Bow", price: 1349, category: "Sports & Gear", wiki: "Mathews Archery" },
  { title: "Rapala Original Floating Minnow Fishing Lure", price: 10, category: "Sports & Gear", wiki: "Rapala" },

  // 91 - 100: Combat Sports, Skateboarding & Climbing Gear
  { title: "Cleto Reyes Hook and Loop Leather Boxing Gloves", price: 235, category: "Sports & Gear", wiki: "Cleto Reyes" },
  { title: "Winning MS-600 Pro Lace-Up Boxing Gloves", price: 490, category: "Sports & Gear", wiki: "Winning (boxing)" },
  { title: "Everlast Powerlock2 Pro Training Gloves", price: 100, category: "Sports & Gear", wiki: "Everlast (boxing)" },
  { title: "Century Wavemaster XXL Freestanding Punching Bag", price: 360, category: "Sports & Gear", wiki: "Punching bag" },
  { title: "Powell-Peralta Ripper Complete Skateboard", price: 125, category: "Sports & Gear", wiki: "Powell-Peralta" },
  { title: "Independent Stage 11 Standard Skateboard Trucks (Pair)", price: 56, category: "Sports & Gear", wiki: "Independent Truck Company" },
  { title: "Bones Reds Skateboard Bearings (8-Pack)", price: 20, category: "Sports & Gear", wiki: "Skateboard" },
  { title: "Boosted Stealth Electric Longboard", price: 1599, category: "Sports & Gear", wiki: "Boosted (company)" },
  { title: "Innova DX Aviar Putt & Approach Disc Golf Disc", price: 12, category: "Sports & Gear", wiki: "Innova Discs" },
  { title: "Petzl Grigri Belay Device", price: 110, category: "Sports & Gear", wiki: "Grigri" }
);

/* ----------------------------------------------------------------------------
   BATCH 9 OF 10: FOOD & DINING (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Iconic Fast Food & Casual Meals
  { title: "McDonald's Big Mac Meal", price: 11, category: "Food & Dining", wiki: "Big Mac" },
  { title: "Chick-fil-A Original Chicken Sandwich Meal", price: 10, category: "Food & Dining", wiki: "Chick-fil-A" },
  { title: "In-N-Out Double-Double Burger Meal", price: 11, category: "Food & Dining", wiki: "In-N-Out Burger" },
  { title: "Shake Shack Double ShackBurger", price: 13, category: "Food & Dining", wiki: "Shake Shack" },
  { title: "Chipotle Chicken Burrito Bowl", price: 11, category: "Food & Dining", wiki: "Chipotle Mexican Grill" },
  { title: "Five Guys Bacon Cheeseburger", price: 13, category: "Food & Dining", wiki: "Five Guys" },
  { title: "Panda Express Bigger Plate Meal", price: 13, category: "Food & Dining", wiki: "Panda Express" },
  { title: "Taco Bell Crunchwrap Supreme", price: 6, category: "Food & Dining", wiki: "Crunchwrap Supreme" },
  { title: "Subway Footlong Italian B.M.T.", price: 11, category: "Food & Dining", wiki: "Subway (restaurant)" },
  { title: "Raising Cane's The Box Combo", price: 12, category: "Food & Dining", wiki: "Raising Cane's Chicken Fingers" },

  // 11 - 20: Pizza, Sandwiches & Bakery Classics
  { title: "Domino's Large Pepperoni Pizza", price: 16, category: "Food & Dining", wiki: "Domino's" },
  { title: "New York City Classic Cheese Pizza Slice", price: 4, category: "Food & Dining", wiki: "New York-style pizza" },
  { title: "Chicago Deep-Dish Pepperoni Pizza (Large)", price: 34, category: "Food & Dining", wiki: "Chicago-style pizza" },
  { title: "Authentic Neapolitan Margherita Pizza in Naples", price: 12, category: "Food & Dining", wiki: "Neapolitan pizza" },
  { title: "Katz's Delicatessen Pastrami on Rye Sandwich", price: 28, category: "Food & Dining", wiki: "Katz's Delicatessen" },
  { title: "Philly Cheesesteak Sandwich", price: 14, category: "Food & Dining", wiki: "Cheesesteak" },
  { title: "Maine Lobster Roll", price: 32, category: "Food & Dining", wiki: "Lobster roll" },
  { title: "Krispy Kreme Original Glazed Dozen Doughnuts", price: 15, category: "Food & Dining", wiki: "Krispy Kreme" },
  { title: "Cinnabon Classic Cinnamon Roll", price: 6, category: "Food & Dining", wiki: "Cinnabon" },
  { title: "Paris Artisanal Butter Croissant", price: 3, category: "Food & Dining", wiki: "Croissant" },

  // 21 - 30: Coffee, Tea & Specialty Drinks
  { title: "Starbucks Grande Caramel Macchiato", price: 6, category: "Food & Dining", wiki: "Starbucks" },
  { title: "Dunkin' Medium Iced Coffee", price: 4, category: "Food & Dining", wiki: "Dunkin'" },
  { title: "Ceremonial Grade Uji Matcha Powder Tin (40g)", price: 45, category: "Food & Dining", wiki: "Matcha" },
  { title: "Kopi Luwak Wild Civet Coffee Beans (1 lb)", price: 250, category: "Food & Dining", wiki: "Kopi luwak" },
  { title: "Jamaican Blue Mountain Roasted Coffee Beans (1 lb)", price: 85, category: "Food & Dining", wiki: "Jamaican Blue Mountain Coffee" },
  { title: "Panama Geisha Specialty Coffee Beans (12 oz)", price: 120, category: "Food & Dining", wiki: "Geisha (coffee)" },
  { title: "Taiwanese Brown Sugar Boba Milk Tea", price: 7, category: "Food & Dining", wiki: "Bubble tea" },
  { title: "Erewhon Hailey Bieber Strawberry Glaze Smoothie", price: 20, category: "Food & Dining", wiki: "Erewhon Market" },
  { title: "San Pellegrino Sparkling Mineral Water (12-Pack Glass Bottles)", price: 28, category: "Food & Dining", wiki: "S.Pellegrino" },
  { title: "Mexican Coca-Cola Glass Bottle (24-Pack Case)", price: 38, category: "Food & Dining", wiki: "Mexican Coke" },

  // 31 - 40: World Street Food & Comfort Classics
  { title: "Authentic Tonkotsu Ramen Bowl in Tokyo", price: 12, category: "Food & Dining", wiki: "Tonkotsu ramen" },
  { title: "Vietnamese Beef Pho Noodle Soup Bowl", price: 15, category: "Food & Dining", wiki: "Pho" },
  { title: "Korean BBQ Galbi Short Rib Dinner for Two", price: 75, category: "Food & Dining", wiki: "Galbi" },
  { title: "Peking Duck Whole Roast Dinner", price: 85, category: "Food & Dining", wiki: "Peking duck" },
  { title: "Dim Sum Brunch Feast for Two", price: 55, category: "Food & Dining", wiki: "Dim sum" },
  { title: "Traditional Belgian Liege Waffle with Toppings", price: 8, category: "Food & Dining", wiki: "Belgian waffle" },
  { title: "Churros with Hot Chocolate in Madrid", price: 9, category: "Food & Dining", wiki: "Churro" },
  { title: "Street Tacos Al Pastor Plate (4 Tacos)", price: 12, category: "Food & Dining", wiki: "Al pastor" },
  { title: "Authentic Greek Gyro Pita Wrap", price: 11, category: "Food & Dining", wiki: "Gyros" },
  { title: "British Fish and Chips Pub Meal", price: 19, category: "Food & Dining", wiki: "Fish and chips" },

  // 41 - 50: Steaks, Seafood & Fine Dining Cuts
  { title: "Japanese A5 Miyazaki Wagyu Ribeye Steak (16 oz)", price: 240, category: "Food & Dining", wiki: "Wagyu" },
  { title: "Kobe Beef Sirloin Steak Dinner in Kobe", price: 280, category: "Food & Dining", wiki: "Kobe beef" },
  { title: "USDA Prime Dry-Aged Porterhouse Steak (32 oz)", price: 145, category: "Food & Dining", wiki: "T-bone steak" },
  { title: "Peter Luger Steak for Two", price: 140, category: "Food & Dining", wiki: "Peter Luger Steak House" },
  { title: "Alaskan King Crab Legs (2 lbs)", price: 130, category: "Food & Dining", wiki: "Red king crab" },
  { title: "Fresh Maine Live Lobster Dinner (2 lb)", price: 65, category: "Food & Dining", wiki: "American lobster" },
  { title: "East Coast Raw Oysters on the Half Shell (1 Dozen)", price: 42, category: "Food & Dining", wiki: "Oyster" },
  { title: "Bluefin Otoro Fatty Tuna Sashimi Plate", price: 68, category: "Food & Dining", wiki: "Pacific bluefin tuna" },
  { title: "Grilled Chilean Sea Bass Entree", price: 54, category: "Food & Dining", wiki: "Patagonian toothfish" },
  { title: "Beef Wellington Fine Dining Entree", price: 78, category: "Food & Dining", wiki: "Beef Wellington" },

  // 51 - 60: Gourmet Delicacies & Rare Ingredients
  { title: "Petrossian Royal Ossetra Caviar Tin (50g)", price: 295, category: "Food & Dining", wiki: "Ossetra" },
  { title: "Almas Beluga Caviar Tin (100g)", price: 1800, category: "Food & Dining", wiki: "Beluga caviar" },
  { title: "Fresh Italian Alba White Truffle (100g)", price: 550, category: "Food & Dining", wiki: "Tuber magnatum" },
  { title: "French Perigord Black Truffle (100g)", price: 220, category: "Food & Dining", wiki: "Tuber melanosporum" },
  { title: "Authentic Iranian Sargol Saffron Threads (10g)", price: 95, category: "Food & Dining", wiki: "Saffron" },
  { title: "Parmigiano Reggiano 36-Month Aged Whole Wheel (85 lbs)", price: 1400, category: "Food & Dining", wiki: "Parmigiano Reggiano" },
  { title: "Jamon Iberico de Bellota Whole Bone-In Ham Leg", price: 1250, category: "Food & Dining", wiki: "Jamón ibérico" },
  { title: "Aceto Balsamico Tradizionale di Modena DOP (25-Year Aged)", price: 180, category: "Food & Dining", wiki: "Traditional balsamic vinegar" },
  { title: "Madagascar Bourbon Whole Vanilla Beans (10-Pack)", price: 32, category: "Food & Dining", wiki: "Vanilla" },
  { title: "Yubari King Melon Pair (Japanese Luxury Fruit)", price: 300, category: "Food & Dining", wiki: "Yubari King" },

  // 61 - 70: Chocolate, Pastries & Luxury Desserts
  { title: "La Maison du Chocolat Luxury Gift Box (40 Pieces)", price: 135, category: "Food & Dining", wiki: "La Maison du Chocolat" },
  { title: "Laduree Paris Gift Box of 18 Assorted Macarons", price: 68, category: "Food & Dining", wiki: "Ladurée" },
  { title: "Pierre Herme Ispahan Rose Macaron Pastry", price: 12, category: "Food & Dining", wiki: "Pierre Hermé" },
  { title: "Godiva Goldmark Assorted Chocolate Gift Box (27 Pieces)", price: 45, category: "Food & Dining", wiki: "Godiva Chocolatier" },
  { title: "Lindt Lindor Milk Chocolate Truffles Bag (15.2 oz)", price: 16, category: "Food & Dining", wiki: "Lindt" },
  { title: "Toblerone Swiss Milk Chocolate Jumbo Bar (4.5 kg)", price: 140, category: "Food & Dining", wiki: "Toblerone" },
  { title: "Ferrero Rocher Fine Hazelnut Chocolates (48-Count Box)", price: 26, category: "Food & Dining", wiki: "Ferrero Rocher" },
  { title: "Ben & Jerry's Half Baked Ice Cream Pint", price: 6, category: "Food & Dining", wiki: "Ben & Jerry's" },
  { title: "Haagen-Dazs Belgian Chocolate Ice Cream Pint", price: 6, category: "Food & Dining", wiki: "Häagen-Dazs" },
  { title: "NYC Magnolia Bakery Classic Banana Pudding (Large)", price: 10, category: "Food & Dining", wiki: "Magnolia Bakery" },

  // 71 - 80: Michelin-Starred & World-Famous Tasting Menus
  { title: "Noma Copenhagen Seasonal Tasting Menu", price: 580, category: "Food & Dining", wiki: "Noma (restaurant)" },
  { title: "Osteria Francescana 12-Course Tasting Menu in Modena", price: 390, category: "Food & Dining", wiki: "Osteria Francescana" },
  { title: "The French Laundry Chef's Tasting Menu in Napa Valley", price: 390, category: "Food & Dining", wiki: "The French Laundry" },
  { title: "Eleven Madison Park Plant-Based Tasting Menu in NYC", price: 365, category: "Food & Dining", wiki: "Eleven Madison Park" },
  { title: "Sukiyabashi Jiro Omakase Sushi Experience in Tokyo", price: 420, category: "Food & Dining", wiki: "Sukiyabashi Jiro" },
  { title: "Masa NYC Hinoki Counter Omakase Dinner", price: 750, category: "Food & Dining", wiki: "Masa (restaurant)" },
  { title: "Alinea Gallery Multi-Sensory Tasting Menu in Chicago", price: 435, category: "Food & Dining", wiki: "Alinea (restaurant)" },
  { title: "Sublimotion Ibiza 20-Course Immersive Gastronomy Dinner", price: 1850, category: "Food & Dining", wiki: "Sublimotion" },
  { title: "Le Bernardin Chef's Tasting Seafood Menu in NYC", price: 350, category: "Food & Dining", wiki: "Le Bernardin" },
  { title: "Disfrutar Barcelona Classic Tasting Menu", price: 320, category: "Food & Dining", wiki: "Disfrutar" },

  // 81 - 90: Artisanal Cheeses, Breads & Specialty Snacks
  { title: "Roquefort Papillon Black Label Blue Cheese (1 lb)", price: 38, category: "Food & Dining", wiki: "Roquefort" },
  { title: "French Brie de Meaux Artisanal Cheese Wheel", price: 65, category: "Food & Dining", wiki: "Brie" },
  { title: "Swiss Gruyere Cave-Aged Reserve Cheese (1 lb)", price: 28, category: "Food & Dining", wiki: "Gruyère cheese" },
  { title: "Tartine Country Sourdough Boule Loaf", price: 14, category: "Food & Dining", wiki: "Sourdough" },
  { title: "NYC Russ & Daughters Bagel with Nova Lox & Cream Cheese", price: 21, category: "Food & Dining", wiki: "Russ & Daughters" },
  { title: "Pappy's Smokehouse Full Slab St. Louis Ribs", price: 34, category: "Food & Dining", wiki: "St. Louis–style barbecue" },
  { title: "Franklin Barbecue Brisket by the Pound in Austin", price: 36, category: "Food & Dining", wiki: "Franklin Barbecue" },
  { title: "Authentic Spanish Seafood Paella Pan for Four", price: 68, category: "Food & Dining", wiki: "Paella" },
  { title: "Japanese Matsusaka Beef Sukiyaki Dinner", price: 220, category: "Food & Dining", wiki: "Matsusaka beef" },
  { title: "Italian White Truffle Tagliolini Pasta Dish", price: 85, category: "Food & Dining", wiki: "Tagliolini" },

  // 91 - 100: Iconic Global Dining & Buffet Experiences
  { title: "Bacchanal Buffet Dinner at Caesars Palace Las Vegas", price: 85, category: "Food & Dining", wiki: "Caesars Palace" },
  { title: "Wynn Las Vegas Seafood Gourmet Buffet Dinner", price: 80, category: "Food & Dining", wiki: "Wynn Las Vegas" },
  { title: "Afternoon High Tea at The Ritz London", price: 115, category: "Food & Dining", wiki: "The Ritz London" },
  { title: "Afternoon Tea at The Plaza Hotel Palm Court NYC", price: 125, category: "Food & Dining", wiki: "Plaza Hotel" },
  { title: "Brazilian Churrascaria All-You-Can-Eat Steakhouse Dinner", price: 68, category: "Food & Dining", wiki: "Churrascaria" },
  { title: "Haidilao Hot Pot Feast for Two", price: 75, category: "Food & Dining", wiki: "Haidilao" },
  { title: "Din Tai Fung Xiao Long Bao Soup Dumplings (10-Piece Basket)", price: 18, category: "Food & Dining", wiki: "Din Tai Fung" },
  { title: "Cafe du Monde Beignets and Cafe au Lait in New Orleans", price: 10, category: "Food & Dining", wiki: "Café du Monde" },
  { title: "Giordano's Stuffed Deep Dish Pizza Meal", price: 36, category: "Food & Dining", wiki: "Giordano's Pizzeria" },
  { title: "Salt Bae Nusr-Et 24-Karat Gold Tomahawk Steak", price: 1450, category: "Food & Dining", wiki: "Salt Bae" }
);

/* ----------------------------------------------------------------------------
   BATCH 10 OF 10: TRAVEL & EXPERIENCES (100 Unique Items)
   ---------------------------------------------------------------------------- */
window.PRICEPOINT_CATALOG.push(
  // 1 - 10: Flights & Commercial Aviation
  { title: "Round-Trip Domestic Economy Flight (NYC to Los Angeles)", price: 340, category: "Travel & Experiences", wiki: "Air travel" },
  { title: "Delta One Transcontinental Lie-Flat Business Class Ticket", price: 1850, category: "Travel & Experiences", wiki: "Delta Air Lines" },
  { title: "Emirates First Class Private Suite (Dubai to NYC)", price: 14500, category: "Travel & Experiences", wiki: "Emirates (airline)" },
  { title: "Singapore Airlines First Class Suites (Singapore to London)", price: 12800, category: "Travel & Experiences", wiki: "Singapore Airlines" },
  { title: "Qatar Airways Qsuite Business Class Ticket", price: 5400, category: "Travel & Experiences", wiki: "Qatar Airways" },
  { title: "ANA The Room Business Class (Tokyo to San Francisco)", price: 6200, category: "Travel & Experiences", wiki: "All Nippon Airways" },
  { title: "Lufthansa First Class Terminal & Flight (Frankfurt to NYC)", price: 11200, category: "Travel & Experiences", wiki: "Lufthansa" },
  { title: "Round-Trip Budget Airline Flight (London to Barcelona)", price: 95, category: "Travel & Experiences", wiki: "Ryanair" },
  { title: "JSX Semi-Private Jet Flight (Los Angeles to Las Vegas)", price: 390, category: "Travel & Experiences", wiki: "JSX (airline)" },
  { title: "Private Gulfstream G650 Charter Flight (NYC to London)", price: 115000, category: "Travel & Experiences", wiki: "Gulfstream G650" },

  // 11 - 20: Iconic Hotels & Luxury Resorts (1-Night Stay)
  { title: "Burj Al Arab Jumeirah Royal Suite in Dubai (1 Night)", price: 24000, category: "Travel & Experiences", wiki: "Burj Al Arab" },
  { title: "Atlantis The Palm Underwater Suite in Dubai (1 Night)", price: 8500, category: "Travel & Experiences", wiki: "Atlantis, The Palm" },
  { title: "Marina Bay Sands Premier Room in Singapore (1 Night)", price: 680, category: "Travel & Experiences", wiki: "Marina Bay Sands" },
  { title: "Giraffe Manor All-Inclusive Stay in Nairobi (1 Night)", price: 1950, category: "Travel & Experiences", wiki: "Giraffe Manor" },
  { title: "Four Seasons Resort Bora Bora Overwater Bungalow (1 Night)", price: 2450, category: "Travel & Experiences", wiki: "Bora Bora" },
  { title: "Amangiri Desert Resort Suite in Utah (1 Night)", price: 4200, category: "Travel & Experiences", wiki: "Amangiri" },
  { title: "The Ritz Paris Prestige Suite (1 Night)", price: 3800, category: "Travel & Experiences", wiki: "Hôtel Ritz Paris" },
  { title: "Plaza Hotel NYC Fifth Avenue King Room (1 Night)", price: 1150, category: "Travel & Experiences", wiki: "Plaza Hotel" },
  { title: "Bellagio Las Vegas Fountain View Room (1 Night)", price: 360, category: "Travel & Experiences", wiki: "Bellagio (resort)" },
  { title: "Kakslauttanen Glass Igloo Northern Lights Stay in Finland (1 Night)", price: 790, category: "Travel & Experiences", wiki: "Kakslauttanen Arctic Resort" },

  // 21 - 30: Theme Parks & Amusement Tickets
  { title: "Walt Disney World 1-Day Park Hopper Ticket", price: 235, category: "Travel & Experiences", wiki: "Walt Disney World" },
  { title: "Disneyland California 1-Day Park Ticket", price: 169, category: "Travel & Experiences", wiki: "Disneyland" },
  { title: "Universal Studios Orlando 2-Park Express Pass", price: 290, category: "Travel & Experiences", wiki: "Universal Orlando Resort" },
  { title: "Tokyo DisneySea 1-Day Passport Ticket", price: 65, category: "Travel & Experiences", wiki: "Tokyo DisneySea" },
  { title: "Cedar Point All-Day Fast Lane Plus Admission", price: 185, category: "Travel & Experiences", wiki: "Cedar Point" },
  { title: "Six Flags Magic Mountain 1-Day Admission", price: 85, category: "Travel & Experiences", wiki: "Six Flags Magic Mountain" },
  { title: "Ferrari World Abu Dhabi General Admission", price: 95, category: "Travel & Experiences", wiki: "Ferrari World" },
  { title: "Europa-Park Germany 1-Day Entry Ticket", price: 68, category: "Travel & Experiences", wiki: "Europa-Park" },
  { title: "LEGOLAND California 1-Day Resort Ticket", price: 119, category: "Travel & Experiences", wiki: "Legoland California" },
  { title: "Disney VIP Private Tour Guide (7-Hour Park Experience)", price: 5250, category: "Travel & Experiences", wiki: "Disney Experiences" },

  // 31 - 40: Iconic Landmarks, Museums & Observation Decks
  { title: "Eiffel Tower Summit Elevator Ticket in Paris", price: 38, category: "Travel & Experiences", wiki: "Eiffel Tower" },
  { title: "Empire State Building 102nd Floor Observatory Ticket", price: 82, category: "Travel & Experiences", wiki: "Empire State Building" },
  { title: "Burj Khalifa At The Top Sky (Level 148) Ticket", price: 145, category: "Travel & Experiences", wiki: "Burj Khalifa" },
  { title: "Louvre Museum Timed-Entry Ticket in Paris", price: 24, category: "Travel & Experiences", wiki: "Louvre" },
  { title: "Colosseum, Roman Forum & Palatine Hill Full Experience Ticket", price: 26, category: "Travel & Experiences", wiki: "Colosseum" },
  { title: "Machu Picchu Citadel Entry Ticket in Peru", price: 45, category: "Travel & Experiences", wiki: "Machu Picchu" },
  { title: "Taj Mahal Sunrise Entry Ticket for Foreign Tourists", price: 16, category: "Travel & Experiences", wiki: "Taj Mahal" },
  { title: "Statue of Liberty Crown Reserve Ticket", price: 25, category: "Travel & Experiences", wiki: "Statue of Liberty" },
  { title: "Acropolis of Athens Entry Ticket", price: 22, category: "Travel & Experiences", wiki: "Acropolis of Athens" },
  { title: "Vatican Museums & Sistine Chapel Skip-the-Line Ticket", price: 35, category: "Travel & Experiences", wiki: "Vatican Museums" },

  // 41 - 50: Luxury Trains & Scenic Rail Journeys
  { title: "Venice Simplon-Orient-Express (London to Venice Cabin)", price: 4800, category: "Travel & Experiences", wiki: "Venice Simplon-Orient-Express" },
  { title: "Glacier Express Excellence Class Ticket in Switzerland", price: 560, category: "Travel & Experiences", wiki: "Glacier Express" },
  { title: "Rocky Mountaineer GoldLeaf Service (2-Day Canadian Rockies)", price: 2150, category: "Travel & Experiences", wiki: "Rocky Mountaineer" },
  { title: "Rovos Rail Pride of Africa Luxury Safari Train", price: 3400, category: "Travel & Experiences", wiki: "Rovos Rail" },
  { title: "Maharajas' Express Indian Splendour Luxury Train", price: 7500, category: "Travel & Experiences", wiki: "Maharajas' Express" },
  { title: "Japan Rail Pass 7-Day Ordinary Whole-Japan Pass", price: 340, category: "Travel & Experiences", wiki: "Japan Rail Pass" },
  { title: "Tokaido Shinkansen Bullet Train Green Car (Tokyo to Kyoto)", price: 135, category: "Travel & Experiences", wiki: "Tokaido Shinkansen" },
  { title: "Eurostar Standard Premier Ticket (London to Paris)", price: 240, category: "Travel & Experiences", wiki: "Eurostar" },
  { title: "Amtrak California Zephyr Roomette (Chicago to San Francisco)", price: 890, category: "Travel & Experiences", wiki: "California Zephyr" },
  { title: "Flam Railway Scenic Mountain Train Ticket in Norway", price: 68, category: "Travel & Experiences", wiki: "Flåm Line" },

  // 51 - 60: Cruises & Ocean Expeditions
  { title: "Royal Caribbean Icon of the Seas 7-Night Caribbean Cruise", price: 1650, category: "Travel & Experiences", wiki: "Icon of the Seas" },
  { title: "Disney Wish 4-Night Bahamas Cruise", price: 2200, category: "Travel & Experiences", wiki: "Disney Wish" },
  { title: "Viking Ocean Cruises 14-Night Mediterranean Odyssey", price: 5800, category: "Travel & Experiences", wiki: "Viking (cruise line)" },
  { title: "Cunard Queen Mary 2 Transatlantic Crossing (7 Nights)", price: 1750, category: "Travel & Experiences", wiki: "Queen Mary 2" },
  { title: "Hurtigruten Norwegian Coastal Express 12-Day Voyage", price: 3200, category: "Travel & Experiences", wiki: "Hurtigruten" },
  { title: "National Geographic-Lindblad 10-Day Galapagos Expedition", price: 9800, category: "Travel & Experiences", wiki: "Galápagos Islands" },
  { title: "Antarctica Luxury Icebreaker Expedition Cruise (11 Days)", price: 14500, category: "Travel & Experiences", wiki: "Antarctica" },
  { title: "Seven Seas Explorer Regent All-Inclusive Suite Cruise", price: 8900, category: "Travel & Experiences", wiki: "Seven Seas Explorer" },
  { title: "Venetian Gondola Private 30-Minute Canal Ride", price: 98, category: "Travel & Experiences", wiki: "Gondola" },
  { title: "Niagara Falls Maid of the Mist Boat Tour", price: 28, category: "Travel & Experiences", wiki: "Maid of the Mist" },

  // 61 - 70: Outdoor Adventures & Bucket-List Expeditions
  { title: "Mount Everest Guided Summit Expedition (Full Season)", price: 65000, category: "Travel & Experiences", wiki: "Mount Everest" },
  { title: "Mount Kilimanjaro 7-Day Guided Machame Route Trek", price: 2600, category: "Travel & Experiences", wiki: "Mount Kilimanjaro" },
  { title: "Inca Trail 4-Day Guided Trek to Machu Picchu", price: 850, category: "Travel & Experiences", wiki: "Inca Trail to Machu Picchu" },
  { title: "Serengeti & Ngorongoro 6-Day Luxury Tanzania Safari", price: 4800, category: "Travel & Experiences", wiki: "Serengeti" },
  { title: "Grand Canyon South Rim Helicopter Tour", price: 340, category: "Travel & Experiences", wiki: "Grand Canyon" },
  { title: "Cappadocia Sunrise Hot Air Balloon Flight in Turkey", price: 240, category: "Travel & Experiences", wiki: "Cappadocia" },
  { title: "Tandem Skydive Jump from 14,000 Feet", price: 250, category: "Travel & Experiences", wiki: "Parachuting" },
  { title: "Great Barrier Reef Scuba Diving Day Trip in Australia", price: 220, category: "Travel & Experiences", wiki: "Great Barrier Reef" },
  { title: "Iceland Blue Lagoon Comfort Admission Ticket", price: 85, category: "Travel & Experiences", wiki: "Blue Lagoon (geothermal spa)" },
  { title: "Swiss Alps Tandem Paragliding Flight in Interlaken", price: 210, category: "Travel & Experiences", wiki: "Paragliding" },

  // 71 - 80: Live Entertainment, Broadway & Sports Tickets
  { title: "Hamilton Broadway Orchestra Center Ticket in NYC", price: 350, category: "Travel & Experiences", wiki: "Hamilton (musical)" },
  { title: "The Lion King Broadway Front Mezzanine Ticket", price: 240, category: "Travel & Experiences", wiki: "The Lion King (musical)" },
  { title: "Las Vegas Sphere Postcard from Earth Experience Ticket", price: 130, category: "Travel & Experiences", wiki: "Sphere (venue)" },
  { title: "Cirque du Soleil O Show Ticket at Bellagio Las Vegas", price: 195, category: "Travel & Experiences", wiki: "O (Cirque du Soleil)" },
  { title: "Super Bowl Lower-Level Game Ticket (Face Value Average)", price: 4500, category: "Travel & Experiences", wiki: "Super Bowl" },
  { title: "FIFA World Cup Final Category 1 Ticket", price: 1600, category: "Travel & Experiences", wiki: "FIFA World Cup" },
  { title: "Wimbledon Centre Court Debenture Day Ticket", price: 1800, category: "Travel & Experiences", wiki: "Wimbledon Championships" },
  { title: "Masters Tournament Augusta National Practice Round Badge", price: 100, category: "Travel & Experiences", wiki: "Masters Tournament" },
  { title: "Formula 1 Monaco Grand Prix Grandstand Weekend Pass", price: 1450, category: "Travel & Experiences", wiki: "Monaco Grand Prix" },
  { title: "Coachella Valley Music and Arts Festival 3-Day GA Pass", price: 549, category: "Travel & Experiences", wiki: "Coachella" },

  // 81 - 90: National Parks, City Passes & Road Trips
  { title: "America the Beautiful US National Parks Annual Pass", price: 80, category: "Travel & Experiences", wiki: "America the Beautiful Pass" },
  { title: "Yellowstone National Park 7-Day Vehicle Entry Pass", price: 35, category: "Travel & Experiences", wiki: "Yellowstone National Park" },
  { title: "Yosemite National Park 7-Day Vehicle Entry Pass", price: 35, category: "Travel & Experiences", wiki: "Yosemite National Park" },
  { title: "New York CityPASS (5 Top NYC Attractions Bundle)", price: 146, category: "Travel & Experiences", wiki: "CityPASS" },
  { title: "London Pass 3-Day All-Inclusive Sightseeing Pass", price: 185, category: "Travel & Experiences", wiki: "The London Pass" },
  { title: "Tokyo TeamLab Planets Digital Art Museum Ticket", price: 32, category: "Travel & Experiences", wiki: "TeamLab" },
  { title: "Monterey Bay Aquarium General Admission Ticket", price: 60, category: "Travel & Experiences", wiki: "Monterey Bay Aquarium" },
  { title: "San Diego Zoo 1-Day Pass", price: 74, category: "Travel & Experiences", wiki: "San Diego Zoo" },
  { title: "Kennedy Space Center Visitor Complex Daily Admission", price: 75, category: "Travel & Experiences", wiki: "Kennedy Space Center Visitor Complex" },
  { title: "Golden Gate Bridge Guided Electric Bike Tour", price: 95, category: "Travel & Experiences", wiki: "Golden Gate Bridge" },

  // 91 - 100: Extreme & Ultra-Rare Frontier Experiences
  { title: "Blue Origin New Shepard Suborbital Spaceflight Seat", price: 450000, category: "Travel & Experiences", wiki: "Blue Origin" },
  { title: "Virgin Galactic SpaceShipTwo Suborbital Spaceflight Ticket", price: 450000, category: "Travel & Experiences", wiki: "Virgin Galactic" },
  { title: "SpaceX Crew Dragon Private Orbital Spaceflight Seat", price: 55000000, category: "Travel & Experiences", wiki: "SpaceX Dragon 2" },
  { title: "Zero-G Weightless Parabolic Flight Experience", price: 9900, category: "Travel & Experiences", wiki: "Reduced-gravity aircraft" },
  { title: "MiG-29 Edge of Space Stratosphere Fighter Jet Flight", price: 21000, category: "Travel & Experiences", wiki: "Mikoyan MiG-29" },
  { title: "North Pole Nuclear Icebreaker Expedition Cruise", price: 36000, category: "Travel & Experiences", wiki: "North Pole" },
  { title: "Mariana Trench Deep-Sea Submersible Expedition", price: 750000, category: "Travel & Experiences", wiki: "Mariana Trench" },
  { title: "Trans-Siberian Railway First Class (Moscow to Vladivostok)", price: 1650, category: "Travel & Experiences", wiki: "Trans-Siberian Railway" },
  { title: "World Cruise 180-Day Around-the-World Luxury Cabin", price: 85000, category: "Travel & Experiences", wiki: "Cruise ship" },
  { title: "Antarctic South Pole Fly-In Expedition from Cape Town", price: 68000, category: "Travel & Experiences", wiki: "South Pole" }
);
