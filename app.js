(() => {
  "use strict";

  const STORAGE_KEY = "pecunia.state.v1";
  const THEME_STORAGE_KEY = "pecunia.theme.v1";
  const ACCENT_STORAGE_KEY = "pecunia.accent.v1";
  const SETTINGS_STORAGE_KEY = "pecunia.settings.v1";
  const allowedAccents = ["lime", "violet", "slate"];

  function loadSettingsPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || "null");
      return {
        accent: saved && allowedAccents.includes(saved.accent) ? saved.accent : "lime",
        activityNotifications: !saved || saved.activityNotifications !== false
      };
    } catch (error) {
      return { accent: "lime", activityNotifications: true };
    }
  }

  let settingsPreferences = loadSettingsPreferences();
  const currency = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  // Categories and icon paths used throughout the app.
  const expenseCategories = [
    { id: "food", label: "Food & drink", icon: "food", color: "#B6E865" },
    { id: "transport", label: "Transport", icon: "transport", color: "#7BD4B0" },
    { id: "bills", label: "Bills", icon: "bills", color: "#90A7F2" },
    { id: "shopping", label: "Shopping", icon: "shopping", color: "#ED9DCA" },
    { id: "health", label: "Health", icon: "health", color: "#F4B87B" },
    { id: "fun", label: "Fun", icon: "fun", color: "#79BFE0" },
    { id: "education", label: "Education", icon: "education", color: "#77C7E2" },
    { id: "other", label: "Other", icon: "other", color: "#F08982" }
  ];
  const incomeCategories = [
    { id: "allowance", label: "Allowance", icon: "income", color: "#B6E865" },
    { id: "work", label: "Work", icon: "work", color: "#7BD4B0" },
    { id: "transfer", label: "Transfer", icon: "transfer", color: "#90A7F2" },
    { id: "gift", label: "Gift", icon: "gift", color: "#ED9DCA" },
    { id: "refund", label: "Refund", icon: "refund", color: "#F4B87B" },
    { id: "other", label: "Other", icon: "other", color: "#79BFE0" }
  ];
  const iconPaths = {
    home: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/>' +
      '<rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/>' +
      '<rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/>' +
      '<rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
    accounts: '<rect x="3.5" y="5.5" width="17" height="14" rx="2.4"/><path d="M3.5 9.5h17M7 14h4"/>',
    list: '<path d="M7 5h13M7 12h13M7 19h13"/>' +
      '<circle cx="3.5" cy="5" r=".7" fill="currentColor"/>' +
      '<circle cx="3.5" cy="12" r=".7" fill="currentColor"/>' +
      '<circle cx="3.5" cy="19" r=".7" fill="currentColor"/>',
    search: '<circle cx="10.7" cy="10.7" r="6.7"/><path d="m16 16 4.5 4.5"/>',
    food: '<path d="M5 3v7m4-7v7m-4-3.5h4M7 10v11M16 3v18m0-18c3 2 4 5 4 9h-4"/>',
    transport: '<path d="m5 16 1.5-7h11L19 16v4h-2v-2H7v2H5zM6.5 12h11M8 15h.01M16 15h.01M8 9l1-3h6l1 3"/>',
    bills: '<path d="M6 3.5h12v17l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5zM9 8h6M9 12h6M9 16h3"/>',
    shopping: '<path d="M5 8h14l1 12H4zM8 9V6a4 4 0 0 1 8 0v3"/>',
    health: '<path d="M12 20s-8-4.6-8-10a4.3 4.3 0 0 1 8-2 4.3 4.3 0 0 1 8 2c0 5.4-8 10-8 10Z"/><path d="M8.5 12h2l1.2-2.5 1.7 5 1.2-2.5h1"/>',
    fun: '<path d="M12 3.5 14.7 9l6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3L9.3 9z"/>',
    education: '<path d="m3 8 9-4.5L21 8l-9 4.5zM6.5 10v5.5c3.3 2.8 7.7 2.8 11 0V10M21 8v7"/>',
    income: '<path d="M12 20V4m0 0L5.5 10.5M12 4l6.5 6.5"/>',
    transfer: '<path d="M5 8h14l-3.5-3.5M19 16H5l3.5 3.5"/>',
    gift: '<path d="M4 10h16v10H4zM3 6h18v4H3zM12 6v14m0-14H8.5A2.5 2.5 0 1 1 11 3.5L12 6Zm0 0h3.5A2.5 2.5 0 1 0 13 3.5L12 6Z"/>',
    refund: '<path d="M5.5 8A7.5 7.5 0 1 1 4.8 15M4.5 3.5v5h5"/>' +
      '<path d="M12 8v8m2.3-6.2c-.5-.7-1.2-1-2.3-1-1.2 0-2 .5-2 1.3 0 1.8 4.3.7 4.3 2.7 0 .8-.8 1.4-2.3 1.4-1.1 0-1.9-.4-2.4-1.1"/>',
    work: '<rect x="3.5" y="7" width="17" height="13" rx="2"/><path d="M8 7V4h8v3M3.5 12h17m-11 0v2h5v-2"/>',
    other: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5m0-8h.01"/>',
    edit: '<path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5zM13.5 7l3.5 3.5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    wallet: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.5 9h17m-6 5h2"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M9.5 21h5"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    signout: '<path d="M10 4.5H5.5v15H10M14 8.5l4 3.5-4 3.5M18 12H9"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    savings: '<path d="M19.5 10.5a7.5 7.5 0 0 0-14.2-1.2M4.5 10.5l.8-3.2 3.1 1.2M4.5 13.5a7.5 7.5 0 0 0 14.2 1.2m.8-1.2-.8 3.2-3.1-1.2"/>'
  };
  const mascotPoseClasses = {
    idle: ["hover:scale-105"],
    waving: ["rotate-3", "scale-105", "animate-bounce"],
    thinking: ["-translate-y-1", "rotate-3", "animate-pulse"],
    celebrating: ["scale-105", "animate-bounce"],
    sleeping: ["-translate-y-1", "opacity-80", "animate-pulse"]
  };
  const mascotPoseLabels = {
    idle: "resting",
    waving: "waving",
    thinking: "thinking",
    celebrating: "celebrating",
    sleeping: "sleeping"
  };

  // Read saved data and initialize the in-memory app state.
  function defaultState() {
    return {
      user: null,
      loggedIn: false,
      accounts: [
        { id: "account-wallet", name: "Wallet", openingBalance: 0, createdAt: new Date().toISOString() },
        { id: "account-bank", name: "Bank", openingBalance: 0, createdAt: new Date().toISOString() }
      ],
      activeAccountId: "account-wallet",
      transactions: [],
      notifications: [],
      savingsBalance: 0,
      savingsTarget: 1750,
      savingsGoals: []
    };
  }

  function loadState() {
    const fallback = defaultState();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return fallback;
      const next = Object.assign(fallback, saved);
      if (!Array.isArray(next.accounts) || next.accounts.length === 0) next.accounts = fallback.accounts;
      if (!Array.isArray(next.transactions)) next.transactions = [];
      if (!Array.isArray(next.notifications)) next.notifications = [];
      if (!Number.isFinite(Number(next.savingsBalance)) || Number(next.savingsBalance) < 0) next.savingsBalance = 0;
      if (!Number.isFinite(Number(next.savingsTarget)) || Number(next.savingsTarget) <= 0) next.savingsTarget = fallback.savingsTarget;
      if (!Array.isArray(next.savingsGoals)) next.savingsGoals = [];
      else next.savingsGoals = next.savingsGoals.filter((goal) => goal && typeof goal === "object").map((goal, index) => ({
        id: String(goal.id || "savings-goal-" + index),
        name: String(goal.name || "Savings goal").slice(0, 40),
        target: Number.isFinite(Number(goal.target)) && Number(goal.target) > 0 ? Number(goal.target) : fallback.savingsTarget,
        saved: Number.isFinite(Number(goal.saved)) && Number(goal.saved) > 0 ? Number(goal.saved) : 0
      }));
      if (!next.accounts.some((account) => account.id === next.activeAccountId)) next.activeAccountId = next.accounts[0].id;
      return next;
    } catch (error) {
      return fallback;
    }
  }

  let state = loadState();
  let activeView = "home";
  let authMode = state.user ? "signin" : "signup";
  let entryMode = "income";
  let dialogKind = "transaction";
  let editingTransactionId = null;
  let selectedChartCategory = "";
  let searchQuery = "";
  let filterChips = [];
  let introTimer = null;
  let introDockTimer = null;
  let toastTimer = null;
  let mascotTipIndex = 0;
  let mascotPoseTimer = null;
  let currentMascotPose = "idle";
  let savingsDialogMode = "contribute";

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const authScreen = $("#authScreen");
  const appShell = $("#appShell");
  const entryDialog = $("#entryDialog");
  const savingsDialog = $("#savingsDialog");
  const entryForm = $("#entryForm");
  const transactionFields = $("#transactionFields");
  const accountFields = $("#accountFields");

  // Build the reusable Tailwind-powered Zeno mascot.
  function Mascot({ pose = "idle", className = "h-full w-full" } = {}) {
    const initialPose = Object.prototype.hasOwnProperty.call(mascotPoseClasses, pose) ? pose : "idle";
    const root = document.createElement("div");
    root.className = [
      "pecunia-mascot",
      "relative grid place-items-center origin-bottom",
      "transition-transform duration-300 ease-out",
      "motion-reduce:transition-none motion-reduce:animate-none",
      className
    ].join(" ");
    root.setAttribute("role", "img");
    root.appendChild($("#mascotTemplate").content.cloneNode(true));
    const indicator = document.createElement("span");
    indicator.className = "mascot-pose-indicator";
    indicator.setAttribute("aria-hidden", "true");
    root.appendChild(indicator);
    root.setPose = (nextPose) => {
      const validPose = Object.prototype.hasOwnProperty.call(mascotPoseClasses, nextPose) ? nextPose : "idle";
      Object.values(mascotPoseClasses).forEach((classList) => root.classList.remove(...classList));
      root.classList.add(...mascotPoseClasses[validPose]);
      root.dataset.pose = validPose;
      root.setAttribute("aria-label", "Zeno, the PECUNIA mascot, " + mascotPoseLabels[validPose] + " pose");
      return root;
    };
    root.setPose(initialPose);
    return root;
  }

  // Usage: PECUNIA.Mascot({ pose: "waving", className: "absolute right-4 bottom-4 h-40 w-40" }).setPose("celebrating")
  window.PECUNIA = window.PECUNIA || {};
  window.PECUNIA.Mascot = Mascot;
  window.PECUNIA.setMascotPose = setMascotPose;

  // Mascot state and shared display helpers.
  function restingMascotPose() {
    if (activeView === "savings") return savingsMood().pose;
    return activeView === "settings" ? "sleeping" : "idle";
  }

  function setMascotPose(pose, duration) {
    const nextPose = Object.prototype.hasOwnProperty.call(mascotPoseClasses, pose) ? pose : "idle";
    const figure = $("#mascotFigure");
    const mascot = $(".pecunia-mascot", figure);
    currentMascotPose = nextPose;
    if (mascot) {
      mascot.setPose(nextPose);
    }
    if (figure) {
      figure.dataset.pose = nextPose;
      const interactionHint = activeView === "savings"
        ? ". Drag to rotate or activate to wave."
        : ". Drag to rotate or activate for a money tip.";
      figure.setAttribute(
        "aria-label",
        "Zeno, the PECUNIA mascot, " + mascotPoseLabels[nextPose] + interactionHint
      );
    }
    clearTimeout(mascotPoseTimer);
    mascotPoseTimer = duration ? setTimeout(() => setMascotPose(restingMascotPose()), duration) : null;
  }

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (error) { /* The app remains usable for this visit. */ }
  }

  function applyTheme(theme) {
    const nextTheme = ["light", "dark", "violet"].includes(theme) ? theme : "dark";
    document.documentElement.dataset.theme = nextTheme;
    const description = $("#themeDescription");
    const labels = { light: "Light", dark: "Plum", violet: "Violet" };
    $$('[data-theme-choice]').forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === nextTheme));
    });
    if (description) description.textContent = labels[nextTheme] + " theme selected. Your choice is saved on this device.";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      // The selected theme still applies until the page closes.
    }
  }

  function applyAccent(accent) {
    const nextAccent = allowedAccents.includes(accent) ? accent : "lime";
    settingsPreferences.accent = nextAccent;
    document.documentElement.dataset.accent = nextAccent;
    $$('[data-accent-choice]').forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.accentChoice === nextAccent));
    });
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, nextAccent);
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settingsPreferences));
    } catch (error) {
      // The selected accent still applies until the page closes.
    }
  }

  function saveSettingsPreferences() {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settingsPreferences));
    } catch (error) {
      // Preferences still apply until the page closes.
    }
  }

  // General-purpose text, currency, and date helpers.
  function svgIcon(name, extraClass) {
    const path = iconPaths[name] || iconPaths.other;
    return '<svg class="' + (extraClass || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + path + "</svg>";
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function money(value) {
    const amount = Number(value);
    return currency.format(Number.isFinite(amount) ? amount : 0);
  }

  function categoryList(type) {
    return type === "income" ? incomeCategories : expenseCategories;
  }

  function categoryFor(id, type) {
    return categoryList(type).find((category) => category.id === id) ||
      expenseCategories.find((category) => category.id === id) ||
      incomeCategories.find((category) => category.id === id) ||
      { id: "other", label: "Other", icon: "other", color: "#79BFE0" };
  }

  function accountById(id) {
    return state.accounts.find((account) => account.id === id) || state.accounts[0];
  }

  function accountName(id) {
    const account = accountById(id);
    return account ? account.name : "Unknown account";
  }

  function signedTransactionAmount(transaction) {
    const value = Number(transaction.amount) || 0;
    return transaction.type === "income" ? value : -value;
  }

  // Balance calculations and transaction sorting.
  function accountBalance(id) {
    const account = accountById(id);
    if (!account) return 0;
    const start = Number(account.openingBalance) || 0;
    return state.transactions.reduce((total, transaction) => {
      return total + (transaction.accountId === id ? signedTransactionAmount(transaction) : 0);
    }, start);
  }

  function totalBalance() {
    return state.accounts.reduce((total, account) => total + accountBalance(account.id), 0);
  }

  function totalSpent() {
    return state.transactions.reduce((total, transaction) => total + (transaction.type === "expense" ? Number(transaction.amount) || 0 : 0), 0);
  }

  function userName() {
    if (state.user && state.user.name) return state.user.name;
    if (state.user && state.user.email) return state.user.email.split("@")[0];
    return "there";
  }

  function initials(name) {
    const parts = String(name || "P").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "P";
    return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0][0]).toUpperCase();
  }

  function sortedTransactions(list) {
    return list.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  function transactionDate(iso, includeYear) {
    const date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return "Date not set";
    const opts = includeYear ? { month: "short", day: "numeric", year: "numeric" } : { month: "short", day: "numeric" };
    return new Intl.DateTimeFormat("en-PH", opts).format(date);
  }

  function transactionTime(iso) {
    const date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return "";
    return new Intl.DateTimeFormat("en-PH", { hour: "numeric", minute: "2-digit" }).format(date);
  }

  function transactionDateTime(iso) {
    const date = new Date(iso);
    if (!Number.isFinite(date.getTime())) return "";
    return transactionDate(iso, false) + " · " + transactionTime(iso);
  }

  function localDateTimeValue(date) {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  }

  // Page navigation and view rendering.
  function showToast(message) {
    $("#toastText").textContent = message;
    const toast = $("#toast");
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function setView(view, options) {
    const allowed = ["home", "accounts", "transactions", "savings", "settings"];
    if (!allowed.includes(view)) return;
    activeView = view;
    const keepScroll = options && options.keepScroll;
    $$(".view-panel").forEach((panel) => {
      const active = panel.dataset.viewPanel === view;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
    $$("[data-view]").forEach((button) => button.classList.toggle("is-active", button.dataset.view === view));
    const labels = { home: "Home", accounts: "Accounts", transactions: "Transactions", savings: "Savings", settings: "Settings" };
    $("#currentViewLabel").textContent = labels[view];
    state.lastView = view;
    persist();
    closePopovers();
    if (view !== "home") $("#companionBubble").classList.add("is-closed");
    positionMascotForView(view);
    if (view === "savings") renderSavings();
    setMascotPose(view === "savings" ? savingsMood().pose : view === "settings" ? "sleeping" : "idle");
    if (!keepScroll) window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function renderHeader() {
    const name = userName();
    $("#sidebarName").textContent = name;
    $("#sidebarAvatar").textContent = initials(name);
    $("#topAvatar").textContent = initials(name);
    $("#welcomeName").textContent = name.split(/\s+/)[0] || "there";
    const now = new Date();
    $("#todayLabel").textContent = new Intl.DateTimeFormat("en-PH", { weekday: "short", month: "short", day: "numeric" }).format(now);
    $("#welcomeDate").textContent = new Intl.DateTimeFormat("en-PH", { weekday: "long", month: "long", day: "numeric" }).format(now);
    $("#accountCount").textContent = String(state.accounts.length);
    renderNotifications();
    renderProfileMenu();
  }

  function renderAll() {
    renderHeader();
    renderSettings();
    renderHome();
    renderSavings();
    renderAccounts();
    renderTransactions();
  }

  function renderSettings() {
    const email = state.user && state.user.email ? state.user.email : "No email added";
    $("#settingsAvatar").textContent = initials(userName());
    $("#settingsProfileName").textContent = state.user && state.user.name ? state.user.name : userName();
    $("#settingsProfileEmail").textContent = email;

    $$('[data-theme-choice]').forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === document.documentElement.dataset.theme));
    });
    $$('[data-accent-choice]').forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.accentChoice === settingsPreferences.accent));
    });

    const notificationSwitch = $('[data-setting-toggle="notifications"]');
    const notificationsOn = settingsPreferences.activityNotifications;
    notificationSwitch.setAttribute("aria-checked", String(notificationsOn));
    notificationSwitch.setAttribute("aria-label", "Activity notifications " + (notificationsOn ? "on" : "off"));
    $("#notificationPreferenceStatus").textContent = notificationsOn ? "On" : "Off";
  }

  function renderHome() {
    $("#currentBalance").textContent = money(totalBalance());
    $("#totalSavings").textContent = money(state.savingsBalance || 0);
    $("#summaryAccountCount").textContent = String(state.accounts.length);
    $("#totalSpent").textContent = money(totalSpent());
    renderChart();
    renderRecentTransactions($("#recentTransactions"), 4);
    if (state.transactions.some((transaction) => transaction.type === "expense")) {
      $("#spendingFootnote").textContent = "Tap a category to see the transactions behind it.";
    } else {
      $("#spendingFootnote").textContent = "Your spending picture will take shape as you log expenses.";
    }
  }

  function savingsMood() {
    const balance = Math.max(0, Number(state.savingsBalance) || 0);
    const target = Math.max(1, Number(state.savingsTarget) || 1750);
    const progress = balance / target;
    if (balance <= 0) return { pose: "sleeping", message: "A first step starts your savings story." };
    if (progress < 0.25) return { pose: "thinking", message: "A lovely start. Keep going at a pace that works for you." };
    if (progress < 1) return { pose: "waving", message: "Look at you go! You're getting closer to your target." };
    return { pose: "celebrating", message: "Target reached! You made it happen." };
  }

  function renderSavings() {
    const balance = Math.max(0, Number(state.savingsBalance) || 0);
    const target = Math.max(1, Number(state.savingsTarget) || 1750);
    const percent = Math.min(100, Math.round((balance / target) * 100));
    const fill = $("#savingsProgressFill");
    const track = $("#savingsProgressTrack");
    const goals = $("#savingsGoals");
    if (!fill || !track || !goals) return;

    $("#savingsPercentage").textContent = percent + "%";
    $("#savingsMascotMessage").textContent = savingsMood().message;
    $("#savingsAmountProgress").textContent = money(balance) + " / " + money(target);
    fill.style.width = percent + "%";
    track.setAttribute("aria-valuenow", String(percent));
    track.setAttribute("aria-valuetext", percent + "% of savings target");

    if (!state.savingsGoals.length) {
      goals.innerHTML = `
        <div class="savings-empty">
          <span class="savings-empty-icon" aria-hidden="true">✳</span>
          <strong>A goal gives your savings a destination.</strong>
          <p>Name something you’re looking forward to and track its progress here.</p>
          <button class="text-link" type="button" data-savings-action="goal">
            Create your first goal <span aria-hidden="true">→</span>
          </button>
        </div>
      `.trim();
      return;
    }

    goals.innerHTML = state.savingsGoals.map((goal) => {
      const goalTarget = Math.max(1, Number(goal.target) || 1);
      const saved = Math.max(0, Number(goal.saved) || 0);
      const goalPercent = Math.min(100, Math.round((saved / goalTarget) * 100));
      return `
        <article class="savings-goal-card">
          <div class="savings-goal-top">
            <span class="savings-goal-icon" aria-hidden="true">
              ${svgIcon("savings")}
            </span>
            <div class="savings-goal-copy">
              <h3>${esc(goal.name || "Savings goal")}</h3>
              <p>${goalPercent >= 100 ? "Goal reached" : "Keep it going"}</p>
            </div>
            <strong class="savings-goal-target">${money(goalTarget)}</strong>
          </div>
          <div
            class="savings-goal-track"
            role="progressbar"
            aria-label="${esc(goal.name || "Savings goal")} progress"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="${goalPercent}">
            <span style="width: ${goalPercent}%"></span>
          </div>
          <div class="savings-goal-footer">
            <span>${money(saved)} saved</span>
            <span>${goalPercent}%</span>
          </div>
        </article>
      `.trim();
    }).join("");
  }

  function positionMascotForView(view) {
    const stage = $("#mascotStage");
    const bubble = $("#companionBubble");
    if (!stage) return;

    if (view === "savings") {
      const model = $("#mascotMount model-viewer");
      if (model) {
        model.setAttribute("camera-orbit", "0deg 75deg auto");
        if (typeof model.jumpCameraToGoal === "function") model.jumpCameraToGoal();
      }
      clearInterval(introTimer);
      clearTimeout(introDockTimer);
      introTimer = null;
      introDockTimer = null;
      stage.classList.remove("is-docked", "is-intro");
      stage.classList.add("is-savings");
      if (bubble) bubble.classList.add("is-closed");
      const well = $("#savingsMascotWell");
      if (well && stage.parentNode !== well) well.appendChild(stage);
      return;
    }

    if (view === "home") {
      stage.classList.remove("is-savings", "is-intro");
      dockMascot(true);
      return;
    }

    if (bubble) bubble.classList.add("is-closed");
    stage.classList.remove("is-savings");
    dockMascot(true);
  }

  function createEmptyState(title, description, buttonText, entryType, large) {
    let action = "";
    if (buttonText && entryType) {
      action = '<button type="button" class="bubble-action bubble-action--primary empty-action" data-entry="' + esc(entryType) + '">' + esc(buttonText) + "</button>";
    }
    return '<div class="empty-state' + (large ? " empty-state--large" : "") + '">' +
      '<span class="empty-state-icon">' + svgIcon("wallet") + "</span>" +
      "<strong>" + esc(title) + "</strong><p>" + esc(description) + "</p>" + action + "</div>";
  }

  function renderRecentTransactions(target, limit, accountId) {
    const source = accountId ? state.transactions.filter((transaction) => transaction.accountId === accountId) : state.transactions;
    const transactions = sortedTransactions(source).slice(0, limit);
    if (!transactions.length) {
      target.innerHTML = '<div class="recent-empty-wrap">' +
        createEmptyState("A fresh start", "Log your first Cash In to see your money story take shape.", "Log cash in", "income", false) +
        "</div>";
      return;
    }
    target.innerHTML = transactions.map((transaction) => renderTransactionRow(transaction, { compact: true })).join("");
  }

  function renderTransactionRow(transaction, options) {
    const category = categoryFor(transaction.category, transaction.type);
    const income = transaction.type === "income";
    const all = Boolean(options && options.all);
    const note = (transaction.note || "").trim();
    const mainLabel = note || category.label;
    const details = [
      esc(category.label),
      '<span class="meta-separator">·</span>',
      esc(accountName(transaction.accountId))
    ].join("");
    const time = transactionTime(transaction.date);
    const actions = !all ? "" : `
      <div class="transaction-row-actions">
        <button
          class="row-action"
          type="button"
          data-edit="${esc(transaction.id)}"
          aria-label="Edit ${esc(mainLabel)}">
          ${svgIcon("edit")}
        </button>
        <button
          class="row-action row-action--delete"
          type="button"
          data-delete="${esc(transaction.id)}"
          aria-label="Delete ${esc(mainLabel)}">
          ${svgIcon("trash")}
        </button>
      </div>
    `.trim();
    const amount = (income ? "+" : "−") + money(Number(transaction.amount) || 0);
    const timeMarkup = `<span class="transaction-time">${esc(time)}</span>`;
    const categoryMarkup = all
      ? `<span class="transaction-category">${esc(category.label)}</span>`
      : "";
    const rowClass = all ? "transaction-row--all" : "transaction-row--compact";
    const iconClass = income ? "is-income" : "is-expense";
    const amountClass = income ? "is-income" : "";

    return `
      <article class="transaction-row ${rowClass}">
        <button
          class="transaction-main"
          type="button"
          data-edit="${esc(transaction.id)}"
          aria-label="Edit transaction, ${esc(mainLabel)}">
          <span class="transaction-icon ${iconClass}">${svgIcon(category.icon)}</span>
          <span class="transaction-copy">
            <span class="transaction-title">${esc(mainLabel)}</span>
            <span class="transaction-meta">${details}</span>
          </span>
        </button>
        ${categoryMarkup}
        <span class="transaction-amount ${amountClass}">${amount}${timeMarkup}</span>
        ${actions}
      </article>
    `.trim();
  }

  function expenseTotalsByCategory() {
    const totals = new Map();
    state.transactions.filter((transaction) => transaction.type === "expense").forEach((transaction) => {
      const key = transaction.category || "other";
      totals.set(key, (totals.get(key) || 0) + (Number(transaction.amount) || 0));
    });
    return Array.from(totals.entries()).map(([id, value]) => ({
      id,
      value,
      category: categoryFor(id, "expense")
    })).sort((a, b) => b.value - a.value);
  }

  function renderChart() {
    const svg = $("#donutChart");
    const legend = $("#categoryLegend");
    const totals = expenseTotalsByCategory();
    const total = totals.reduce((sum, item) => sum + item.value, 0);
    const radius = 70;
    const circumference = Math.PI * 2 * radius;
    if (!total) {
      svg.innerHTML = `
        <circle class="donut-track" cx="100" cy="100" r="${radius}"/>
        <circle
          class="donut-track"
          cx="100"
          cy="100"
          r="53"
          style="stroke: rgba(255,255,255,.035); stroke-width: 1.2; stroke-dasharray: 3 6"/>
      `;
      legend.innerHTML = `
        <div class="empty-chart-copy">
          <span class="legend-swatch" style="background: rgba(255,255,255,.18)"></span>
          <span class="legend-name">No expenses yet</span>
          <span class="legend-percent">—</span>
        </div>
      `;
      svg.setAttribute("aria-label", "No expenses have been logged yet.");
      return;
    }
    let offset = 0;
    const segments = totals.map((item) => {
      const length = (item.value / total) * circumference;
      const selected = selectedChartCategory === item.id;
      const muted = selectedChartCategory && !selected;
      const circle = '<circle class="donut-segment' + (selected ? " is-selected" : "") + (muted ? " is-muted" : "") +
        '" data-chart-category="' + esc(item.id) + '" cx="100" cy="100" r="' + radius + '" stroke="' + item.category.color +
        '" stroke-dasharray="' + length.toFixed(3) + " " + circumference.toFixed(3) +
        '" stroke-dashoffset="' + (-offset).toFixed(3) + '" aria-label="' + esc(item.category.label) + " " +
        Math.round((item.value / total) * 100) + ' percent" tabindex="0" role="button"/>';
      offset += length;
      return circle;
    });
    svg.innerHTML = '<circle class="donut-track" cx="100" cy="100" r="' + radius + '"/>' + segments.join("");
    svg.setAttribute("aria-label", "Spending by category. Total spent " + money(total) + ".");
    legend.innerHTML = totals.map((item) => {
      const percent = Math.round((item.value / total) * 100);
      const selected = selectedChartCategory === item.id;
      const muted = selectedChartCategory && !selected;
      return '<button type="button" class="legend-item' + (selected ? " is-selected" : "") + (muted ? " is-muted" : "") +
        '" data-chart-category="' + esc(item.id) + '" aria-pressed="' + (selected ? "true" : "false") + '">' +
        '<span class="legend-swatch" style="background:' + item.category.color + '"></span>' +
        '<span class="legend-name">' + esc(item.category.label) + "</span>" +
        '<span class="legend-value">' + money(item.value) + "</span><span class=\"legend-percent\">" + percent + "%</span></button>";
    }).join("");
  }

  // Account cards and account-specific activity.
  function renderAccounts() {
    if (!state.accounts.some((account) => account.id === state.activeAccountId)) state.activeAccountId = state.accounts[0].id;
    const tabs = $("#accountTabs");
    tabs.innerHTML = state.accounts.map((account) => {
      const active = account.id === state.activeAccountId;
      return '<button type="button" class="account-tab' + (active ? " is-active" : "") + '" role="tab" aria-selected="' + (active ? "true" : "false") +
        '" data-account-id="' + esc(account.id) + '"><span class="account-tab-icon">' + esc(account.name.trim().charAt(0).toUpperCase() || "A") +
        '</span><span class="account-tab-copy"><strong>' + esc(account.name) + "</strong><small>" + money(accountBalance(account.id)) + "</small></span></button>";
    }).join("");
    const account = accountById(state.activeAccountId);
    if (!account) return;
    const activity = sortedTransactions(state.transactions.filter((transaction) => transaction.accountId === account.id));
    const income = activity.filter((transaction) => transaction.type === "income").reduce((sum, transaction) => sum + Number(transaction.amount), 0);
    const expense = activity.filter((transaction) => transaction.type === "expense").reduce((sum, transaction) => sum + Number(transaction.amount), 0);
    const last = activity[0];
    $("#accountFeature").innerHTML =
      '<div class="account-feature-top"><div class="account-feature-title"><span class="account-feature-symbol">' + esc(account.name.trim().charAt(0).toUpperCase() || "A") +
      '</span><span><strong>' + esc(account.name) + '</strong><small>Personal account</small></span></div><span class="account-number">ACCOUNT ' +
      esc(String(state.accounts.indexOf(account) + 1).padStart(2, "0")) + '</span></div>' +
      '<div><p class="account-balance-label">Current balance</p><p class="account-feature-balance">' + money(accountBalance(account.id)) + "</p></div>" +
      '<div class="account-feature-bottom"><div class="account-feature-meta"><span>' + (last ? "Last updated " + esc(transactionDate(last.date, false)) : "Ready when you are") +
      '</span><span><strong>' + money(income) + '</strong> in <span class="meta-separator">·</span> <strong>' + money(expense) + "</strong> out</span></div>" +
      '<div class="account-feature-actions"><button type="button" class="button button--lime" data-entry="income"><span class="plus-symbol">+</span> Cash in</button>' +
      '<button type="button" class="button button--outline" data-entry="expense"><span class="minus-symbol">−</span> Cash out</button></div></div>';
    renderRecentTransactions($("#accountTransactions"), 5, account.id);
  }

  // Transaction filtering and navigation.
  function transactionMatches(transaction) {
    const category = categoryFor(transaction.category, transaction.type).label.toLowerCase();
    const account = accountName(transaction.accountId).toLowerCase();
    const note = String(transaction.note || "").toLowerCase();
    const type = transaction.type === "income" ? "cash in income incoming" : "cash out expense outgoing";
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery = [note, category, account, type, money(transaction.amount)]
      .some((value) => value.toLowerCase().includes(query));
    if (query && !matchesQuery) return false;
    return filterChips.every((chip) => chip.type === "account" ? transaction.accountId === chip.value : transaction.category === chip.value);
  }

  function renderTransactions() {
    const target = $("#allTransactions");
    const transactions = sortedTransactions(state.transactions);
    const visible = transactions.filter(transactionMatches);
    $("#transactionCount").textContent = String(state.transactions.length);
    $("#resultSummary").textContent = searchQuery || filterChips.length
      ? "Showing " + visible.length + " of " + state.transactions.length + " transactions."
      : (state.transactions.length ? "Your transactions are stored on this device." : "Your activity will appear here as you add it.");
    renderFilterChips();
    if (!visible.length) {
      const hasAny = state.transactions.length > 0;
      const title = hasAny ? "No matching transactions" : "Nothing to show just yet";
      const description = hasAny ? "Try a different search or clear a filter." : "Your new transactions will appear here as soon as you log them.";
      target.innerHTML = createEmptyState(title, description, hasAny ? "" : "Log cash in", hasAny ? "" : "income", true).replace("empty-action", "empty-action");
      target.classList.add("transaction-empty");
    } else {
      target.classList.remove("transaction-empty");
      target.innerHTML = visible.map((transaction) => renderTransactionRow(transaction, { all: true })).join("");
    }
  }

  function filterLabel(chip) {
    if (chip.type === "account") return "Account: " + accountName(chip.value);
    return "Category: " + categoryFor(chip.value, "expense").label;
  }

  function renderFilterChips() {
    const target = $("#filterChips");
    if (!filterChips.length) {
      target.innerHTML = '<span class="filter-all">All activity</span>';
    } else {
      target.innerHTML = filterChips.map((chip, index) =>
        '<span class="filter-chip">' + esc(filterLabel(chip)) +
        '<button type="button" data-remove-filter="' + index + '" aria-label="Remove ' + esc(filterLabel(chip)) + ' filter">×</button></span>'
      ).join("");
    }
    $("#clearFilters").classList.toggle("is-hidden", !filterChips.length && !searchQuery);
  }

  function addFilter(type, value) {
    if (filterChips.some((chip) => chip.type === type && chip.value === value)) return;
    filterChips.push({ type, value });
    $("#filterPopover").classList.add("is-hidden");
    $("#filterAddButton").setAttribute("aria-expanded", "false");
    renderTransactions();
  }

  function renderFilterPopover() {
    const accountOptions = state.accounts.map((account) => {
      const exists = filterChips.some((chip) => chip.type === "account" && chip.value === account.id);
      if (exists) return "";
      return '<button class="filter-option" type="button" data-filter-add="account" data-filter-value="' + esc(account.id) +
        '"><span class="filter-option-icon">' + esc(account.name.trim().charAt(0).toUpperCase() || "A") + "</span>" + esc(account.name) +
        '<span>' + money(accountBalance(account.id)) + "</span></button>";
    }).join("");
    const availableCategories = expenseCategories.concat(incomeCategories.filter((category) =>
      !expenseCategories.some((expenseCategory) => expenseCategory.id === category.id)
    ));
    const categoryOptions = availableCategories.map((category) => {
      const exists = filterChips.some((chip) => chip.type === "category" && chip.value === category.id);
      if (exists) return "";
      return '<button class="filter-option" type="button" data-filter-add="category" data-filter-value="' + esc(category.id) +
        '"><span class="filter-option-icon">' + svgIcon(category.icon) + "</span>" + esc(category.label) + "</button>";
    }).join("");
    $("#filterPopover").innerHTML = '<p class="filter-group-label">ACCOUNT</p>' + (accountOptions || '<p class="filter-group-label">All accounts added</p>') +
      '<p class="filter-group-label">CATEGORY</p>' + (categoryOptions || '<p class="filter-group-label">All categories added</p>');
  }

  // Notifications and profile popovers.
  function renderNotifications() {
    const unread = state.notifications.filter((notification) => !notification.read).length;
    $("#notificationDot").classList.toggle("is-hidden", unread === 0);
    const target = $("#notificationPopover");
    if (!state.notifications.length) {
      target.innerHTML = `
        <div class="popover-heading">
          <strong>Notifications</strong>
          <span>All caught up</span>
        </div>
        <div class="notification-empty">
          <span class="notification-empty-icon">${svgIcon("bell")}</span>
          <strong>It’s quiet in here.</strong>
          <small>We’ll keep your recent money moves close by.</small>
        </div>
      `;
      return;
    }
    const items = state.notifications.slice(0, 6).map((notification) => {
      return '<div class="notification-item"><span class="transaction-icon ' + (notification.type === "income" ? "is-income" : "is-expense") + '">' +
        svgIcon(categoryFor(notification.category, notification.type).icon) +
        '</span><span><strong>' + esc(notification.text) + '</strong><small>' + esc(transactionDateTime(notification.createdAt)) + "</small></span></div>";
    }).join("");
    target.innerHTML = '<div class="popover-heading"><strong>Notifications</strong><span>' + unread + (unread === 1 ? " new update" : " new updates") + "</span></div>" +
      '<div class="notification-list">' + items + "</div>";
  }

  function renderProfileMenu() {
    $("#profilePopover").innerHTML =
      '<div class="profile-menu-head"><span class="avatar">' + esc(initials(userName())) + '</span><span><strong>' + esc(userName()) +
      "</strong><small>" + esc(state.user && state.user.email ? state.user.email : "Personal space") + "</small></span></div>" +
      '<button type="button" class="profile-menu-item" data-profile-action="edit">' + svgIcon("user") + "Edit profile details</button>" +
      '<button type="button" class="profile-menu-item profile-menu-item--logout" data-profile-action="logout">' + svgIcon("signout") + "Log out</button>";
  }

  // Local sign-in and welcome flow.
  function startAuth(mode) {
    authMode = mode;
    const signup = mode === "signup";
    $("#signInTab").classList.toggle("is-active", !signup);
    $("#signUpTab").classList.toggle("is-active", signup);
    $("#signInTab").setAttribute("aria-selected", String(!signup));
    $("#signUpTab").setAttribute("aria-selected", String(signup));
    $("#authNameWrap").classList.toggle("is-hidden", !signup);
    $("#authName").disabled = !signup;
    $("#authName").required = signup;
    $("#authPassword").autocomplete = signup ? "new-password" : "current-password";
    $("#authTitle").textContent = signup ? "A clearer money story starts here." : "A calmer way to keep track.";
    $("#authDescription").textContent = signup ? "Make a little space for everything coming in and going out." : "Pick up where you left off.";
    $("#authSubmit span").textContent = signup ? "Create your space" : "Sign in";
    $("#authName").value = "";
    $("#authEmail").value = state.user && state.user.email ? state.user.email : "";
    $("#authPassword").value = "";
  }

  function signIn(name, email) {
    const cleanedEmail = email.trim().toLowerCase();
    const cleanName = (name || "").trim();
    if (!state.user || state.user.email !== cleanedEmail || cleanName) {
      state.user = {
        name: cleanName || (state.user && state.user.name) || cleanedEmail.split("@")[0],
        email: cleanedEmail
      };
    } else if (!state.user.name) {
      state.user.name = cleanedEmail.split("@")[0];
    }
    state.loggedIn = true;
    activeView = "home";
    persist();
    authScreen.classList.add("is-hidden");
    appShell.classList.remove("is-hidden");
    setView("home");
    renderAll();
    startWelcome();
    setMascotPose("celebrating", 1100);
  }

  function signOut() {
    state.loggedIn = false;
    persist();
    appShell.classList.add("is-hidden");
    authScreen.classList.remove("is-hidden");
    closePopovers();
    startAuth("signin");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function welcomeMessage() {
    const firstName = userName().split(/\s+/)[0] || "there";
    const balance = totalBalance();
    if (balance > 0) return "Hi " + firstName + "! You have " + money(balance) + " across your accounts. Keep logging money in and out to see the full picture.";
    if (state.transactions.some((transaction) => transaction.type === "expense")) {
      return `Hi ${firstName}! Your accounts are ready. Log a Cash In whenever money comes your way to bring your balances up to date.`;
    }
    return "Hi " + firstName + "! I’m here to help you keep your money in view. Start with a Cash In to record what’s coming your way.";
  }

  function startWelcome() {
    const stage = $("#mascotStage");
    dockMascot(false);
    const bubble = $("#companionBubble");
    const text = $("#mascotText");
    const actions = $("#bubbleActions");
    stage.classList.remove("is-savings");
    stage.classList.add("is-intro");
    bubble.classList.remove("is-closed");
    $("#bubbleKicker").textContent = "ZENO · YOUR PECUNIA PAL";
    actions.innerHTML =
      '<button type="button" class="bubble-action bubble-action--primary" data-mascot-action="cash-in">Log Cash In</button>' +
      '<button type="button" class="bubble-action" data-mascot-action="accounts">View Accounts</button>' +
      '<button type="button" class="bubble-action bubble-action--quiet" data-mascot-action="dismiss">Got it!</button>';
    const message = welcomeMessage();
    text.textContent = "";
    clearInterval(introTimer);
    clearTimeout(introDockTimer);
    let index = 0;
    introTimer = setInterval(() => {
      index += 1;
      text.textContent = message.slice(0, index);
      if (index >= message.length) {
        clearInterval(introTimer);
        introTimer = null;
        introDockTimer = setTimeout(() => dockMascot(false), 2600);
      }
    }, 18);
    setTimeout(() => stage.classList.remove("is-intro"), 1200);
  }

  function dockMascot(closeBubble) {
    const stage = $("#mascotStage");
    clearInterval(introTimer);
    clearTimeout(introDockTimer);
    introTimer = null;
    introDockTimer = null;
    stage.classList.remove("is-intro", "is-savings");
    stage.classList.add("is-docked");
    if (stage.parentNode !== appShell) appShell.appendChild(stage);
    if (closeBubble) $("#companionBubble").classList.add("is-closed");
  }

  function openCompanionTip() {
    const tips = [
      "A small habit can help: add a note when you log a purchase, so you remember what mattered to you that day.",
      "Your accounts can have different jobs, like everyday spending or a future plan. Clear names make them easier to follow.",
      "Try checking your activity once a week. A quick look can help you notice where your pesos are going."
    ];
    const bubble = $("#companionBubble");
    const stage = $("#mascotStage");
    if (!stage.classList.contains("is-docked")) dockMascot(false);
    bubble.classList.remove("is-closed");
    $("#bubbleKicker").textContent = "A LITTLE MONEY TIP FROM ZENO";
    $("#mascotText").textContent = tips[mascotTipIndex % tips.length];
    mascotTipIndex += 1;
    $("#bubbleActions").innerHTML =
      '<button type="button" class="bubble-action bubble-action--primary" data-mascot-action="cash-in">Log Cash In</button>' +
      '<button type="button" class="bubble-action" data-mascot-action="cash-out">Log Cash Out</button>' +
      '<button type="button" class="bubble-action bubble-action--quiet" data-mascot-action="dismiss">Got it!</button>';
  }

  // Dialogs for transactions, accounts, and profile updates.
  function openEntry(type, transaction) {
    dialogKind = "transaction";
    editingTransactionId = transaction ? transaction.id : null;
    entryMode = transaction ? transaction.type : (type === "expense" ? "expense" : "income");
    const isEditing = Boolean(transaction);
    $("#entryDialogEyebrow").textContent = isEditing ? "UPDATE YOUR RECORD" : "YOUR MONEY";
    $("#entryDialogTitle").textContent = isEditing ? "Edit transaction" : "Log a transaction";
    $("#entryDialogSubtitle").textContent = isEditing ? "Keep the details true to what happened." : "A little detail helps keep your picture clear.";
    $("#entryDialogIcon").innerHTML = svgIcon(isEditing ? "edit" : entryMode === "income" ? "income" : "wallet");
    $("#saveEntryButton").innerHTML = (isEditing ? "Save changes" : "Save transaction") + ' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    $("#transactionFields").classList.remove("is-hidden");
    $("#accountFields").classList.add("is-hidden");
    $("#entryModeTabs").classList.remove("is-hidden");
    $("#dialogError").classList.add("is-hidden");
    $("#amountError").classList.add("is-hidden");
    entryForm.reset();
    $("#entryAmount").value = transaction ? String(transaction.amount) : "";
    $("#entryNote").value = transaction ? (transaction.note || "") : "";
    $("#entryDate").value = transaction ? localDateTimeValue(new Date(transaction.date)) : localDateTimeValue(new Date());
    populateAccountsSelect(transaction ? transaction.accountId : state.activeAccountId);
    setEntryMode(entryMode, transaction ? transaction.category : "");
    if (typeof entryDialog.showModal === "function") entryDialog.showModal();
    else entryDialog.setAttribute("open", "");
    setTimeout(() => $("#entryAmount").focus(), 40);
  }

  function populateAccountsSelect(selectedId) {
    const select = $("#entryAccount");
    select.innerHTML = state.accounts.map((account) => '<option value="' + esc(account.id) + '">' + esc(account.name) + "</option>").join("");
    if (state.accounts.some((account) => account.id === selectedId)) select.value = selectedId;
  }

  function renderEntryCategories(selectedId) {
    const select = $("#entryCategory");
    select.innerHTML = categoryList(entryMode).map((category) =>
      '<option value="' + esc(category.id) + '">' + esc(category.label) + "</option>"
    ).join("");
    if (selectedId && categoryList(entryMode).some((category) => category.id === selectedId)) select.value = selectedId;
  }

  function setEntryMode(mode, selectedCategoryId) {
    entryMode = mode === "expense" ? "expense" : "income";
    $$("[data-entry-mode]").forEach((button) => button.classList.toggle("is-active", button.dataset.entryMode === entryMode));
    renderEntryCategories(selectedCategoryId || "");
    $("#entryDialogIcon").innerHTML = svgIcon(entryMode === "income" ? "income" : "wallet");
  }

  function openAccountDialog() {
    dialogKind = "account";
    editingTransactionId = null;
    $("#entryDialogEyebrow").textContent = "GROW YOUR OVERVIEW";
    $("#entryDialogTitle").textContent = "Add an account";
    $("#entryDialogSubtitle").textContent = "Give this part of your money a name.";
    $("#entryDialogIcon").innerHTML = svgIcon("accounts");
    $("#entryModeTabs").classList.add("is-hidden");
    $("#transactionFields").classList.add("is-hidden");
    $("#accountFields").classList.remove("is-hidden");
    $("#accountFields").innerHTML = `
      <label class="field">
        <span>Account name</span>
        <input
          id="newAccountName"
          name="accountName"
          maxlength="32"
          placeholder="e.g. Travel fund"
          autocomplete="off">
      </label>
      <p class="account-field-hint">
        ${svgIcon("info")}
        New accounts start at ₱0.00. Add activity whenever you're ready.
      </p>
    `;
    $("#saveEntryButton").innerHTML = 'Add account <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    $("#dialogError").classList.add("is-hidden");
    entryForm.reset();
    if (typeof entryDialog.showModal === "function") entryDialog.showModal();
    else entryDialog.setAttribute("open", "");
    setTimeout(() => $("#newAccountName").focus(), 40);
  }

  function openProfileDialog() {
    dialogKind = "profile";
    editingTransactionId = null;
    $("#entryDialogEyebrow").textContent = "YOUR PERSONAL SPACE";
    $("#entryDialogTitle").textContent = "Profile details";
    $("#entryDialogSubtitle").textContent = "Keep your PECUNIA space up to date.";
    $("#entryDialogIcon").innerHTML = svgIcon("user");
    $("#entryModeTabs").classList.add("is-hidden");
    $("#transactionFields").classList.add("is-hidden");
    $("#accountFields").classList.remove("is-hidden");
    $("#accountFields").innerHTML = `
      <label class="field">
        <span>Your name</span>
        <input
          id="profileNameInput"
          maxlength="48"
          autocomplete="name"
          value="${esc(userName())}">
      </label>
      <label class="field">
        <span>Email address</span>
        <input
          id="profileEmailInput"
          type="email"
          autocomplete="email"
          value="${esc(state.user && state.user.email ? state.user.email : "")}" required>
      </label>
      <p class="account-field-hint">
        ${svgIcon("info")}
        These details stay in this browser. Your password is not saved.
      </p>
    `;
    $("#saveEntryButton").innerHTML = 'Save details <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    $("#dialogError").classList.add("is-hidden");
    entryForm.reset();
    $("#profileNameInput").value = userName();
    $("#profileEmailInput").value = state.user && state.user.email ? state.user.email : "";
    if (typeof entryDialog.showModal === "function") entryDialog.showModal();
    else entryDialog.setAttribute("open", "");
    setTimeout(() => $("#profileNameInput").focus(), 40);
  }

  function closeEntryDialog() {
    if (typeof entryDialog.close === "function" && entryDialog.open) entryDialog.close();
    else entryDialog.removeAttribute("open");
  }

  function openSavingsDialog(mode) {
    savingsDialogMode = mode === "goal" || mode === "target" ? mode : "contribute";
    const nameField = $("#savingsGoalNameField");
    const selectField = $("#savingsGoalSelectField");
    const nameInput = $("#savingsGoalName");
    const amountInput = $("#savingsAmount");
    const select = $("#savingsGoalSelect");
    const isGoal = savingsDialogMode === "goal";
    const isTarget = savingsDialogMode === "target";

    $("#savingsForm").reset();
    $("#savingsDialogError").classList.add("is-hidden");
    nameField.hidden = !isGoal;
    nameInput.required = isGoal;
    selectField.hidden = isGoal || isTarget || !state.savingsGoals.length;
    select.innerHTML = '<option value="">Overall savings</option>' + state.savingsGoals.map((goal) =>
      '<option value="' + esc(goal.id) + '">' + esc(goal.name || "Savings goal") + "</option>"
    ).join("");

    if (isGoal) {
      $("#savingsDialogEyebrow").textContent = "MAKE A PLAN";
      $("#savingsDialogTitle").textContent = "Create a savings goal";
      $("#savingsDialogSubtitle").textContent = "Give your next milestone a name and a target.";
      $("#savingsAmountLabel").textContent = "Goal target";
      $("#saveSavingsButton").textContent = "Create goal";
      $("#savingsDialogIcon").innerHTML = svgIcon("savings");
      amountInput.value = "";
    } else if (isTarget) {
      $("#savingsDialogEyebrow").textContent = "YOUR SAVINGS";
      $("#savingsDialogTitle").textContent = "Set your target";
      $("#savingsDialogSubtitle").textContent = "Choose the amount you’re working toward.";
      $("#savingsAmountLabel").textContent = "Savings target";
      $("#saveSavingsButton").textContent = "Save target";
      $("#savingsDialogIcon").innerHTML = svgIcon("savings");
      amountInput.value = String(Number(state.savingsTarget) || 1750);
    } else {
      $("#savingsDialogEyebrow").textContent = "YOUR SAVINGS";
      $("#savingsDialogTitle").textContent = "Add savings";
      $("#savingsDialogSubtitle").textContent = "Add an amount to your savings progress.";
      $("#savingsAmountLabel").textContent = "Amount to add";
      $("#saveSavingsButton").textContent = "Add savings";
      $("#savingsDialogIcon").innerHTML = svgIcon("savings");
      amountInput.value = "";
    }

    if (typeof savingsDialog.showModal === "function") savingsDialog.showModal();
    else savingsDialog.setAttribute("open", "");
    setTimeout(() => (isGoal ? nameInput : amountInput).focus(), 40);
  }

  function closeSavingsDialog() {
    if (typeof savingsDialog.close === "function" && savingsDialog.open) savingsDialog.close();
    else savingsDialog.removeAttribute("open");
  }

  function saveSavingsAction(event) {
    event.preventDefault();
    const amount = Number($("#savingsAmount").value);
    const name = $("#savingsGoalName").value.trim();
    const nameInput = $("#savingsGoalName");
    const amountInput = $("#savingsAmount");
    if (!$("#savingsForm").reportValidity()) return;
    if (!Number.isFinite(amount) || amount <= 0) {
      $("#savingsDialogError").textContent = "Enter an amount greater than zero.";
      $("#savingsDialogError").classList.remove("is-hidden");
      amountInput.focus();
      return;
    }
    if (savingsDialogMode === "goal" && !name) {
      nameInput.focus();
      return;
    }

    const roundedAmount = Math.round(amount * 100) / 100;
    let toastMessage = "Savings updated.";
    if (savingsDialogMode === "goal") {
      state.savingsGoals.push({
        id: "savings-goal-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        name,
        target: roundedAmount,
        saved: 0
      });
      toastMessage = name + " goal created.";
    } else if (savingsDialogMode === "target") {
      state.savingsTarget = roundedAmount;
      toastMessage = "Savings target updated.";
    } else {
      state.savingsBalance = (Number(state.savingsBalance) || 0) + roundedAmount;
      const goalId = $("#savingsGoalSelect").value;
      const goal = state.savingsGoals.find((item) => item.id === goalId);
      if (goal) goal.saved = (Number(goal.saved) || 0) + roundedAmount;
      toastMessage = "Savings added. Your progress is up to date.";
    }

    persist();
    closeSavingsDialog();
    renderAll();
    setMascotPose(activeView === "savings" ? savingsMood().pose : "celebrating", activeView === "savings" ? 1200 : 1100);
    showToast(toastMessage);
  }

  // Save, edit, and remove financial records.
  function addNotification(transaction) {
    if (!settingsPreferences.activityNotifications) return;

    const category = categoryFor(transaction.category, transaction.type);
    const entryType = transaction.type === "income" ? "Cash in" : "Cash out";
    const recordSummary = `${entryType} · ${money(transaction.amount)} in ${accountName(transaction.accountId)} (${category.label})`;

    state.notifications.unshift({
      id: "notification-" + Date.now(),
      type: transaction.type,
      category: transaction.category,
      text: recordSummary,
      createdAt: new Date().toISOString(),
      read: false
    });
    state.notifications = state.notifications.slice(0, 8);
  }

  function saveTransaction() {
    const amountInput = $("#entryAmount");
    const amount = Number(amountInput.value);
    if (!Number.isFinite(amount) || amount <= 0) {
      $("#amountError").classList.remove("is-hidden");
      amountInput.focus();
      return;
    }
    const accountId = $("#entryAccount").value;
    if (!accountId || !state.accounts.some((account) => account.id === accountId)) {
      showDialogError("Choose an account for this transaction.");
      return;
    }
    const dateValue = $("#entryDate").value;
    const date = dateValue ? new Date(dateValue) : new Date();
    if (!Number.isFinite(date.getTime())) {
      showDialogError("Choose a valid date and time.");
      return;
    }
    const previous = editingTransactionId ? state.transactions.find((item) => item.id === editingTransactionId) : null;
    const transaction = {
      id: previous ? previous.id : "transaction-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      type: entryMode,
      amount: Math.round(amount * 100) / 100,
      accountId,
      category: $("#entryCategory").value,
      note: $("#entryNote").value.trim(),
      date: date.toISOString(),
      createdAt: previous ? previous.createdAt : new Date().toISOString()
    };
    if (previous) {
      state.transactions = state.transactions.map((item) => item.id === previous.id ? transaction : item);
    } else {
      state.transactions.push(transaction);
      addNotification(transaction);
    }
    state.activeAccountId = transaction.accountId;
    persist();
    closeEntryDialog();
    renderAll();
    if (!previous) {
      if (transaction.type === "income") {
        setMascotPose("celebrating", 1500);
        celebrateMascot();
        showToast("Cash in saved. Your balance is up to date.");
      } else {
        setMascotPose("thinking", 850);
        startleMascot();
        showToast("Cash out saved. Your balance is up to date.");
      }
    } else {
      showToast("Transaction updated.");
    }
  }

  function showDialogError(message) {
    const element = $("#dialogError");
    element.textContent = message;
    element.classList.remove("is-hidden");
  }

  function saveAccount() {
    const input = $("#newAccountName");
    const name = input ? input.value.trim() : "";
    if (!name) {
      showDialogError("Add a name for this account.");
      if (input) input.focus();
      return;
    }
    if (state.accounts.some((account) => account.name.toLowerCase() === name.toLowerCase())) {
      showDialogError("An account with that name already exists.");
      input.focus();
      return;
    }
    const account = { id: "account-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6), name, openingBalance: 0, createdAt: new Date().toISOString() };
    state.accounts.push(account);
    state.activeAccountId = account.id;
    persist();
    closeEntryDialog();
    renderAll();
    setView("accounts");
    setMascotPose("celebrating", 1200);
    showToast(name + " is ready to use.");
  }

  function saveProfile() {
    const name = $("#profileNameInput").value.trim();
    const email = $("#profileEmailInput").value.trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showDialogError("Enter a valid email address.");
      $("#profileEmailInput").focus();
      return;
    }
    state.user = { name: name || email.split("@")[0], email };
    persist();
    closeEntryDialog();
    renderAll();
    setMascotPose("celebrating", 1200);
    showToast("Profile details saved.");
  }

  function deleteTransaction(id) {
    const transaction = state.transactions.find((item) => item.id === id);
    if (!transaction) return;
    const label = transaction.note || categoryFor(transaction.category, transaction.type).label;
    if (!window.confirm("Delete this transaction: " + label + "?")) return;
    state.transactions = state.transactions.filter((item) => item.id !== id);
    persist();
    renderAll();
    showToast("Transaction deleted.");
  }

  function openTransactionForEdit(id) {
    const transaction = state.transactions.find((item) => item.id === id);
    if (transaction) openEntry(transaction.type, transaction);
  }

  function openNotifications() {
    const popover = $("#notificationPopover");
    const button = $("#notificationButton");
    const opening = popover.classList.contains("is-hidden");
    closePopovers();
    if (opening) {
      popover.classList.remove("is-hidden");
      button.setAttribute("aria-expanded", "true");
      state.notifications = state.notifications.map((notification) => Object.assign({}, notification, { read: true }));
      persist();
      renderNotifications();
      popover.classList.remove("is-hidden");
      button.setAttribute("aria-expanded", "true");
    }
  }

  function toggleProfile() {
    const popover = $("#profilePopover");
    const button = $("#profileButton");
    const opening = popover.classList.contains("is-hidden");
    closePopovers();
    if (opening) {
      popover.classList.remove("is-hidden");
      button.setAttribute("aria-expanded", "true");
    }
  }

  function toggleFilterPopover() {
    const popover = $("#filterPopover");
    const button = $("#filterAddButton");
    const opening = popover.classList.contains("is-hidden");
    closePopovers();
    if (opening) {
      renderFilterPopover();
      popover.classList.remove("is-hidden");
      button.setAttribute("aria-expanded", "true");
    }
  }

  function closePopovers() {
    $("#notificationPopover").classList.add("is-hidden");
    $("#profilePopover").classList.add("is-hidden");
    $("#filterPopover").classList.add("is-hidden");
    $("#notificationButton").setAttribute("aria-expanded", "false");
    $("#profileButton").setAttribute("aria-expanded", "false");
    $("#filterAddButton").setAttribute("aria-expanded", "false");
  }

  function goToCategory(categoryId) {
    selectedChartCategory = selectedChartCategory === categoryId ? "" : categoryId;
    filterChips = selectedChartCategory ? [{ type: "category", value: selectedChartCategory }] : [];
    searchQuery = "";
    $("#transactionSearch").value = "";
    setView("transactions");
    renderHome();
    renderTransactions();
  }

  // Mascot reactions and event handling.
  function mascotAnimation(className) {
    const figure = $("#mascotFigure");
    figure.classList.remove("mascot-shock", "mascot-celebrate");
    void figure.offsetWidth;
    figure.classList.add(className);
    setTimeout(() => figure.classList.remove(className), className === "mascot-celebrate" ? 1500 : 1000);
  }

  function celebrateMascot() {
    mascotAnimation("mascot-celebrate");
    const rect = $("#mascotFigure").getBoundingClientRect();
    for (let i = 0; i < 5; i += 1) {
      const coin = document.createElement("span");
      coin.className = "coin-particle";
      coin.textContent = "₱";
      coin.style.left = Math.round(rect.left + rect.width * (.22 + Math.random() * .58)) + "px";
      coin.style.top = Math.round(rect.top + rect.height * (.32 + Math.random() * .42)) + "px";
      coin.style.animationDelay = (i * 60) + "ms";
      document.body.appendChild(coin);
      setTimeout(() => coin.remove(), 1450 + i * 60);
    }
  }

  function startleMascot() {
    mascotAnimation("mascot-shock");
  }

  function handleMascotAction(action) {
    if (action === "cash-in") {
      dockMascot(true);
      openEntry("income");
    } else if (action === "cash-out") {
      dockMascot(true);
      openEntry("expense");
    } else if (action === "accounts") {
      dockMascot(true);
      setView("accounts");
    } else if (action === "dismiss") {
      dockMascot(true);
    }
  }

  // Mount Zeno and connect page interactions.
  function setupModel() {
    const figure = $("#mascotFigure");
    const mount = $("#mascotMount");
    const visual = Mascot({ pose: "idle", className: "h-full w-full" });
    mount.replaceChildren(visual);
    setMascotPose("idle");
    const model = $("model-viewer", visual);
    model.addEventListener("load", () => figure.classList.remove("is-fallback"));
    model.addEventListener("error", () => figure.classList.add("is-fallback"));
    setTimeout(() => {
      if (!window.customElements || !window.customElements.get("model-viewer")) figure.classList.add("is-fallback");
      else if (!model.loaded) figure.classList.add("is-fallback");
    }, 6500);
    $("#mascotFigure").addEventListener("click", (event) => {
      if (event.target.closest && event.target.closest(".bubble-action")) return;
      setMascotPose("waving", 1100);
      if (activeView !== "savings") openCompanionTip();
    });
    $("#mascotFigure").addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setMascotPose("waving", 1100);
        if (activeView !== "savings") openCompanionTip();
      }
    });
    figure.addEventListener("mouseenter", () => {
      setMascotPose("waving");
    });
    figure.addEventListener("mouseleave", () => {
      if (currentMascotPose === "waving") setMascotPose(restingMascotPose());
    });
  }

  function bindEvents() {
    $$('[data-theme-choice]').forEach((button) => button.addEventListener("click", () => {
      applyTheme(button.dataset.themeChoice);
    }));
    $$('[data-accent-choice]').forEach((button) => button.addEventListener("click", () => {
      applyAccent(button.dataset.accentChoice);
    }));
    $('[data-setting-toggle="notifications"]').addEventListener("click", (event) => {
      settingsPreferences.activityNotifications = event.currentTarget.getAttribute("aria-checked") !== "true";
      saveSettingsPreferences();
      renderSettings();
    });
    $$(".settings-jump a").forEach((link) => link.addEventListener("click", (event) => {
      const section = $(link.getAttribute("href"));
      if (!section) return;
      event.preventDefault();
      $$(".settings-jump a").forEach((item) => item.classList.toggle("is-active", item === link));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        section.scrollIntoView();
      } else {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      history.replaceState(null, "", link.getAttribute("href"));
    }));
    document.addEventListener("focusin", (event) => {
      if (event.target.matches && event.target.matches("input, textarea, select")) setMascotPose("thinking");
    });
    document.addEventListener("focusout", (event) => {
      if (!event.target.matches || !event.target.matches("input, textarea, select")) return;
      setTimeout(() => {
        const active = document.activeElement;
        if (currentMascotPose === "thinking" && !(active && active.matches && active.matches("input, textarea, select"))) {
          setMascotPose(restingMascotPose());
        }
      }, 0);
    });
    document.addEventListener("input", (event) => {
      if (event.target.matches && event.target.matches("input, textarea, select")) setMascotPose("thinking", 950);
    });
    $("#signInTab").addEventListener("click", () => startAuth("signin"));
    $("#signUpTab").addEventListener("click", () => startAuth("signup"));
    $("#authForm").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      const name = authMode === "signup" ? $("#authName").value : "";
      signIn(name, $("#authEmail").value);
    });
    $("#passwordToggle").addEventListener("click", () => {
      const input = $("#authPassword");
      const visible = input.type === "password";
      input.type = visible ? "text" : "password";
      $("#passwordToggle").setAttribute("aria-label", visible ? "Hide password" : "Show password");
      $("#passwordToggle").setAttribute("aria-pressed", String(visible));
    });
    $$("[data-social]").forEach((button) => button.addEventListener("click", () => showToast(button.dataset.social + " sign-in is not connected in this local app.")));
    $("#logoutButton").addEventListener("click", signOut);
    $("#notificationButton").addEventListener("click", openNotifications);
    $("#profileButton").addEventListener("click", toggleProfile);
    $("#filterAddButton").addEventListener("click", toggleFilterPopover);
    $("#addAccountTop").addEventListener("click", openAccountDialog);
    $("#addAccountTab").addEventListener("click", openAccountDialog);
    $("#cancelEntry").addEventListener("click", closeEntryDialog);
    $("#cancelSavingsDialog").addEventListener("click", closeSavingsDialog);
    $("#savingsForm").addEventListener("submit", saveSavingsAction);
    $("#savingsForm").addEventListener("input", () => $("#savingsDialogError").classList.add("is-hidden"));
    $("#entryForm").addEventListener("submit", (event) => {
      event.preventDefault();
      if (dialogKind === "transaction") saveTransaction();
      else if (dialogKind === "account") saveAccount();
      else saveProfile();
    });
    $("#entryForm").addEventListener("input", (event) => {
      if (event.target.id === "entryAmount" && Number(event.target.value) > 0) $("#amountError").classList.add("is-hidden");
      if (!$("#dialogError").classList.contains("is-hidden")) $("#dialogError").classList.add("is-hidden");
    });
    $("#entryModeTabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-entry-mode]");
      if (button) setEntryMode(button.dataset.entryMode);
    });
    $("#accountTabs").addEventListener("click", (event) => {
      const tab = event.target.closest("[data-account-id]");
      if (!tab) return;
      state.activeAccountId = tab.dataset.accountId;
      persist();
      renderAccounts();
    });
    $("#transactionSearch").addEventListener("input", (event) => {
      searchQuery = event.target.value;
      renderTransactions();
    });
    $("#clearFilters").addEventListener("click", () => {
      filterChips = [];
      searchQuery = "";
      selectedChartCategory = "";
      $("#transactionSearch").value = "";
      renderHome();
      renderTransactions();
    });
    $("#donutChart").addEventListener("click", (event) => {
      const segment = event.target.closest("[data-chart-category]");
      if (segment) goToCategory(segment.dataset.chartCategory);
    });
    $("#donutChart").addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target.dataset.chartCategory) {
        event.preventDefault();
        goToCategory(event.target.dataset.chartCategory);
      }
    });
    $("#categoryLegend").addEventListener("click", (event) => {
      const item = event.target.closest("[data-chart-category]");
      if (item) goToCategory(item.dataset.chartCategory);
    });
    $("#bubbleActions").addEventListener("click", (event) => {
      const button = event.target.closest("[data-mascot-action]");
      if (button) handleMascotAction(button.dataset.mascotAction);
    });
    document.addEventListener("click", (event) => {
      const viewButton = event.target.closest("[data-view]");
      if (viewButton) {
        setView(viewButton.dataset.view);
        return;
      }
      const goButton = event.target.closest("[data-go]");
      if (goButton) {
        setView(goButton.dataset.go);
        return;
      }
      const entryButton = event.target.closest("[data-entry]");
      if (entryButton) {
        openEntry(entryButton.dataset.entry);
        return;
      }
      const savingsButton = event.target.closest("[data-savings-action]");
      if (savingsButton) {
        openSavingsDialog(savingsButton.dataset.savingsAction);
        return;
      }
      const editButton = event.target.closest("[data-edit]");
      if (editButton) {
        openTransactionForEdit(editButton.dataset.edit);
        return;
      }
      const deleteButton = event.target.closest("[data-delete]");
      if (deleteButton) {
        deleteTransaction(deleteButton.dataset.delete);
        return;
      }
      const removeFilterButton = event.target.closest("[data-remove-filter]");
      if (removeFilterButton) {
        const removed = filterChips.splice(Number(removeFilterButton.dataset.removeFilter), 1)[0];
        if (removed && removed.type === "category" && selectedChartCategory === removed.value) {
          selectedChartCategory = "";
          renderHome();
        }
        renderTransactions();
        return;
      }
      const filterButton = event.target.closest("[data-filter-add]");
      if (filterButton) {
        addFilter(filterButton.dataset.filterAdd, filterButton.dataset.filterValue);
        renderTransactions();
        return;
      }
      const profileAction = event.target.closest("[data-profile-action]");
      if (profileAction) {
        closePopovers();
        if (profileAction.dataset.profileAction === "logout") signOut();
        else openProfileDialog();
        return;
      }
      if (!event.target.closest(".popover-anchor") && !event.target.closest(".filter-add-anchor")) closePopovers();
      if (!event.target.closest("#mascotFigure") && $("#mascotStage").classList.contains("is-docked") &&
          !event.target.closest(".mascot-stage")) {
        const bubble = $("#companionBubble");
        if (!bubble.classList.contains("is-closed")) bubble.classList.add("is-closed");
      }
    });
    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setView("transactions");
        $("#transactionSearch").focus();
      }
      if (event.key === "Escape") closePopovers();
    });
  }

  function init() {
    applyTheme(document.documentElement.dataset.theme);
    applyAccent(document.documentElement.dataset.accent || settingsPreferences.accent);
    bindEvents();
    setupModel();
    startAuth(authMode);
    if (state.user && state.loggedIn) {
      authScreen.classList.add("is-hidden");
      appShell.classList.remove("is-hidden");
      setView("home");
      renderAll();
      startWelcome();
      setMascotPose("celebrating", 1100);
    } else {
      authScreen.classList.remove("is-hidden");
      appShell.classList.add("is-hidden");
    }
  }

  init();
})();
