const storageKey = "ruta-english-level-app-state";
const stepOffsetPattern = [0, 24, 52, 24, 0];
const appScreens = ["home", "placement", "learn", "progress", "profile"];

const dailyQuotes = [
  {
    text: "Small English steps still count as real progress.",
    source: "Ruta reminder"
  },
  {
    text: "Confidence grows when you keep showing up, even on short study days.",
    source: "Daily focus"
  },
  {
    text: "Clear practice beats perfect practice when you are building a new language.",
    source: "Study note"
  },
  {
    text: "One more answer, one more sentence, one more level.",
    source: "Momentum"
  },
  {
    text: "Your voice in English gets stronger every time you use it.",
    source: "Language coach"
  }
];

const screenMeta = {
  home: {
    kicker: "Dashboard",
    note: "See your next best step and jump right into it."
  },
  placement: {
    kicker: "Placement",
    note: "Profile first, then the 25-question placement quiz."
  },
  learn: {
    kicker: "Learn",
    note: "Only one level is open at a time, with mini-steps inside it."
  },
  progress: {
    kicker: "Progress",
    note: "Track XP, completed steps, and what unlocks next."
  },
  profile: {
    kicker: "Profile",
    note: "Adjust your learner profile, app look, and study controls."
  }
};

const state = {
  bootstrap: null,
  profile: null,
  profileReady: false,
  placement: null,
  progress: null,
  selectedLevelId: null,
  selectedStepId: null,
  levelStepProgress: null,
  quizAnswers: [],
  quizIndex: 0,
  quizStatus: "idle",
  activeScreen: "home",
  preferences: {
    theme: "sunrise",
    nightMode: false,
    editMode: false
  }
};

const elements = {
  body: document.body,
  phoneScreen: document.querySelector("#phone-screen"),
  statusBanner: document.querySelector("#status-banner"),
  screenKicker: document.querySelector("#screen-kicker"),
  screenTitle: document.querySelector("#screen-title"),
  screenNote: document.querySelector("#screen-note"),
  heroCard: document.querySelector("#hero-card"),
  homeSummary: document.querySelector("#home-summary"),
  todayFocusCard: document.querySelector("#today-focus-card"),
  dailyQuoteCard: document.querySelector("#daily-quote-card"),
  homeActionPanel: document.querySelector("#home-action-panel"),
  progressHud: document.querySelector("#progress-hud"),
  questPanel: document.querySelector("#quest-panel"),
  statsPanel: document.querySelector("#stats-panel"),
  profilePanel: document.querySelector("#profile-panel"),
  placementForm: document.querySelector("#placement-form"),
  profileSubmitButton: document.querySelector("#profile-submit-button"),
  quizCounter: document.querySelector("#quiz-counter"),
  quizPanel: document.querySelector("#quiz-panel"),
  levelsList: document.querySelector("#levels-list"),
  levelFocus: document.querySelector("#level-focus"),
  completeLevelButton: document.querySelector("#complete-level-button"),
  resetDemoButton: document.querySelector("#reset-demo-button"),
  screenNodes: Array.from(document.querySelectorAll(".app-screen")),
  navButtons: Array.from(document.querySelectorAll("[data-screen-target]"))
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function unique(values) {
  return Array.from(new Set(values));
}

function isValidScreen(screenId) {
  return appScreens.includes(screenId);
}

function getRelativeCandidates(path) {
  return unique([path, `./${path}`]);
}

function getSafePreferences(preferences) {
  return {
    theme: preferences?.theme === "ocean" ? "ocean" : "sunrise",
    nightMode: Boolean(preferences?.nightMode),
    editMode: Boolean(preferences?.editMode)
  };
}

function getDisplayName() {
  return state.profile?.studentName || "Learner";
}

function getLevelById(levelId) {
  return state.bootstrap?.curriculum.levels.find((level) => level.id === levelId) || null;
}

function getVisibleLevels() {
  return [...(state.bootstrap?.curriculum.levels || [])].sort((left, right) => left.order - right.order);
}

function getCurrentLevel() {
  return getLevelById(state.progress?.currentLevelId) || getVisibleLevels()[0] || null;
}

function getStepsForLevel(level) {
  if (!level) {
    return [];
  }

  const lessonSteps = level.lessons.map((lesson, index) => ({
    id: `${level.id}-step-lesson-${index + 1}`,
    kind: "lesson",
    orbLabel: String(index + 1),
    title: `Lesson ${index + 1}`,
    subtitle: lesson.title,
    summary: lesson.objectives[0] || level.focus,
    payload: lesson
  }));

  return [
    ...lessonSteps,
    {
      id: `${level.id}-step-quiz`,
      kind: "quiz",
      orbLabel: "Q",
      title: "Quiz",
      subtitle: level.assessments.quiz.title,
      summary: "Independent checkpoint. No hints are shown.",
      payload: level.assessments.quiz
    },
    {
      id: `${level.id}-step-test`,
      kind: "test",
      orbLabel: "T",
      title: "Test",
      subtitle: level.assessments.test.title,
      summary: "Final level check. This also stays fully independent.",
      payload: level.assessments.test
    }
  ];
}

function createStartingProgress() {
  const levels = getVisibleLevels();
  const firstLevelId = levels[0]?.id ?? "level-1";

  return {
    currentLevelId: firstLevelId,
    unlockedIds: [firstLevelId],
    completedIds: [],
    creditedIds: [],
    visibleLevelIds: levels.map((level) => level.id)
  };
}

function createDefaultLevelStepProgress() {
  const progress = {};

  getVisibleLevels().forEach((level) => {
    const steps = getStepsForLevel(level);
    const firstStepId = steps[0]?.id ?? null;

    progress[level.id] = {
      currentStepId: firstStepId,
      unlockedStepIds: firstStepId ? [firstStepId] : [],
      completedStepIds: []
    };
  });

  return progress;
}

function getLevelStepState(levelId) {
  return state.levelStepProgress?.[levelId] ?? null;
}

function getPreferredStepId(levelId) {
  const level = getLevelById(levelId);
  const steps = getStepsForLevel(level);
  const stepState = getLevelStepState(levelId);

  if (!stepState || steps.length === 0) {
    return null;
  }

  if (stepState.currentStepId) {
    return stepState.currentStepId;
  }

  const lastCompleted = [...stepState.completedStepIds]
    .map((stepId) => steps.find((step) => step.id === stepId))
    .filter(Boolean)
    .sort((left, right) => steps.findIndex((step) => step.id === left.id) - steps.findIndex((step) => step.id === right.id))
    .at(-1);

  return lastCompleted?.id ?? steps[0]?.id ?? null;
}

function getStepById(levelId, stepId) {
  return getStepsForLevel(getLevelById(levelId)).find((step) => step.id === stepId) || null;
}

function getCurrentStep() {
  const currentLevel = getCurrentLevel();
  const currentStepId = currentLevel ? getLevelStepState(currentLevel.id)?.currentStepId : null;
  return currentLevel && currentStepId ? getStepById(currentLevel.id, currentStepId) : null;
}

function getLevelStatus(levelId) {
  if (state.progress.completedIds.includes(levelId)) {
    return "completed";
  }

  if (state.progress.currentLevelId === levelId) {
    return "current";
  }

  if (state.progress.unlockedIds.includes(levelId)) {
    return "ready";
  }

  return "locked";
}

function getStepStatus(levelId, stepId) {
  const stepState = getLevelStepState(levelId);

  if (!stepState) {
    return "locked";
  }

  if (stepState.completedStepIds.includes(stepId)) {
    return "completed";
  }

  if (stepState.currentStepId === stepId) {
    return "current";
  }

  if (stepState.unlockedStepIds.includes(stepId)) {
    return "ready";
  }

  return "locked";
}

function setSelectedLevel(levelId) {
  state.selectedLevelId = levelId;
  state.selectedStepId = getPreferredStepId(levelId);
}

function normalizeProfilePayload(payload = {}) {
  const answers = Array.isArray(payload.answers) ? payload.answers.map(Number) : [];

  return {
    studentName: String(payload.studentName || "Student").trim() || "Student",
    ageGroup: payload.ageGroup || "14-16",
    country: String(payload.country || "Mexico").trim() || "Mexico",
    learningGoal: payload.learningGoal || "school-success",
    answers
  };
}

function calculateCorrectCountLocally(answers) {
  return state.bootstrap.placementQuizQuestions.reduce((count, question, index) => {
    return count + (answers[index] === question.correctOption ? 1 : 0);
  }, 0);
}

function getPlacementBandLocally(score) {
  return (
    state.bootstrap.placementBands.find((band) => score >= band.minScore && score <= band.maxScore) ??
    state.bootstrap.placementBands[0]
  );
}

function createProgressFromPlacementLocally(placement) {
  const orderedLevels = getVisibleLevels();
  const currentLevel =
    orderedLevels.find((level) => level.id === placement.startingLevelId) ?? orderedLevels[0] ?? null;

  return {
    currentLevelId: currentLevel ? currentLevel.id : null,
    unlockedIds: currentLevel ? [currentLevel.id] : [],
    completedIds: [],
    creditedIds: placement.autoCreditedLevelIds ?? [],
    visibleLevelIds: orderedLevels.map((level) => level.id)
  };
}

function calculatePlacementLocally(payload = {}) {
  const profile = normalizeProfilePayload(payload);
  const answers = profile.answers.slice(0, state.bootstrap.placementQuizQuestions.length);

  if (answers.length !== state.bootstrap.placementQuizQuestions.length) {
    throw new Error(`Expected ${state.bootstrap.placementQuizQuestions.length} placement answers.`);
  }

  const correctCount = calculateCorrectCountLocally(answers);
  const placementBand = getPlacementBandLocally(correctCount);
  const startingLevelId = getVisibleLevels()[0]?.id ?? "level-1";
  const placement = {
    profile,
    placementBandId: placementBand.id,
    stageLabel: placementBand.label,
    correctCount,
    totalQuestions: state.bootstrap.placementQuizQuestions.length,
    startingLevelId,
    autoCreditedLevelIds: [],
    notes: [
      `Placement profile: ${placementBand.label}.`,
      "You begin in Level 1 and unlock the next levels one by one.",
      placementBand.summary,
      "Quizzes and tests never show hints."
    ]
  };

  return {
    profile,
    placement,
    progress: createProgressFromPlacementLocally(placement)
  };
}

async function fetchJsonFromCandidates(candidates) {
  let lastError = null;

  for (const candidate of candidates) {
    try {
      const response = await fetch(candidate, {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`Request failed for ${candidate}: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Unable to load JSON data.");
}

async function loadBootstrapPayload() {
  return await fetchJsonFromCandidates([
    ...getRelativeCandidates("bootstrap.json"),
    ...getRelativeCandidates("api/bootstrap")
  ]);
}

function focusCurrentPath() {
  if (state.progress?.currentLevelId) {
    setSelectedLevel(state.progress.currentLevelId);
  }
}

function persistState() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      profile: state.profile,
      profileReady: state.profileReady,
      placement: state.placement,
      progress: state.progress,
      selectedLevelId: state.selectedLevelId,
      selectedStepId: state.selectedStepId,
      levelStepProgress: state.levelStepProgress,
      quizAnswers: state.quizAnswers,
      quizIndex: state.quizIndex,
      quizStatus: state.quizStatus,
      activeScreen: state.activeScreen,
      preferences: state.preferences
    })
  );
}

function restoreState() {
  const raw = localStorage.getItem(storageKey);

  if (!raw) {
    return false;
  }

  try {
    const parsed = JSON.parse(raw);
    state.profile = parsed.profile;
    state.profileReady = Boolean(parsed.profileReady);
    state.placement = parsed.placement;
    state.progress = parsed.progress;
    state.selectedLevelId = parsed.selectedLevelId;
    state.selectedStepId = parsed.selectedStepId;
    state.levelStepProgress = parsed.levelStepProgress;
    state.quizAnswers = Array.isArray(parsed.quizAnswers) ? parsed.quizAnswers : [];
    state.quizIndex = Number.isInteger(parsed.quizIndex) ? parsed.quizIndex : 0;
    state.quizStatus = parsed.quizStatus || "idle";
    state.activeScreen = isValidScreen(parsed.activeScreen) ? parsed.activeScreen : "home";
    state.preferences = getSafePreferences(parsed.preferences);
    return true;
  } catch {
    return false;
  }
}

function loadInitialState() {
  state.profile = {
    studentName: "Marisol",
    ageGroup: "14-16",
    country: "Mexico",
    learningGoal: "school-success"
  };
  state.profileReady = false;
  state.placement = null;
  state.progress = createStartingProgress();
  state.levelStepProgress = createDefaultLevelStepProgress();
  state.activeScreen = "home";
  state.preferences = {
    theme: "sunrise",
    nightMode: false,
    editMode: false
  };
  setSelectedLevel(state.progress.currentLevelId);
  state.quizAnswers = Array(state.bootstrap.placementQuizQuestions.length).fill(null);
  state.quizIndex = 0;
  state.quizStatus = "idle";
  persistState();
}

function syncForm() {
  if (!state.profile) {
    return;
  }

  elements.placementForm.studentName.value = state.profile.studentName ?? "Marisol";
  elements.placementForm.ageGroup.value = state.profile.ageGroup ?? "14-16";
  elements.placementForm.country.value = state.profile.country ?? "Mexico";
  elements.placementForm.learningGoal.value = state.profile.learningGoal ?? "school-success";
}

function renderStatus(message = "") {
  if (!message) {
    elements.statusBanner.classList.add("hidden");
    elements.statusBanner.textContent = "";
    return;
  }

  elements.statusBanner.classList.remove("hidden");
  elements.statusBanner.innerHTML = message;
}

function applyPreferences() {
  elements.body.dataset.theme = state.preferences.theme;
  elements.body.dataset.night = String(state.preferences.nightMode);
  elements.body.dataset.editMode = String(state.preferences.editMode);
}

function switchScreen(screenId, options = {}) {
  const { focusLearnPath = false, preserveScroll = false } = options;

  if (!isValidScreen(screenId)) {
    return;
  }

  if (focusLearnPath) {
    focusCurrentPath();
  }

  state.activeScreen = screenId;
  persistState();
  renderAll();

  if (!preserveScroll) {
    elements.phoneScreen.scrollTop = 0;
  }
}

function getDailyQuote() {
  const today = new Date();
  const yearStart = new Date(today.getFullYear(), 0, 0);
  const dayIndex = Math.floor((today - yearStart) / 86400000);
  return dailyQuotes[dayIndex % dailyQuotes.length];
}

function getCompletedStepCount() {
  if (!state.levelStepProgress) {
    return 0;
  }

  return Object.values(state.levelStepProgress).reduce((total, stepState) => {
    return total + stepState.completedStepIds.length;
  }, 0);
}

function buildDashboardMetrics() {
  const answeredCount = state.quizAnswers.filter((value) => value !== null).length;
  const completedSteps = getCompletedStepCount();
  const totalVisibleLevels = state.progress?.visibleLevelIds?.length ?? Math.max(getVisibleLevels().length, 1);
  const unlockedLevels = state.progress?.unlockedIds?.length ?? 1;
  const xp = completedSteps * 12 + (state.placement ? state.placement.correctCount * 4 : answeredCount * 2);
  const roadmapPercent = Math.round((unlockedLevels / Math.max(totalVisibleLevels, 1)) * 100);
  const questCount =
    Number(state.profileReady) + Number(Boolean(state.placement)) + Math.min(completedSteps, 1);

  return {
    answeredCount,
    completedSteps,
    totalVisibleLevels,
    unlockedLevels,
    xp,
    roadmapPercent,
    questCount
  };
}

function buildQuestItems() {
  const currentLevel = getCurrentLevel();
  const currentStep = getCurrentStep();
  const answeredCount = state.quizAnswers.filter((value) => value !== null).length;
  const totalQuestions = state.bootstrap.placementQuizQuestions.length;
  const completedSteps = getCompletedStepCount();

  return [
    {
      title: "Save your profile",
      copy: "Fill out the learner basics so the placement flow can unlock.",
      current: state.profileReady ? 1 : 0,
      total: 1
    },
    {
      title: "Finish placement quiz",
      copy: "Answer all 25 questions with no hints, then get your starting pace profile.",
      current: state.placement ? totalQuestions : answeredCount,
      total: totalQuestions
    },
    {
      title: currentStep ? `Complete ${currentStep.title.toLowerCase()}` : "Complete Level 1",
      copy: currentStep
        ? `${currentLevel.title} is open now. Finish the current mini-step to move forward.`
        : "Keep unlocking the next part of the path one step at a time.",
      current: completedSteps,
      total: Math.max(completedSteps + Number(Boolean(currentStep)), 1)
    }
  ];
}

function getPlacementProgressCopy() {
  if (!state.profileReady) {
    return "Set up your learner profile so the placement quiz can unlock.";
  }

  if (!state.placement) {
    return `You are on question ${state.quizIndex + 1} of ${state.bootstrap.placementQuizQuestions.length}.`;
  }

  return `${state.placement.stageLabel} profile ready. Level 1 is open now.`;
}

function getHomeActionConfig() {
  if (!state.profileReady) {
    return {
      title: "Start your learner setup",
      copy: "Save the basic profile first so the app can unlock placement.",
      primaryLabel: "Open placement",
      primaryScreen: "placement",
      secondaryLabel: "See your dashboard",
      secondaryScreen: "home"
    };
  }

  if (!state.placement) {
    return {
      title: "Take the placement quiz",
      copy: "The quiz sets your pacing, but it still opens only Level 1 first.",
      primaryLabel: "Go to quiz",
      primaryScreen: "placement",
      secondaryLabel: "Check progress",
      secondaryScreen: "progress"
    };
  }

  return {
    title: "Continue your current level",
    copy: "Jump back into the current mini-path and finish the next unlocked step.",
    primaryLabel: "Open learn path",
    primaryScreen: "learn",
    secondaryLabel: "View progress",
    secondaryScreen: "progress"
  };
}

function getScreenTitle() {
  switch (state.activeScreen) {
    case "home":
      return `${getDisplayName()}, ready today?`;
    case "placement":
      return "Placement setup";
    case "learn":
      return "Your unlocked path";
    case "progress":
      return "See your growth";
    case "profile":
      return "Profile and app look";
    default:
      return "Ruta English";
  }
}

function renderShell() {
  const meta = screenMeta[state.activeScreen] || screenMeta.home;
  elements.screenKicker.textContent = meta.kicker;
  elements.screenTitle.textContent = getScreenTitle();
  elements.screenNote.textContent = meta.note;

  elements.screenNodes.forEach((screenNode) => {
    const screenId = screenNode.id.replace("screen-", "");
    screenNode.classList.toggle("active", screenId === state.activeScreen);
  });

  elements.navButtons.forEach((button) => {
    const isActive = button.getAttribute("data-screen-target") === state.activeScreen;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderHero() {
  const currentLevel = getCurrentLevel();
  const completedCount = state.progress.completedIds.length;
  const unlockedCount = state.progress.unlockedIds.length;

  if (!state.placement) {
    elements.heroCard.innerHTML = `
      <div class="hero-topline">
        <p class="micro-label">Today route</p>
        <span class="pill">25-question start</span>
      </div>
      <h2>${escapeHtml(getDisplayName())}, build your route.</h2>
      <p>
        Save your profile, take the short placement quiz, and then move through one unlocked level at a time.
      </p>
      <div class="hero-metrics">
        <article class="stat-bubble">
          <span>Open now</span>
          <strong>Level 1</strong>
        </article>
        <article class="stat-bubble">
          <span>Placement status</span>
          <strong>${escapeHtml(state.profileReady ? "Ready" : "Locked")}</strong>
        </article>
      </div>
      <div class="chip-row">
        <span class="pill">English-first lessons</span>
        <span class="pill">No quiz hints</span>
        <span class="pill">Step-by-step unlocks</span>
      </div>
    `;
    return;
  }

  elements.heroCard.innerHTML = `
    <div class="hero-topline">
      <p class="micro-label">Placement result</p>
      <span class="pill">${escapeHtml(state.placement.stageLabel)}</span>
    </div>
    <h2>${escapeHtml(getDisplayName())}, your path is open.</h2>
    <p>
      You scored <strong>${escapeHtml(String(state.placement.correctCount))}/${escapeHtml(
        String(state.placement.totalQuestions)
      )}</strong> on placement. That shapes pacing inside each level, but the roadmap still unlocks in order.
    </p>
    <div class="hero-metrics">
      <article class="stat-bubble">
        <span>Current level</span>
        <strong>${escapeHtml(currentLevel.title)}</strong>
      </article>
      <article class="stat-bubble">
        <span>Unlocked</span>
        <strong>${escapeHtml(String(unlockedCount))}/5</strong>
      </article>
    </div>
    <div class="chip-row">
      <span class="pill">${escapeHtml(state.placement.notes[2])}</span>
      <span class="pill">${escapeHtml(String(completedCount))} completed</span>
    </div>
  `;
}

function renderHome() {
  const metrics = buildDashboardMetrics();
  const currentLevel = getCurrentLevel();
  const currentStep = getCurrentStep();
  const quote = getDailyQuote();
  const actionConfig = getHomeActionConfig();
  const summaryCards = [
    {
      label: "Current stage",
      value: state.placement ? state.placement.stageLabel : "Not placed",
      copy: state.placement ? "Placement is shaping your pace." : "Complete setup to unlock placement."
    },
    {
      label: "Path open",
      value: `${metrics.unlockedLevels}/${metrics.totalVisibleLevels}`,
      copy: "Only one level unlocks at a time."
    },
    {
      label: "XP earned",
      value: String(metrics.xp),
      copy: "XP grows from placement work and completed mini-steps."
    },
    {
      label: "Next move",
      value: !state.profileReady ? "Setup" : !state.placement ? "Quiz" : currentLevel.title,
      copy: !state.profileReady
        ? "Save profile to unlock the quiz."
        : !state.placement
          ? getPlacementProgressCopy()
          : `${currentStep?.title || "Level focus"} is waiting in ${currentLevel.title}.`
    }
  ];

  elements.homeSummary.innerHTML = summaryCards
    .map(
      (card) => `
        <article class="summary-card">
          <span>${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(card.value)}</strong>
          <p>${escapeHtml(card.copy)}</p>
        </article>
      `
    )
    .join("");

  if (!state.profileReady) {
    elements.todayFocusCard.innerHTML = `
      <article class="focus-panel">
        <h3>Set up your learner card</h3>
        <p>Start with your name, age group, country, and main goal. Once that is saved, placement unlocks here in the app.</p>
        <div class="action-row">
          <button id="today-focus-button" class="primary-button" type="button">Open placement</button>
        </div>
      </article>
    `;
  } else if (!state.placement) {
    elements.todayFocusCard.innerHTML = `
      <article class="focus-panel">
        <h3>Finish the placement quiz</h3>
        <p>${escapeHtml(getPlacementProgressCopy())} Your answers stay independent and hints remain off.</p>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${Math.round(
            (metrics.answeredCount / state.bootstrap.placementQuizQuestions.length) * 100
          )}%"></div>
        </div>
        <div class="action-row">
          <button id="today-focus-button" class="primary-button" type="button">Continue quiz</button>
        </div>
      </article>
    `;
  } else {
    elements.todayFocusCard.innerHTML = `
      <article class="focus-panel">
        <h3>${escapeHtml(currentStep?.subtitle || currentLevel.subtitle)}</h3>
        <p>${escapeHtml(
          currentStep?.summary || currentLevel.focus
        )}</p>
        <div class="chip-row">
          <span class="skill-chip">${escapeHtml(currentLevel.title)}</span>
          <span class="skill-chip">${escapeHtml(currentStep?.title || "Current step")}</span>
        </div>
        <div class="action-row">
          <button id="today-focus-button" class="primary-button" type="button">Open learn screen</button>
        </div>
      </article>
    `;
  }

  elements.dailyQuoteCard.innerHTML = `
    <article class="quote-card">
      <h3>${escapeHtml(quote.source)}</h3>
      <p class="quote-text">"${escapeHtml(quote.text)}"</p>
      <span class="quote-source">Daily motivation</span>
    </article>
  `;

  elements.homeActionPanel.innerHTML = `
    <article class="action-panel">
      <h3>${escapeHtml(actionConfig.title)}</h3>
      <p>${escapeHtml(actionConfig.copy)}</p>
      <button id="home-main-action" class="primary-button" type="button">${escapeHtml(
        actionConfig.primaryLabel
      )}</button>
      <div class="action-row">
        <button id="home-secondary-action" class="secondary-button" type="button">${escapeHtml(
          actionConfig.secondaryLabel
        )}</button>
        ${
          state.preferences.editMode
            ? '<button id="home-edit-action" class="secondary-button editable-callout" type="button">Edit learner</button>'
            : ""
        }
      </div>
    </article>
  `;

  document.querySelector("#today-focus-button")?.addEventListener("click", () => {
    switchScreen(state.placement ? "learn" : "placement", { focusLearnPath: true });
  });

  document.querySelector("#home-main-action")?.addEventListener("click", () => {
    switchScreen(actionConfig.primaryScreen, { focusLearnPath: actionConfig.primaryScreen === "learn" });
  });

  document.querySelector("#home-secondary-action")?.addEventListener("click", () => {
    switchScreen(actionConfig.secondaryScreen, { focusLearnPath: actionConfig.secondaryScreen === "learn" });
  });

  document.querySelector("#home-edit-action")?.addEventListener("click", () => {
    switchScreen("placement");
  });
}

function renderProgressScreen() {
  const metrics = buildDashboardMetrics();
  const currentLevel = getCurrentLevel();
  const currentStep = getCurrentStep();
  const scorePercent = state.placement
    ? Math.round((state.placement.correctCount / state.placement.totalQuestions) * 100)
    : Math.round((metrics.answeredCount / state.bootstrap.placementQuizQuestions.length) * 100);

  elements.progressHud.innerHTML = `
    <article class="progress-chip accent">
      <strong>${escapeHtml(String(metrics.xp))}</strong>
      <span>Total XP</span>
    </article>
    <article class="progress-chip navy">
      <strong>${escapeHtml(String(metrics.completedSteps))}</strong>
      <span>Mini-steps done</span>
    </article>
    <article class="progress-chip mint">
      <strong>${escapeHtml(String(metrics.unlockedLevels))}/${escapeHtml(String(metrics.totalVisibleLevels))}</strong>
      <span>Levels open</span>
    </article>
    <article class="progress-chip sun">
      <strong>${escapeHtml(String(scorePercent))}%</strong>
      <span>Placement pace</span>
    </article>
  `;

  elements.questPanel.innerHTML = buildQuestItems()
    .map((quest) => {
      const percent = Math.max(0, Math.min(100, Math.round((quest.current / quest.total) * 100)));

      return `
        <article class="quest-card">
          <div class="quest-topline">
            <h3 class="quest-title">${escapeHtml(quest.title)}</h3>
            <span class="mode-pill">${escapeHtml(String(quest.current))}/${escapeHtml(String(quest.total))}</span>
          </div>
          <p class="quest-copy">${escapeHtml(quest.copy)}</p>
          <div class="quest-progress-track">
            <div class="quest-progress-bar" style="width: ${percent}%"></div>
          </div>
        </article>
      `;
    })
    .join("");

  elements.statsPanel.innerHTML = `
    <div class="screen-grid progress-grid">
      <article class="setting-card">
        <div class="section-heading">
          <div>
            <p class="micro-label">Current route</p>
            <h2>${escapeHtml(currentLevel.title)}</h2>
          </div>
        </div>
        <div class="insight-list">
          <div class="insight-item">
            <strong>Next live step</strong>
            <p>${escapeHtml(currentStep?.subtitle || "Finish placement to open the live lesson path.")}</p>
          </div>
          <div class="insight-item">
            <strong>Mastery target</strong>
            <p>${escapeHtml(currentLevel.masteryTarget)}</p>
          </div>
        </div>
      </article>

      <article class="setting-card">
        <div class="section-heading">
          <div>
            <p class="micro-label">Placement</p>
            <h2>${escapeHtml(state.placement?.stageLabel || "Pending")}</h2>
          </div>
        </div>
        <div class="insight-list">
          <div class="insight-item">
            <strong>Independent quiz policy</strong>
            <p>Placement, quizzes, and tests all keep hints turned off.</p>
          </div>
          <div class="insight-item">
            <strong>Current summary</strong>
            <p>${escapeHtml(state.placement?.notes[1] || "Complete placement to get your support summary.")}</p>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderProfileScreen() {
  const profile = state.profile || {};
  const placementNotes = state.placement?.notes || [];

  elements.profilePanel.innerHTML = `
    <div class="screen-grid profile-grid">
      <section class="module-card profile-card">
        <div class="section-heading">
          <div>
            <p class="micro-label">Learner</p>
            <h2>${escapeHtml(profile.studentName || "Learner profile")}</h2>
          </div>
          <span class="mode-pill">${escapeHtml(state.placement?.stageLabel || "Starter setup")}</span>
        </div>

        <div class="chip-row">
          <span class="skill-chip">${escapeHtml(profile.ageGroup || "14-16")}</span>
          <span class="skill-chip">${escapeHtml(profile.country || "Mexico")}</span>
          <span class="skill-chip">${escapeHtml(profile.learningGoal || "school-success")}</span>
        </div>

        <div class="profile-list">
          <div class="profile-item">
            <strong>Current profile status</strong>
            <p>${escapeHtml(
              state.profileReady
                ? "Profile saved. You can return to Placement any time to update it."
                : "Profile not saved yet. Open Placement to unlock the quiz."
            )}</p>
          </div>
          <div class="profile-item">
            <strong>Placement note</strong>
            <p>${escapeHtml(placementNotes[2] || "Placement has not been completed yet.")}</p>
          </div>
        </div>

        <div class="action-row">
          <button id="profile-open-placement" class="primary-button" type="button">Edit learner info</button>
          <button id="profile-open-learn" class="secondary-button" type="button">Open learn path</button>
        </div>
      </section>

      <section class="module-card profile-card">
        <div class="section-heading">
          <div>
            <p class="micro-label">App look</p>
            <h2>Theme and controls</h2>
          </div>
        </div>

        <div class="theme-row">
          <button
            class="theme-button ${state.preferences.theme === "sunrise" ? "active" : ""}"
            data-theme-value="sunrise"
            type="button"
          >
            Sunrise
          </button>
          <button
            class="theme-button ${state.preferences.theme === "ocean" ? "active" : ""}"
            data-theme-value="ocean"
            type="button"
          >
            Ocean
          </button>
        </div>

        <div class="setting-row">
          <div class="setting-copy">
            <strong>Night mode</strong>
            <span>Swap the screen into a darker look without changing app logic.</span>
          </div>
          <button id="toggle-night-mode" class="setting-toggle ${state.preferences.nightMode ? "active" : ""}" type="button">
            ${state.preferences.nightMode ? "On" : "Off"}
          </button>
        </div>

        <div class="setting-row">
          <div class="setting-copy">
            <strong>Edit mode</strong>
            <span>Keep learner editing shortcuts easier to reach from the dashboard.</span>
          </div>
          <button id="toggle-edit-mode" class="setting-toggle ${state.preferences.editMode ? "active" : ""}" type="button">
            ${state.preferences.editMode ? "On" : "Off"}
          </button>
        </div>
      </section>
    </div>

    <section class="module-card profile-card">
      <div class="section-heading">
        <div>
          <p class="micro-label">App actions</p>
          <h2>Safe controls</h2>
        </div>
      </div>

      <div class="callout-card">
        This app still uses the same local storage key and the same ESL logic. These controls only change the view.
      </div>

      <div class="action-row">
        <button id="profile-open-progress" class="secondary-button" type="button">View progress</button>
        <button id="profile-reset-app" class="secondary-button" type="button">Reset demo state</button>
      </div>
    </section>
  `;

  elements.profilePanel.querySelectorAll("[data-theme-value]").forEach((button) => {
    button.addEventListener("click", () => {
      state.preferences.theme = button.getAttribute("data-theme-value");
      persistState();
      renderAll();
    });
  });

  document.querySelector("#toggle-night-mode")?.addEventListener("click", () => {
    state.preferences.nightMode = !state.preferences.nightMode;
    persistState();
    renderAll();
  });

  document.querySelector("#toggle-edit-mode")?.addEventListener("click", () => {
    state.preferences.editMode = !state.preferences.editMode;
    persistState();
    renderAll();
  });

  document.querySelector("#profile-open-placement")?.addEventListener("click", () => {
    switchScreen("placement");
  });

  document.querySelector("#profile-open-learn")?.addEventListener("click", () => {
    switchScreen("learn", { focusLearnPath: true });
  });

  document.querySelector("#profile-open-progress")?.addEventListener("click", () => {
    switchScreen("progress");
  });

  document.querySelector("#profile-reset-app")?.addEventListener("click", resetApp);
}

function renderQuiz() {
  const questions = state.bootstrap.placementQuizQuestions;

  if (!state.profileReady) {
    elements.quizCounter.textContent = "Locked";
    elements.quizPanel.innerHTML = `
      <article class="locked-card">
        <div class="mini-row">
          <h3>Placement quiz locked</h3>
          <span class="mode-pill">Step 1 first</span>
        </div>
        <p class="quiz-copy">
          Save your basic info first, then the 25-question placement quiz unlocks here.
        </p>
        <div class="lock-message">
          This flow now behaves like a real app screen: profile first, then quiz, then Level 1.
        </div>
        <button id="jump-to-profile-button" class="secondary-button" type="button">
          Go to profile form
        </button>
      </article>
    `;

    document.querySelector("#jump-to-profile-button")?.addEventListener("click", () => {
      switchScreen("placement", { preserveScroll: true });
      elements.placementForm.elements.studentName.focus();
    });
    return;
  }

  const answeredCount = state.quizAnswers.filter((value) => value !== null).length;
  const currentQuestion = questions[state.quizIndex];
  const currentAnswer = state.quizAnswers[state.quizIndex];
  const progressPercent = Math.round(((state.quizIndex + 1) / questions.length) * 100);

  elements.quizCounter.textContent = `${state.quizIndex + 1}/${questions.length}`;

  if (state.placement) {
    elements.quizPanel.innerHTML = `
      <article class="quiz-summary">
        <div class="mini-row">
          <h3>${escapeHtml(state.placement.stageLabel)} profile</h3>
          <span class="mode-pill">${escapeHtml(
            `${state.placement.correctCount}/${state.placement.totalQuestions}`
          )}</span>
        </div>
        <p class="quiz-copy">${escapeHtml(state.placement.notes[2])}</p>
        <ul class="mini-list">
          ${state.placement.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}
        </ul>
        <div class="quiz-nav">
          <button id="retake-quiz-button" class="secondary-button" type="button">Retake quiz</button>
          <button id="go-to-learn-button" class="primary-button" type="button">Open learn path</button>
        </div>
      </article>
    `;

    document.querySelector("#retake-quiz-button")?.addEventListener("click", () => {
      state.placement = null;
      state.progress = createStartingProgress();
      state.levelStepProgress = createDefaultLevelStepProgress();
      setSelectedLevel(state.progress.currentLevelId);
      state.quizAnswers = Array(questions.length).fill(null);
      state.quizIndex = 0;
      state.quizStatus = "idle";
      persistState();
      renderAll();
    });

    document.querySelector("#go-to-learn-button")?.addEventListener("click", () => {
      switchScreen("learn", { focusLearnPath: true });
    });

    return;
  }

  const options = currentQuestion.options
    .map(
      (option, index) => `
        <button
          class="answer-button ${currentAnswer === index ? "selected" : ""}"
          data-answer-index="${index}"
          type="button"
        >
          <div class="answer-topline">
            <span class="answer-key">${index + 1}</span>
            <span>${escapeHtml(option)}</span>
          </div>
        </button>
      `
    )
    .join("");

  const statusMarkup =
    state.quizStatus === "correct"
      ? `<div class="quiz-state correct">Nicely done! Tap next.</div>`
      : state.quizStatus === "wrong"
        ? `<div class="quiz-state wrong">Try again. Hints stay off in placement.</div>`
        : `<div class="quiz-rule">Independent placement only. No hints are shown.</div>`;

  const actionLabel =
    state.quizStatus === "idle"
      ? "Check"
      : state.quizStatus === "correct"
        ? state.quizIndex === questions.length - 1
          ? "See result"
          : "Next"
        : "Retry";

  elements.quizPanel.innerHTML = `
    <article class="quiz-card">
      <div class="quiz-meta">
        <div class="quiz-progress-track">
          <div class="quiz-progress-bar" style="width: ${progressPercent}%"></div>
        </div>
        <p class="caption">${escapeHtml(String(answeredCount))} answered so far</p>
      </div>

      <div class="mini-row">
        <p class="micro-label">${escapeHtml(currentQuestion.skill)}</p>
        <span class="mode-pill">Question ${escapeHtml(String(state.quizIndex + 1))}</span>
      </div>

      <h3 class="quiz-prompt">${escapeHtml(currentQuestion.prompt)}</h3>
      <div class="answer-list">${options}</div>

      <div class="quiz-bottom">
        ${statusMarkup}

        <div class="quiz-nav">
          <button id="quiz-back-button" class="secondary-button" type="button" ${
            state.quizIndex === 0 || state.quizStatus !== "idle" ? "disabled" : ""
          }>
            Back
          </button>
          <button
            id="quiz-action-button"
            class="primary-button"
            type="button"
            ${currentAnswer === null ? "disabled" : ""}
          >
            ${actionLabel}
          </button>
        </div>
      </div>
    </article>
  `;

  elements.quizPanel.querySelectorAll("[data-answer-index]").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.quizStatus !== "idle") {
        return;
      }

      const answerIndex = Number(button.getAttribute("data-answer-index"));
      state.quizAnswers[state.quizIndex] = answerIndex;
      persistState();
      renderQuiz();
    });
  });

  document.querySelector("#quiz-back-button")?.addEventListener("click", () => {
    state.quizIndex = Math.max(0, state.quizIndex - 1);
    state.quizStatus = "idle";
    persistState();
    renderQuiz();
  });

  document.querySelector("#quiz-action-button")?.addEventListener("click", async () => {
    if (currentAnswer === null) {
      return;
    }

    if (state.quizStatus === "wrong") {
      state.quizAnswers[state.quizIndex] = null;
      state.quizStatus = "idle";
      persistState();
      renderQuiz();
      return;
    }

    if (state.quizStatus === "correct") {
      if (state.quizIndex === questions.length - 1) {
        await submitPlacement();
        return;
      }

      state.quizIndex += 1;
      state.quizStatus = "idle";
      persistState();
      renderQuiz();
      return;
    }

    state.quizStatus =
      currentAnswer === currentQuestion.correctOption ? "correct" : "wrong";
    persistState();
    renderQuiz();
  });
}

function renderLevels() {
  const offsetPattern = [0, 40, 84, 40, 0];

  elements.levelsList.innerHTML = getVisibleLevels()
    .map((level, index) => {
      const status = getLevelStatus(level.id);
      const selected = state.selectedLevelId === level.id ? "selected" : "";
      const disabled = status === "locked" ? "disabled" : "";
      const badgeText =
        status === "current"
          ? "Open now"
          : status === "completed"
            ? "Completed"
            : status === "ready"
              ? "Unlocked"
              : "Locked";

      return `
        <button
          class="roadmap-node ${escapeHtml(status)} ${selected}"
          data-level-id="${escapeHtml(level.id)}"
          style="--offset:${offsetPattern[index % offsetPattern.length]}px"
          type="button"
          ${disabled}
        >
          ${status === "current" ? `<span class="start-flag">Start</span>` : ""}
          <span class="level-orb">${index + 1}</span>
          <span class="roadmap-copy">
            <span class="level-topline">
              <span class="level-code">${escapeHtml(level.title)}</span>
              <span class="status-badge ${status === "locked" ? "lock-badge" : ""}">${escapeHtml(
                badgeText
              )}</span>
            </span>
            <span class="level-title">${escapeHtml(level.subtitle)}</span>
            <span class="level-text">${escapeHtml(level.focus)}</span>
          </span>
        </button>
      `;
    })
    .join("");

  elements.levelsList.querySelectorAll("[data-level-id]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.hasAttribute("disabled")) {
        return;
      }

      setSelectedLevel(button.getAttribute("data-level-id"));
      persistState();
      renderLevels();
      renderLevelFocus();
      updateCompleteButton();
    });
  });
}

function renderStepDetail(step) {
  if (!step) {
    return "<p class='caption'>No step selected.</p>";
  }

  if (step.kind === "lesson") {
    const lesson = step.payload;

    return `
      <article class="step-detail-card">
        <div class="mini-row">
          <h3>${escapeHtml(step.subtitle)}</h3>
          <span class="skill-chip">${escapeHtml(lesson.languageUse)}</span>
        </div>
        <p class="lesson-copy">${escapeHtml(step.summary)}</p>
        <ul class="mini-list">
          ${lesson.activities.map((activity) => `<li>${escapeHtml(activity.prompt)}</li>`).join("")}
        </ul>
        <div class="hint-box">${escapeHtml(lesson.activities[0]?.microHint || "")}</div>
      </article>
    `;
  }

  const assessment = step.payload;

  return `
    <article class="step-detail-card assessment-step">
      <div class="mini-row">
        <h3>${escapeHtml(step.subtitle)}</h3>
        <span class="status-badge">Hints off</span>
      </div>
      <p class="assessment-copy">${escapeHtml(step.summary)}</p>
      <ul class="mini-list">
        ${assessment.rules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join("")}
      </ul>
      <ul class="mini-list">
        ${assessment.items.map((item) => `<li>${escapeHtml(item.prompt)}</li>`).join("")}
      </ul>
    </article>
  `;
}

function renderLevelFocus() {
  const selectedLevel =
    getLevelById(state.selectedLevelId) ||
    getCurrentLevel() ||
    getVisibleLevels()[0];

  if (!selectedLevel) {
    elements.levelFocus.innerHTML = "<p class='caption'>No level selected.</p>";
    return;
  }

  const steps = getStepsForLevel(selectedLevel);
  const selectedStep =
    getStepById(selectedLevel.id, state.selectedStepId) ||
    getStepById(selectedLevel.id, getPreferredStepId(selectedLevel.id));
  const stepState = getLevelStepState(selectedLevel.id);
  const completedStepCount = stepState?.completedStepIds.length ?? 0;

  const stepNodes = steps
    .map((step, index) => {
      const status = getStepStatus(selectedLevel.id, step.id);
      const selected = state.selectedStepId === step.id ? "selected" : "";
      const disabled = status === "locked" ? "disabled" : "";
      const badgeText =
        status === "current"
          ? "Now"
          : status === "completed"
            ? "Done"
            : status === "ready"
              ? "Open"
              : "Locked";

      return `
        <button
          class="step-node ${escapeHtml(status)} ${selected}"
          data-step-id="${escapeHtml(step.id)}"
          style="--step-offset:${stepOffsetPattern[index % stepOffsetPattern.length]}px"
          type="button"
          ${disabled}
        >
          ${status === "current" ? `<span class="step-flag">Start</span>` : ""}
          <span class="step-orb">${escapeHtml(step.orbLabel)}</span>
          <span class="step-copy">
            <span class="level-topline">
              <span class="level-code">${escapeHtml(step.title)}</span>
              <span class="status-badge ${status === "locked" ? "lock-badge" : ""}">${escapeHtml(
                badgeText
              )}</span>
            </span>
            <span class="step-title">${escapeHtml(step.subtitle)}</span>
            <span class="level-text">${escapeHtml(step.summary)}</span>
          </span>
        </button>
      `;
    })
    .join("");

  elements.levelFocus.innerHTML = `
    <section class="focus-card">
      <div class="focus-stack">
        <div class="mini-row">
          <p class="micro-label">Selected level</p>
          <span class="mode-pill">${escapeHtml(selectedLevel.title)}</span>
        </div>
        <h3 class="focus-title">${escapeHtml(selectedLevel.subtitle)}</h3>
        <p class="focus-copy">${escapeHtml(selectedLevel.focus)}</p>
        <div class="skill-row">
          ${selectedLevel.skillTargets
            .map((target) => `<span class="skill-chip">${escapeHtml(target)}</span>`)
            .join("")}
        </div>
        <p class="caption"><strong>Mastery target:</strong> ${escapeHtml(selectedLevel.masteryTarget)}</p>
      </div>
    </section>

    <section class="step-roadmap-card">
      <div class="mini-row">
        <h3>Mini path</h3>
        <span class="mode-pill">${escapeHtml(String(completedStepCount))}/${escapeHtml(String(steps.length))} done</span>
      </div>
      <div class="step-roadmap">${stepNodes}</div>
    </section>

    ${renderStepDetail(selectedStep)}
  `;

  elements.levelFocus.querySelectorAll("[data-step-id]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.hasAttribute("disabled")) {
        return;
      }

      state.selectedStepId = button.getAttribute("data-step-id");
      persistState();
      renderLevelFocus();
      updateCompleteButton();
    });
  });
}

async function applyPlacement(payload) {
  try {
    const response = await fetch("api/placement", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error("Placement request failed");
    }

    return await response.json();
  } catch {
    return calculatePlacementLocally(payload);
  }
}

async function submitPlacement() {
  if (!elements.placementForm.reportValidity()) {
    return;
  }

  if (state.quizAnswers.some((answer) => answer === null)) {
    renderStatus("Finish all 25 quiz questions before getting your placement result.");
    return;
  }

  const formData = new FormData(elements.placementForm);
  const payload = {
    studentName: formData.get("studentName"),
    ageGroup: formData.get("ageGroup"),
    country: formData.get("country"),
    learningGoal: formData.get("learningGoal"),
    answers: state.quizAnswers
  };

  const data = await applyPlacement(payload);
  state.profile = data.profile;
  state.placement = data.placement;
  state.progress = data.progress;
  state.levelStepProgress = createDefaultLevelStepProgress();
  setSelectedLevel(data.progress.currentLevelId);
  state.quizStatus = "idle";
  state.activeScreen = "learn";
  persistState();
  renderStatus("Placement complete. Level 1 is ready.");
  renderAll();
}

function saveProfile(event) {
  event?.preventDefault();

  if (!state.bootstrap) {
    renderStatus(
      "This app still needs the local server. Open <strong>http://127.0.0.1:3000</strong> and try again."
    );
    return;
  }

  if (!elements.placementForm.reportValidity()) {
    return;
  }

  const formData = new FormData(elements.placementForm);
  state.profile = {
    studentName: String(formData.get("studentName") || "Student"),
    ageGroup: String(formData.get("ageGroup") || "14-16"),
    country: String(formData.get("country") || "Mexico"),
    learningGoal: String(formData.get("learningGoal") || "school-success")
  };
  state.profileReady = true;
  state.activeScreen = "placement";

  if (!state.placement) {
    state.quizIndex = 0;
    state.quizStatus = "idle";
  }

  persistState();
  renderStatus("Profile saved. Your placement quiz is ready below.");
  renderAll();
  elements.quizPanel.closest(".module-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function completeCurrentStep() {
  if (!state.placement || !state.progress.currentLevelId) {
    return;
  }

  const currentLevel = getCurrentLevel();

  if (!currentLevel) {
    return;
  }

  const currentStepState = getLevelStepState(currentLevel.id);
  const currentStepId = currentStepState?.currentStepId;

  if (!currentStepId) {
    return;
  }

  const selectedLevelMatches = state.selectedLevelId === currentLevel.id;
  const selectedStepMatches = state.selectedStepId === currentStepId;

  if (!selectedLevelMatches || !selectedStepMatches) {
    return;
  }

  const steps = getStepsForLevel(currentLevel);
  const currentIndex = steps.findIndex((step) => step.id === currentStepId);
  const nextStep = steps[currentIndex + 1] ?? null;

  currentStepState.completedStepIds = unique([...currentStepState.completedStepIds, currentStepId]);

  if (nextStep) {
    currentStepState.unlockedStepIds = unique([...currentStepState.unlockedStepIds, nextStep.id]);
    currentStepState.currentStepId = nextStep.id;
    state.selectedStepId = nextStep.id;
    persistState();
    renderAll();
    return;
  }

  currentStepState.currentStepId = null;
  state.progress.completedIds = unique([...state.progress.completedIds, currentLevel.id]);

  const levels = getVisibleLevels();
  const currentLevelIndex = levels.findIndex((level) => level.id === currentLevel.id);
  const nextLevel = levels[currentLevelIndex + 1] ?? null;

  if (nextLevel) {
    state.progress.unlockedIds = unique([...state.progress.unlockedIds, nextLevel.id]);
    state.progress.currentLevelId = nextLevel.id;
    setSelectedLevel(nextLevel.id);
  } else {
    state.progress.currentLevelId = null;
    setSelectedLevel(currentLevel.id);
  }

  persistState();
  renderAll();
}

function updateCompleteButton() {
  const currentLevel = getCurrentLevel();
  const currentStepId = currentLevel ? getLevelStepState(currentLevel.id)?.currentStepId : null;
  const currentStep = currentLevel && currentStepId ? getStepById(currentLevel.id, currentStepId) : null;

  if (!currentStep) {
    elements.completeLevelButton.textContent = "Level complete";
    elements.completeLevelButton.disabled = true;
    return;
  }

  const labelByKind = {
    lesson: "Complete lesson",
    quiz: "Complete quiz",
    test: "Complete test"
  };

  elements.completeLevelButton.textContent = labelByKind[currentStep.kind] || "Complete step";
  elements.completeLevelButton.disabled =
    !state.placement ||
    state.selectedLevelId !== currentLevel.id ||
    state.selectedStepId !== currentStepId;
}

function resetApp() {
  localStorage.removeItem(storageKey);
  loadInitialState();
  syncForm();
  renderStatus("");
  renderAll();
}

function renderAll() {
  applyPreferences();
  syncForm();
  renderShell();
  renderHero();
  renderHome();
  renderQuiz();
  renderLevels();
  renderLevelFocus();
  renderProgressScreen();
  renderProfileScreen();
  updateCompleteButton();
}

async function init() {
  if (window.location.protocol === "file:") {
    renderStatus(
      "Open this app through the local server or the GitHub Pages link instead of opening the HTML file directly."
    );
    return;
  }

  elements.placementForm.addEventListener("submit", saveProfile);
  elements.profileSubmitButton.addEventListener("click", saveProfile);
  elements.completeLevelButton.addEventListener("click", completeCurrentStep);
  elements.resetDemoButton.addEventListener("click", resetApp);
  elements.navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      switchScreen(button.getAttribute("data-screen-target"), {
        focusLearnPath: button.getAttribute("data-screen-target") === "learn"
      });
    });
  });

  try {
    state.bootstrap = await loadBootstrapPayload();
  } catch {
    renderStatus(
      "This app needs either the local server or the generated static files. Run <strong>npm run build:pages</strong> for a static build, or launch the local server."
    );
    return;
  }

  const restored = restoreState();
  const expectedLength = state.bootstrap.placementQuizQuestions.length;
  const invalidRestoredState =
    !restored ||
    !state.progress ||
    !state.levelStepProgress ||
    !Array.isArray(state.progress.visibleLevelIds) ||
    state.quizAnswers.length !== expectedLength;

  if (invalidRestoredState) {
    loadInitialState();
  }

  if (state.placement) {
    state.profileReady = true;
  }

  if (!isValidScreen(state.activeScreen)) {
    state.activeScreen = "home";
  }

  state.preferences = getSafePreferences(state.preferences);

  if (!state.selectedLevelId) {
    setSelectedLevel(state.progress.currentLevelId);
  }

  if (!state.selectedStepId) {
    state.selectedStepId = getPreferredStepId(state.selectedLevelId);
  }

  renderStatus("");
  renderAll();
}

init();
