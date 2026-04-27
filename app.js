const storageKey = "ruta-english-level-app-state";
const appScreens = ["home", "placement", "learn", "progress", "profile"];
const defaultLearningGoal = "Improve English for work and daily conversations";
const defaultProfile = {
  studentName: "",
  age: "",
  selfReportedLevel: "not-sure",
  learningGoal: defaultLearningGoal
};

const dailyQuotes = [
  {
    text: "Serious progress comes from short, consistent sessions that return to the same ideas more than once.",
    source: "Study principle"
  },
  {
    text: "Useful English grows when you practice it in real situations, not only in isolated word lists.",
    source: "Ruta note"
  },
  {
    text: "Clear, correct answers matter more than fast answers when you are building a new language.",
    source: "Learning reminder"
  },
  {
    text: "Professional English improves when you explain your thinking, not only when you memorize phrases.",
    source: "Language coach"
  }
];

const screenMeta = {
  home: {
    kicker: "Dashboard",
    note: "See your assigned level, next session, and current progress at a glance."
  },
  placement: {
    kicker: "Placement",
    note: "Set up your learner profile, then complete the 15-question placement test."
  },
  learn: {
    kicker: "Learn",
    note: "Study one focused session at a time with lessons, practice, quizzes, and level tests."
  },
  progress: {
    kicker: "Progress",
    note: "Track XP, session completion, level advancement, quiz history, and streaks."
  },
  profile: {
    kicker: "Profile",
    note: "Update your learner profile, settings, and placement options."
  }
};

const state = {
  bootstrap: null,
  profile: { ...defaultProfile },
  profileReady: false,
  placement: null,
  progress: null,
  retakeCount: 0,
  placementAnswers: [],
  placementIndex: 0,
  placementStatus: "idle",
  placementChecked: false,
  activeScreen: "placement",
  selectedLevelId: null,
  selectedModuleId: null,
  assessmentSession: null,
  showPlacementResult: false,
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
  learnRail: document.querySelector("#learn-rail"),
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

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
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

function normalizeLearningGoal(goal) {
  const map = {
    "school-success": "Prepare for interviews, school, or formal communication",
    "daily-conversation": "Speak more confidently in daily life",
    "reading-writing": "Read and write more accurately",
    confidence: "Speak more confidently in daily life"
  };

  return map[goal] || String(goal || defaultLearningGoal);
}

function normalizeStoredProfile(profile = {}) {
  const parsedAge = Number(profile.age);

  return {
    studentName: String(profile.studentName || "").trim(),
    age: Number.isFinite(parsedAge) ? String(clamp(parsedAge, 14, 100)) : "",
    selfReportedLevel: profile.selfReportedLevel || "not-sure",
    learningGoal: normalizeLearningGoal(profile.learningGoal)
  };
}

function createBlankPlacementAnswers() {
  return Array(state.bootstrap?.placementQuizQuestions.length || 15).fill(null);
}

function createFreshLocalState() {
  state.profile = { ...defaultProfile };
  state.profileReady = false;
  state.placement = null;
  state.progress = null;
  state.retakeCount = 0;
  state.placementAnswers = createBlankPlacementAnswers();
  state.placementIndex = 0;
  state.placementStatus = "idle";
  state.placementChecked = false;
  state.activeScreen = "placement";
  state.selectedLevelId = null;
  state.selectedModuleId = null;
  state.assessmentSession = null;
  state.showPlacementResult = false;
  state.preferences = getSafePreferences({});
}

function getLevels() {
  return [...(state.bootstrap?.curriculum.levels || [])].sort((left, right) => left.order - right.order);
}

function getLevelById(levelId) {
  return getLevels().find((level) => level.id === levelId) || null;
}

function getAssignedLevel() {
  return getLevelById(state.placement?.assignedLevelId) || null;
}

function getCurrentLevel() {
  return getLevelById(state.progress?.currentLevelId) || getAssignedLevel() || getLevels()[0] || null;
}

function getSelectedLevel() {
  return getLevelById(state.selectedLevelId) || getCurrentLevel() || getLevels()[0] || null;
}

function getLevelState(levelId) {
  return state.progress?.levelStates?.[levelId] || null;
}

function getModules(levelId) {
  return getLevelById(levelId)?.modules || [];
}

function getModuleById(levelId, moduleId) {
  return getModules(levelId).find((module) => module.id === moduleId) || null;
}

function getLevelProgress(levelId) {
  const level = getLevelById(levelId);
  const levelState = getLevelState(levelId);
  const totalModules = level?.modules.length || 0;
  const completedModules = levelState?.completedModuleIds.length || 0;
  const levelTest = levelState?.levelTest || { score: null, passed: false, attempts: 0 };

  return {
    totalModules,
    completedModules,
    modulePercent: totalModules ? Math.round((completedModules / totalModules) * 100) : 0,
    levelTest
  };
}

function isLevelUnlocked(levelId) {
  return Boolean(state.progress?.unlockedLevelIds?.includes(levelId));
}

function getLevelStatus(levelId) {
  if (!state.progress) {
    return levelId === getAssignedLevel()?.id ? "current" : "locked";
  }

  if (state.progress.creditedLevelIds.includes(levelId)) {
    return "credited";
  }

  if (state.progress.currentLevelId === levelId) {
    return "current";
  }

  if (state.progress.completedLevelIds.includes(levelId)) {
    return "completed";
  }

  if (state.progress.unlockedLevelIds.includes(levelId)) {
    return "open";
  }

  return "locked";
}

function getCurrentModule(levelId = getCurrentLevel()?.id) {
  if (!levelId) {
    return null;
  }

  const levelState = getLevelState(levelId);
  const currentModuleId = levelState?.currentModuleId;

  return currentModuleId ? getModuleById(levelId, currentModuleId) : null;
}

function getSelectedModule() {
  const selectedLevel = getSelectedLevel();

  if (!selectedLevel) {
    return null;
  }

  return getModuleById(selectedLevel.id, state.selectedModuleId) || getCurrentModule(selectedLevel.id) || selectedLevel.modules[0] || null;
}

function getModuleStatus(levelId, moduleId) {
  const levelStatus = getLevelStatus(levelId);
  const levelState = getLevelState(levelId);

  if (!levelState || levelStatus === "locked") {
    return "locked";
  }

  if (levelState.completedModuleIds.includes(moduleId)) {
    return "completed";
  }

  if (levelState.currentModuleId === moduleId) {
    return "current";
  }

  if (levelState.unlockedModuleIds.includes(moduleId)) {
    return "open";
  }

  if (levelStatus === "credited") {
    return "completed";
  }

  return "locked";
}

function isLevelTestUnlocked(levelId) {
  const level = getLevelById(levelId);
  const levelState = getLevelState(levelId);

  if (!level || !levelState) {
    return false;
  }

  return level.modules.every((module) => levelState.completedModuleIds.includes(module.id));
}

function getLevelTestStatus(levelId) {
  const levelState = getLevelState(levelId);

  if (!levelState || getLevelStatus(levelId) === "locked") {
    return "locked";
  }

  if (levelState.levelTest?.passed) {
    return "passed";
  }

  if (isLevelTestUnlocked(levelId)) {
    return "open";
  }

  return "locked";
}

function getDisplayName() {
  return state.profileReady && state.profile.studentName ? state.profile.studentName : "Learner";
}

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function recordActivity() {
  if (!state.progress) {
    return;
  }

  state.progress.activityDates = unique([...(state.progress.activityDates || []), getTodayKey()]).sort();
}

function computeStreak(activityDates = []) {
  if (activityDates.length === 0) {
    return 0;
  }

  const dateMap = new Set(activityDates);
  const today = new Date();
  let streak = 0;

  for (let offset = 0; offset < 365; offset += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    const key = date.toISOString().slice(0, 10);

    if (dateMap.has(key)) {
      streak += 1;
      continue;
    }

    if (offset === 0) {
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      if (!dateMap.has(yesterday.toISOString().slice(0, 10))) {
        return 0;
      }
      continue;
    }

    break;
  }

  return streak;
}

function getAllStoredResults(bucketName) {
  if (!state.progress?.levelStates) {
    return [];
  }

  return Object.values(state.progress.levelStates).flatMap((levelState) =>
    Object.values(levelState?.[bucketName] || {})
  );
}

function buildDashboardMetrics() {
  const quizResults = getAllStoredResults("quizScores");
  const sessionTestResults = getAllStoredResults("sessionTestScores");
  const passedLevelTests = Object.values(state.progress?.levelStates || {})
    .map((levelState) => levelState.levelTest)
    .filter((levelTest) => levelTest?.passed);
  const completedModules = Object.values(state.progress?.levelStates || {}).reduce((count, levelState) => {
    return count + (levelState.completedModuleIds?.length || 0);
  }, 0);
  const averageQuiz = quizResults.length
    ? Math.round(
        quizResults.reduce((total, result) => total + result.percentage, 0) / quizResults.length
      )
    : 0;
  const streak = computeStreak(state.progress?.activityDates || []);
  const xp =
    (state.placement?.score || 0) * 10 +
    completedModules * 60 +
    quizResults.reduce((total, result) => total + result.score * 4, 0) +
    sessionTestResults.reduce((total, result) => total + result.score * 6, 0) +
    passedLevelTests.length * 120;

  return {
    completedModules,
    averageQuiz,
    streak,
    xp,
    passedLevelTests: passedLevelTests.length,
    unlockedLevels: state.progress?.unlockedLevelIds?.length || 0,
    visibleLevels: state.progress?.visibleLevelIds?.length || 0
  };
}

function getDailyQuote() {
  const index = new Date().getDate() % dailyQuotes.length;
  return dailyQuotes[index];
}

function createAssessmentSession(levelId, moduleId, kind) {
  const level = getLevelById(levelId);
  const module = moduleId ? getModuleById(levelId, moduleId) : null;
  const assessment =
    kind === "miniQuiz"
      ? module?.miniQuiz
      : kind === "sessionTest"
        ? module?.sessionTest
        : level?.levelTest;

  if (!assessment) {
    return null;
  }

  return {
    id: `${levelId}:${moduleId || "level"}:${kind}`,
    levelId,
    moduleId,
    kind,
    title: assessment.title,
    passScore: assessment.passScore,
    questions: assessment.questions,
    answers: Array(assessment.questions.length).fill(null),
    currentIndex: 0,
    checked: false,
    result: null
  };
}

function normalizeStoredProgress(progress) {
  if (!progress || typeof progress !== "object" || !progress.levelStates) {
    return null;
  }

  const normalized = {
    assignedLevelId: progress.assignedLevelId || null,
    currentLevelId: progress.currentLevelId || null,
    unlockedLevelIds: Array.isArray(progress.unlockedLevelIds) ? progress.unlockedLevelIds : [],
    completedLevelIds: Array.isArray(progress.completedLevelIds) ? progress.completedLevelIds : [],
    creditedLevelIds: Array.isArray(progress.creditedLevelIds) ? progress.creditedLevelIds : [],
    visibleLevelIds: Array.isArray(progress.visibleLevelIds) ? progress.visibleLevelIds : getLevels().map((level) => level.id),
    levelStates: {},
    totalQuizAttempts: Number(progress.totalQuizAttempts || 0),
    totalSessionTests: Number(progress.totalSessionTests || 0),
    totalLevelTests: Number(progress.totalLevelTests || 0),
    activityDates: Array.isArray(progress.activityDates) ? progress.activityDates : []
  };

  getLevels().forEach((level) => {
    const storedLevelState = progress.levelStates[level.id] || {};
    normalized.levelStates[level.id] = {
      currentModuleId: storedLevelState.currentModuleId || level.modules[0]?.id || null,
      unlockedModuleIds: Array.isArray(storedLevelState.unlockedModuleIds)
        ? storedLevelState.unlockedModuleIds
        : level.modules[0]
          ? [level.modules[0].id]
          : [],
      completedModuleIds: Array.isArray(storedLevelState.completedModuleIds)
        ? storedLevelState.completedModuleIds
        : [],
      quizScores: storedLevelState.quizScores || {},
      sessionTestScores: storedLevelState.sessionTestScores || {},
      levelTest: storedLevelState.levelTest || {
        attempts: 0,
        score: null,
        passed: false
      }
    };
  });

  return normalized;
}

async function fetchJsonFromCandidates(candidates) {
  let lastError = null;

  for (const candidate of candidates) {
    try {
      const response = await fetch(candidate, {
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`Request failed for ${candidate}: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Unable to load JSON payload.");
}

async function loadBootstrapPayload() {
  return fetchJsonFromCandidates([...getRelativeCandidates("bootstrap.json"), ...getRelativeCandidates("api/bootstrap")]);
}

function persistState() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      profile: state.profile,
      profileReady: state.profileReady,
      placement: state.placement,
      progress: state.progress,
      retakeCount: state.retakeCount,
      placementAnswers: state.placementAnswers,
      placementIndex: state.placementIndex,
      placementStatus: state.placementStatus,
      placementChecked: state.placementChecked,
      activeScreen: state.activeScreen,
      selectedLevelId: state.selectedLevelId,
      selectedModuleId: state.selectedModuleId,
      preferences: state.preferences
    })
  );
}

function restoreState() {
  createFreshLocalState();

  const raw = localStorage.getItem(storageKey);

  if (!raw) {
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    state.preferences = getSafePreferences(parsed.preferences);
    state.profile = normalizeStoredProfile(parsed.profile);
    state.profileReady = Boolean(parsed.profileReady && state.profile.studentName && Number(state.profile.age) >= 14);
    state.placement = parsed.placement && parsed.placement.assignedLevelId ? parsed.placement : null;
    state.progress = normalizeStoredProgress(parsed.progress);
    state.retakeCount = Number(parsed.retakeCount || 0);
    state.placementAnswers = Array.isArray(parsed.placementAnswers)
      ? parsed.placementAnswers.slice(0, state.bootstrap.placementQuizQuestions.length)
      : createBlankPlacementAnswers();
    state.placementAnswers = [
      ...state.placementAnswers,
      ...Array(Math.max(0, state.bootstrap.placementQuizQuestions.length - state.placementAnswers.length)).fill(null)
    ];
    state.placementIndex = clamp(Number(parsed.placementIndex || 0), 0, state.bootstrap.placementQuizQuestions.length - 1);
    state.placementStatus = parsed.placementStatus === "correct" || parsed.placementStatus === "wrong" ? parsed.placementStatus : "idle";
    state.placementChecked = Boolean(parsed.placementChecked);
    state.selectedLevelId = parsed.selectedLevelId || state.progress?.currentLevelId || state.placement?.assignedLevelId || null;
    state.selectedModuleId = parsed.selectedModuleId || getCurrentModule(state.selectedLevelId)?.id || null;

    if (!state.profileReady) {
      state.activeScreen = "placement";
      return;
    }

    if (!state.placement || !state.progress) {
      state.activeScreen = "placement";
      return;
    }

    state.activeScreen = isValidScreen(parsed.activeScreen) ? parsed.activeScreen : "home";
  } catch {
    createFreshLocalState();
  }
}

function applyPreferences() {
  elements.body.dataset.theme = state.preferences.theme;
  elements.body.dataset.night = String(state.preferences.nightMode);
  elements.body.dataset.editMode = String(state.preferences.editMode);
}

function renderStatus(message = "", tone = "info") {
  if (!message) {
    elements.statusBanner.className = "status-banner hidden";
    elements.statusBanner.textContent = "";
    return;
  }

  elements.statusBanner.className = `status-banner ${tone}`;
  elements.statusBanner.textContent = message;
}

function syncForm() {
  if (!elements.placementForm) {
    return;
  }

  const nameInput = elements.placementForm.querySelector('[name="studentName"]');
  const ageInput = elements.placementForm.querySelector('[name="age"]');
  const levelInput = elements.placementForm.querySelector('[name="selfReportedLevel"]');
  const goalInput = elements.placementForm.querySelector('[name="learningGoal"]');

  if (nameInput) {
    nameInput.value = state.profile.studentName || "";
  }

  if (ageInput) {
    ageInput.value = state.profile.age || "";
  }

  if (levelInput) {
    levelInput.value = state.profile.selfReportedLevel || "not-sure";
  }

  if (goalInput) {
    goalInput.value = state.profile.learningGoal || defaultLearningGoal;
  }
}

function guardScreen(screenId) {
  if (!state.profileReady && screenId !== "placement" && screenId !== "profile") {
    renderStatus("Complete your learner profile first.", "warning");
    return "placement";
  }

  if (state.profileReady && !state.placement && screenId !== "placement" && screenId !== "profile") {
    renderStatus("Finish the placement test to unlock the full app.", "warning");
    return "placement";
  }

  return screenId;
}

function getScreenTitle() {
  switch (state.activeScreen) {
    case "home":
      return state.placement ? `${getDisplayName()}, keep building.` : "Welcome to Ruta English";
    case "placement":
      return state.placement ? "Placement and profile" : "Complete your setup";
    case "learn":
      return state.placement ? `${getAssignedLevel()?.title || "Your"} study plan` : "Study path";
    case "progress":
      return "Track your progress";
    case "profile":
      return "Profile and settings";
    default:
      return "Ruta English";
  }
}

function switchScreen(screenId) {
  const safeScreen = guardScreen(screenId);

  if (!isValidScreen(safeScreen)) {
    return;
  }

  state.activeScreen = safeScreen;
  state.showPlacementResult = safeScreen === "placement" ? state.showPlacementResult : false;
  persistState();
  renderAll();
  elements.phoneScreen.scrollTop = 0;
}

function getPlacementBandLocally(score) {
  return (
    state.bootstrap.placementBands.find((band) => score >= band.minScore && score <= band.maxScore) ||
    state.bootstrap.placementBands[0]
  );
}

function calculatePlacementLocally(profile, answers) {
  const score = state.bootstrap.placementQuizQuestions.reduce((count, question, index) => {
    return count + (answers[index] === question.correctOption ? 1 : 0);
  }, 0);
  const band = getPlacementBandLocally(score);
  const level = getLevelById(band.id) || getLevels()[0];

  return {
    profile,
    placementBandId: band.id,
    assignedLevelId: level.id,
    assignedLevelLabel: band.label,
    stageLabel: band.label,
    score,
    correctCount: score,
    totalQuestions: state.bootstrap.placementQuizQuestions.length,
    percentage: Math.round((score / state.bootstrap.placementQuizQuestions.length) * 100),
    autoCreditedLevelIds:
      level.id === "advanced" ? ["beginner", "intermediate"] : level.id === "intermediate" ? ["beginner"] : [],
    recommendation:
      level.id === "beginner"
        ? "Start with clear daily English and frequent repetition."
        : level.id === "intermediate"
          ? "Strengthen control with more accurate grammar, questions, and practical conversations."
          : "Refine complex language, reading, and professional communication.",
    notes: [
      `Assigned level: ${band.label}.`,
      band.summary,
      `Self-reported level: ${
        profile.selfReportedLevel === "not-sure" ? "Not sure" : profile.selfReportedLevel
      }.`,
      "Quizzes and tests keep hints turned off so progress stays independent."
    ]
  };
}

function buildProfileFromForm(form) {
  const formData = new FormData(form);
  const studentName = String(formData.get("studentName") || "").trim();
  const age = Number(formData.get("age"));
  const selfReportedLevel = String(formData.get("selfReportedLevel") || "not-sure");
  const learningGoal = String(formData.get("learningGoal") || defaultLearningGoal).trim();

  return {
    studentName,
    age: Number.isFinite(age) ? clamp(age, 14, 100) : null,
    selfReportedLevel,
    learningGoal
  };
}

function validateProfile(profile) {
  if (!profile.studentName) {
    return "Enter your name to continue.";
  }

  if (!Number.isFinite(profile.age) || profile.age < 14 || profile.age > 100) {
    return "Age must be between 14 and 100.";
  }

  if (!profile.learningGoal) {
    return "Choose a main learning goal.";
  }

  return "";
}

function resetPlacementFlow() {
  state.placement = null;
  state.progress = null;
  state.placementAnswers = createBlankPlacementAnswers();
  state.placementIndex = 0;
  state.placementStatus = "idle";
  state.placementChecked = false;
  state.selectedLevelId = null;
  state.selectedModuleId = null;
  state.assessmentSession = null;
  state.showPlacementResult = false;
}

function saveProfile(event) {
  event?.preventDefault?.();

  const profile = buildProfileFromForm(elements.placementForm);
  const error = validateProfile(profile);

  if (error) {
    renderStatus(error, "warning");
    return;
  }

  state.profile = {
    studentName: profile.studentName,
    age: String(profile.age),
    selfReportedLevel: profile.selfReportedLevel,
    learningGoal: profile.learningGoal
  };
  state.profileReady = true;

  if (!state.placement) {
    state.activeScreen = "placement";
  }

  persistState();
  renderStatus(
    state.placement
      ? "Profile updated. Your placement result and progress are still saved."
      : "Profile saved. Continue to the placement test below.",
    "success"
  );
  renderAll();
}

function choosePlacementAnswer(optionIndex) {
  if (state.placementChecked || state.showPlacementResult) {
    return;
  }

  state.placementAnswers[state.placementIndex] = optionIndex;
  persistState();
  renderPlacementScreen();
}

function finalizePlacement() {
  const profile = {
    ...state.profile,
    age: Number(state.profile.age)
  };
  const placement = calculatePlacementLocally(profile, state.placementAnswers);
  state.placement = placement;
  state.progress = createFreshProgressFromPlacement(placement);
  state.selectedLevelId = placement.assignedLevelId;
  state.selectedModuleId = getCurrentModule(placement.assignedLevelId)?.id || getLevelById(placement.assignedLevelId)?.modules[0]?.id || null;
  state.placementStatus = "idle";
  state.placementChecked = false;
  state.showPlacementResult = true;
  state.activeScreen = "placement";
  persistState();
  renderAll();
}

function createFreshProgressFromPlacement(placement) {
  const currentLevel = getLevelById(placement.assignedLevelId) || getLevels()[0];
  const creditedLevelIds = placement.autoCreditedLevelIds || [];
  const unlockedLevelIds = getLevels()
    .filter((level) => level.order <= currentLevel.order)
    .map((level) => level.id);
  const levelStates = {};

  getLevels().forEach((level) => {
    const isCredited = creditedLevelIds.includes(level.id);
    levelStates[level.id] = {
      currentModuleId: isCredited ? null : level.modules[0]?.id || null,
      unlockedModuleIds: isCredited ? level.modules.map((module) => module.id) : level.modules[0] ? [level.modules[0].id] : [],
      completedModuleIds: isCredited ? level.modules.map((module) => module.id) : [],
      quizScores: {},
      sessionTestScores: {},
      levelTest: isCredited
        ? {
            attempts: 0,
            score: 100,
            passed: true
          }
        : {
            attempts: 0,
            score: null,
            passed: false
          }
    };
  });

  return {
    assignedLevelId: currentLevel.id,
    currentLevelId: currentLevel.id,
    unlockedLevelIds,
    completedLevelIds: [...creditedLevelIds],
    creditedLevelIds,
    visibleLevelIds: getLevels().map((level) => level.id),
    levelStates,
    totalQuizAttempts: 0,
    totalSessionTests: 0,
    totalLevelTests: 0,
    activityDates: []
  };
}

function handlePlacementAction() {
  if (state.showPlacementResult) {
    state.showPlacementResult = false;
    state.activeScreen = "home";
    persistState();
    renderAll();
    return;
  }

  const currentAnswer = state.placementAnswers[state.placementIndex];

  if (currentAnswer === null || currentAnswer === undefined) {
    renderStatus("Choose one answer before continuing.", "warning");
    return;
  }

  if (!state.placementChecked) {
    const currentQuestion = state.bootstrap.placementQuizQuestions[state.placementIndex];
    state.placementStatus = currentAnswer === currentQuestion.correctOption ? "correct" : "wrong";
    state.placementChecked = true;
    persistState();
    renderPlacementScreen();
    return;
  }

  if (state.placementIndex === state.bootstrap.placementQuizQuestions.length - 1) {
    finalizePlacement();
    return;
  }

  state.placementIndex += 1;
  state.placementStatus = "idle";
  state.placementChecked = false;
  persistState();
  renderPlacementScreen();
}

function startAssessment(levelId, moduleId, kind) {
  const session = createAssessmentSession(levelId, moduleId, kind);

  if (!session) {
    return;
  }

  state.assessmentSession = session;
  renderAll();
}

function chooseAssessmentAnswer(optionIndex) {
  if (!state.assessmentSession || state.assessmentSession.checked || state.assessmentSession.result) {
    return;
  }

  state.assessmentSession.answers[state.assessmentSession.currentIndex] = optionIndex;
  renderAssessmentPanel();
}

function moveToNextModule(levelId, moduleId) {
  const level = getLevelById(levelId);
  const levelState = getLevelState(levelId);

  if (!level || !levelState) {
    return;
  }

  const moduleIndex = level.modules.findIndex((module) => module.id === moduleId);
  const nextModule = level.modules[moduleIndex + 1] || null;

  if (nextModule) {
    levelState.unlockedModuleIds = unique([...levelState.unlockedModuleIds, nextModule.id]);
    levelState.currentModuleId = nextModule.id;
    state.selectedModuleId = nextModule.id;
  } else {
    levelState.currentModuleId = null;
    state.selectedModuleId = moduleId;
  }
}

function handlePassedLevelTest(levelId) {
  const currentLevel = getLevelById(levelId);

  if (!currentLevel || !state.progress) {
    return;
  }

  state.progress.completedLevelIds = unique([...state.progress.completedLevelIds, levelId]);

  if (currentLevel.nextLevelId) {
    state.progress.unlockedLevelIds = unique([
      ...state.progress.unlockedLevelIds,
      currentLevel.nextLevelId
    ]);
    state.progress.currentLevelId = currentLevel.nextLevelId;
    const nextLevelState = getLevelState(currentLevel.nextLevelId);

    if (nextLevelState && !nextLevelState.currentModuleId) {
      nextLevelState.currentModuleId = getLevelById(currentLevel.nextLevelId)?.modules[0]?.id || null;
    }

    if (nextLevelState && nextLevelState.unlockedModuleIds.length === 0) {
      const firstModuleId = getLevelById(currentLevel.nextLevelId)?.modules[0]?.id || null;
      if (firstModuleId) {
        nextLevelState.unlockedModuleIds = [firstModuleId];
      }
    }

    state.selectedLevelId = currentLevel.nextLevelId;
    state.selectedModuleId = getCurrentModule(currentLevel.nextLevelId)?.id || getLevelById(currentLevel.nextLevelId)?.modules[0]?.id || null;
    renderStatus(`${getLevelById(currentLevel.nextLevelId)?.title || "Next level"} unlocked.`, "success");
  } else {
    state.progress.currentLevelId = levelId;
    state.selectedLevelId = levelId;
    renderStatus("You completed the highest available level in this version of the app.", "success");
  }
}

function storeAssessmentResult() {
  const session = state.assessmentSession;

  if (!session || !state.progress) {
    return;
  }

  const score = session.questions.reduce((count, question, index) => {
    return count + (session.answers[index] === question.correctIndex ? 1 : 0);
  }, 0);
  const percentage = Math.round((score / session.questions.length) * 100);
  const passed = percentage >= session.passScore;
  const result = {
    score,
    total: session.questions.length,
    percentage,
    passed,
    answers: [...session.answers],
    recordedAt: new Date().toISOString()
  };

  session.result = result;
  recordActivity();

  if (session.kind === "miniQuiz") {
    const levelState = getLevelState(session.levelId);
    levelState.quizScores[session.moduleId] = result;
    state.progress.totalQuizAttempts += 1;
  }

  if (session.kind === "sessionTest") {
    const levelState = getLevelState(session.levelId);
    levelState.sessionTestScores[session.moduleId] = result;
    state.progress.totalSessionTests += 1;

    if (passed) {
      levelState.completedModuleIds = unique([...levelState.completedModuleIds, session.moduleId]);
      moveToNextModule(session.levelId, session.moduleId);
    }
  }

  if (session.kind === "levelTest") {
    const levelState = getLevelState(session.levelId);
    levelState.levelTest = {
      attempts: Number(levelState.levelTest?.attempts || 0) + 1,
      score: percentage,
      passed
    };
    state.progress.totalLevelTests += 1;

    if (passed) {
      handlePassedLevelTest(session.levelId);
    }
  }

  persistState();
}

function handleAssessmentAction() {
  const session = state.assessmentSession;

  if (!session) {
    return;
  }

  if (session.result) {
    state.assessmentSession = null;
    persistState();
    renderAll();
    return;
  }

  const currentAnswer = session.answers[session.currentIndex];

  if (currentAnswer === null || currentAnswer === undefined) {
    renderStatus("Choose one answer before continuing.", "warning");
    return;
  }

  if (!session.checked) {
    session.checked = true;
    renderAssessmentPanel();
    return;
  }

  if (session.currentIndex === session.questions.length - 1) {
    storeAssessmentResult();
    renderAll();
    return;
  }

  session.currentIndex += 1;
  session.checked = false;
  renderAssessmentPanel();
}

function getCurrentAssessmentQuestion() {
  return state.assessmentSession?.questions[state.assessmentSession.currentIndex] || null;
}

function retakePlacement() {
  resetPlacementFlow();
  state.retakeCount += 1;
  state.activeScreen = "placement";
  persistState();
  renderStatus("Placement has been reset. Your profile is still saved.", "success");
  renderAll();
}

function saveProfileFromSettings(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const profile = {
    studentName: String(formData.get("studentName") || "").trim(),
    age: Number(formData.get("age")),
    selfReportedLevel: String(formData.get("selfReportedLevel") || "not-sure"),
    learningGoal: String(formData.get("learningGoal") || defaultLearningGoal).trim()
  };
  const error = validateProfile(profile);

  if (error) {
    renderStatus(error, "warning");
    return;
  }

  state.profile = {
    studentName: profile.studentName,
    age: String(profile.age),
    selfReportedLevel: profile.selfReportedLevel,
    learningGoal: profile.learningGoal
  };
  state.profileReady = true;
  persistState();
  renderStatus("Profile updated.", "success");
  renderAll();
}

function jumpToCurrentStudyItem() {
  if (!state.placement || !state.progress) {
    switchScreen("placement");
    return;
  }

  const currentLevel = getCurrentLevel();
  const currentModule = getCurrentModule(currentLevel?.id);

  if (!currentLevel) {
    return;
  }

  state.selectedLevelId = currentLevel.id;
  state.selectedModuleId = currentModule?.id || currentLevel.modules[0]?.id || null;
  switchScreen("learn");
}

function resetApp() {
  localStorage.removeItem(storageKey);
  createFreshLocalState();
  persistState();
  renderStatus("App data reset. Start again with your learner profile.", "success");
  renderAll();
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
    button.classList.toggle("active", button.getAttribute("data-screen-target") === state.activeScreen);
  });
}

function renderHero() {
  const assignedLevel = getAssignedLevel();
  const currentLevel = getCurrentLevel();
  const metrics = buildDashboardMetrics();

  if (!state.profileReady) {
    elements.heroCard.innerHTML = `
      <div class="hero-topline">
        <div>
          <p class="micro-label">First launch</p>
          <span class="pill">Profile required</span>
        </div>
      </div>
      <h2>Start with your learner profile.</h2>
      <p>Enter your name, age, self-reported level if you know it, and your main learning goal. Then the placement test opens automatically.</p>
      <div class="hero-metrics">
        <article class="stat-bubble">
          <span>Age range</span>
          <strong>14-100</strong>
        </article>
        <article class="stat-bubble">
          <span>Placement</span>
          <strong>15 questions</strong>
        </article>
      </div>
      <div class="chip-row">
        <span class="pill">Serious ESL path</span>
        <span class="pill">No childish shortcuts</span>
      </div>
    `;
    return;
  }

  if (!state.placement) {
    elements.heroCard.innerHTML = `
      <div class="hero-topline">
        <div>
          <p class="micro-label">Placement next</p>
          <span class="pill">15-question test</span>
        </div>
      </div>
      <h2>${escapeHtml(getDisplayName())}, complete your placement.</h2>
      <p>The placement test checks vocabulary, grammar, reading, sentence correction, and sentence building. Your result decides whether you start in Beginner, Intermediate, or Advanced.</p>
      <div class="hero-metrics">
        <article class="stat-bubble">
          <span>Saved goal</span>
          <strong>${escapeHtml(state.profile.learningGoal)}</strong>
        </article>
        <article class="stat-bubble">
          <span>Self-reported level</span>
          <strong>${escapeHtml(
            state.profile.selfReportedLevel === "not-sure" ? "Not sure" : state.profile.selfReportedLevel
          )}</strong>
        </article>
      </div>
      <div class="chip-row">
        <span class="pill">Independent scoring</span>
        <span class="pill">Quiz hints off</span>
        <span class="pill">Real-life English</span>
      </div>
    `;
    return;
  }

  elements.heroCard.innerHTML = `
    <div class="hero-topline">
      <div>
        <p class="micro-label">Assigned level</p>
        <span class="pill">${escapeHtml(assignedLevel?.title || state.placement.assignedLevelLabel)}</span>
      </div>
    </div>
    <h2>${escapeHtml(getDisplayName())}, stay consistent.</h2>
    <p>${escapeHtml(
      state.placement.recommendation
    )}</p>
    <div class="hero-metrics">
      <article class="stat-bubble">
        <span>Placement score</span>
        <strong>${escapeHtml(String(state.placement.score))}/${escapeHtml(String(state.placement.totalQuestions))}</strong>
      </article>
      <article class="stat-bubble">
        <span>Current focus</span>
        <strong>${escapeHtml(currentLevel?.subtitle || "Study path")}</strong>
      </article>
    </div>
    <div class="chip-row">
      <span class="pill">${escapeHtml(currentLevel?.practicalContexts?.[0] || "Work")}</span>
      <span class="pill">${escapeHtml(currentLevel?.practicalContexts?.[1] || "School")}</span>
      <span class="pill">${escapeHtml(`${metrics.streak}-day streak`)}</span>
    </div>
  `;
}

function renderHome() {
  const metrics = buildDashboardMetrics();
  const currentLevel = getCurrentLevel();
  const currentModule = getCurrentModule();
  const quote = getDailyQuote();

  const summaryCards = state.placement
    ? [
        {
          label: "Assigned level",
          value: state.placement.assignedLevelLabel,
          copy: currentLevel?.description || "Your placement result sets the starting dashboard."
        },
        {
          label: "Current session",
          value: currentModule?.title || "Level test",
          copy: currentModule?.focus || "Finish the current level test to move forward."
        },
        {
          label: "Average quiz score",
          value: `${metrics.averageQuiz}%`,
          copy: "Quiz scores are saved after each mini quiz."
        },
        {
          label: "XP earned",
          value: String(metrics.xp),
          copy: "XP grows through placement, quizzes, session tests, and level tests."
        }
      ]
    : [
        {
          label: "Profile status",
          value: state.profileReady ? "Saved" : "Pending",
          copy: "Your profile must be saved before placement begins."
        },
        {
          label: "Placement score",
          value: "Pending",
          copy: "The placement test determines your starting level."
        },
        {
          label: "Levels ready",
          value: "3",
          copy: "Beginner, Intermediate, and Advanced are ready after placement."
        },
        {
          label: "App style",
          value: "Serious ESL",
          copy: "Short, practical, and professional language practice."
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
        <h3>Build your learner profile</h3>
        <p>Start with your profile so the placement test can open and the app can assign the right level.</p>
        <div class="action-row">
          <button id="today-focus-button" class="primary-button" type="button">Open profile setup</button>
        </div>
      </article>
    `;
  } else if (!state.placement) {
    const answeredCount = state.placementAnswers.filter((answer) => answer !== null).length;
    const percent = Math.round((answeredCount / state.bootstrap.placementQuizQuestions.length) * 100);
    elements.todayFocusCard.innerHTML = `
      <article class="focus-panel">
        <h3>Finish the placement test</h3>
        <p>${escapeHtml(
          `You have answered ${answeredCount} of ${state.bootstrap.placementQuizQuestions.length} questions.`
        )}</p>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${percent}%"></div>
        </div>
        <div class="action-row">
          <button id="today-focus-button" class="primary-button" type="button">Continue placement</button>
        </div>
      </article>
    `;
  } else {
    const currentLevelProgress = getLevelProgress(currentLevel.id);
    elements.todayFocusCard.innerHTML = `
      <article class="focus-panel">
        <h3>${escapeHtml(currentModule?.title || currentLevel.title)}</h3>
        <p>${escapeHtml(currentModule?.focus || currentLevel.dashboardFocus)}</p>
        <div class="chip-row">
          <span class="skill-chip">${escapeHtml(currentLevel.title)}</span>
          <span class="skill-chip">${escapeHtml(
            currentModule?.type === "practice" ? "Practice class" : "Lesson"
          )}</span>
          <span class="skill-chip">${escapeHtml(`${currentLevelProgress.completedModules}/${currentLevelProgress.totalModules} sessions complete`)}</span>
        </div>
        <div class="action-row">
          <button id="today-focus-button" class="primary-button" type="button">Open current session</button>
        </div>
      </article>
    `;
  }

  elements.dailyQuoteCard.innerHTML = `
    <article class="quote-card">
      <h3>${escapeHtml(quote.source)}</h3>
      <p class="quote-text">"${escapeHtml(quote.text)}"</p>
      <span class="quote-source">Daily reminder</span>
    </article>
  `;

  elements.homeActionPanel.innerHTML = `
    <article class="action-panel">
      <h3>${escapeHtml(
        !state.profileReady
          ? "Start your profile"
          : !state.placement
            ? "Complete placement"
            : "Continue learning"
      )}</h3>
      <p>${escapeHtml(
        !state.profileReady
          ? "Your first step is a saved profile."
          : !state.placement
            ? "Placement assigns the right level and unlocks the dashboard."
            : "Open your next module, practice class, quiz, or level test."
      )}</p>
      <button id="home-main-action" class="primary-button" type="button">${
        !state.profileReady
          ? "Open placement screen"
          : !state.placement
            ? "Continue placement"
            : "Open study plan"
      }</button>
      <div class="action-row">
        <button id="home-secondary-action" class="secondary-button" type="button">${
          state.placement ? "View progress" : "Review profile"
        }</button>
      </div>
    </article>
  `;

  document.querySelector("#today-focus-button")?.addEventListener("click", () => {
    if (!state.profileReady || !state.placement) {
      switchScreen("placement");
      return;
    }

    jumpToCurrentStudyItem();
  });

  document.querySelector("#home-main-action")?.addEventListener("click", () => {
    if (!state.profileReady || !state.placement) {
      switchScreen("placement");
      return;
    }

    jumpToCurrentStudyItem();
  });

  document.querySelector("#home-secondary-action")?.addEventListener("click", () => {
    switchScreen(state.placement ? "progress" : "profile");
  });
}

function renderPlacementIntroCard() {
  const answeredCount = state.placementAnswers.filter((answer) => answer !== null).length;
  const total = state.bootstrap.placementQuizQuestions.length;
  const percent = Math.round((answeredCount / total) * 100);

  return `
    <article class="quiz-summary">
      <div class="mini-row">
        <h3>Placement overview</h3>
        <span class="mode-pill">${answeredCount}/${total} answered</span>
      </div>
      <p class="lesson-copy">The placement test has 15 questions that move from easier to more demanding English. It checks vocabulary, grammar, reading comprehension, sentence correction, and sentence building.</p>
      <div class="bar-track">
        <div class="bar-fill" style="width: ${percent}%"></div>
      </div>
      <div class="chip-row">
        <span class="skill-chip">0-5 Beginner</span>
        <span class="skill-chip">6-10 Intermediate</span>
        <span class="skill-chip">11-15 Advanced</span>
      </div>
    </article>
  `;
}

function renderPlacementResultCard() {
  const assignedLevel = getAssignedLevel();

  elements.quizCounter.textContent = `${state.placement.score}/${state.placement.totalQuestions}`;
  elements.quizPanel.innerHTML = `
    <article class="quiz-summary placement-result-card">
      <div class="section-heading">
        <div>
          <p class="micro-label">Assigned level</p>
          <h2>${escapeHtml(state.placement.assignedLevelLabel)}</h2>
        </div>
        <span class="mode-pill">${escapeHtml(String(state.placement.percentage))}%</span>
      </div>
      <p>${escapeHtml(state.placement.recommendation)}</p>
      <div class="summary-grid">
        <article class="summary-card">
          <span>Placement score</span>
          <strong>${escapeHtml(String(state.placement.score))}/${escapeHtml(String(state.placement.totalQuestions))}</strong>
          <p>Scored across vocabulary, grammar, reading, correction, and sentence building.</p>
        </article>
        <article class="summary-card">
          <span>Starting dashboard</span>
          <strong>${escapeHtml(assignedLevel?.title || state.placement.assignedLevelLabel)}</strong>
          <p>${escapeHtml(assignedLevel?.dashboardFocus || "Your current dashboard is now ready.")}</p>
        </article>
      </div>
      <ul class="mini-list">
        ${state.placement.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}
      </ul>
      <div class="action-row">
        <button id="placement-result-button" class="primary-button" type="button">Open dashboard</button>
        <button id="placement-retake-button" class="secondary-button" type="button">Retake placement</button>
      </div>
    </article>
  `;

  document.querySelector("#placement-result-button")?.addEventListener("click", handlePlacementAction);
  document.querySelector("#placement-retake-button")?.addEventListener("click", retakePlacement);
}

function renderPlacementQuestionCard() {
  const question = state.bootstrap.placementQuizQuestions[state.placementIndex];
  const selectedAnswer = state.placementAnswers[state.placementIndex];
  const feedbackMessage = state.placementChecked
    ? selectedAnswer === question.correctOption
      ? "Correct. Keep going."
      : "Not quite. Review the explanation, then continue."
    : "Serious placement uses independent answers. No hints are shown.";
  const feedbackTone = state.placementChecked
    ? selectedAnswer === question.correctOption
      ? "correct"
      : "wrong"
    : "";
  const actionLabel = state.placementChecked
    ? state.placementIndex === state.bootstrap.placementQuizQuestions.length - 1
      ? "See result"
      : "Next question"
    : "Check answer";

  elements.quizCounter.textContent = `${state.placementIndex + 1}/${state.bootstrap.placementQuizQuestions.length}`;
  elements.quizPanel.innerHTML = `
    ${renderPlacementIntroCard()}
    <article class="quiz-card">
      <div class="mini-row">
        <p class="micro-label">${escapeHtml(question.skill)}</p>
        <span class="mode-pill">${escapeHtml(question.difficulty)}</span>
      </div>
      <h3 class="quiz-prompt">${escapeHtml(question.prompt)}</h3>
      <div class="answer-grid">
        ${question.options
          .map((option, index) => {
            const selected = selectedAnswer === index ? "selected" : "";
            const checked =
              state.placementChecked && index === question.correctOption
                ? "correct"
                : state.placementChecked && selectedAnswer === index && index !== question.correctOption
                  ? "wrong"
                  : "";

            return `
              <button class="answer-button ${selected} ${checked}" data-placement-option="${index}" type="button" ${
                state.placementChecked ? "disabled" : ""
              }>
                <span class="answer-index">${index + 1}</span>
                <span>${escapeHtml(option)}</span>
              </button>
            `;
          })
          .join("")}
      </div>
      <div class="feedback-box ${feedbackTone}">
        <strong>${escapeHtml(feedbackMessage)}</strong>
        <p>${escapeHtml(
          state.placementChecked ? question.explanation : "Answer independently, then check your response."
        )}</p>
      </div>
      <div class="quiz-nav">
        <button id="placement-back-button" class="secondary-button" type="button" ${
          state.placementIndex === 0 || state.placementChecked ? "disabled" : ""
        }>Back</button>
        <button id="placement-action-button" class="primary-button" type="button" ${
          selectedAnswer === null || selectedAnswer === undefined ? "disabled" : ""
        }>${escapeHtml(actionLabel)}</button>
      </div>
    </article>
  `;

  elements.quizPanel.querySelectorAll("[data-placement-option]").forEach((button) => {
    button.addEventListener("click", () => {
      choosePlacementAnswer(Number(button.getAttribute("data-placement-option")));
    });
  });

  document.querySelector("#placement-back-button")?.addEventListener("click", () => {
    if (state.placementIndex > 0 && !state.placementChecked) {
      state.placementIndex -= 1;
      persistState();
      renderPlacementScreen();
    }
  });

  document.querySelector("#placement-action-button")?.addEventListener("click", handlePlacementAction);
}

function renderPlacementCompletedSummary() {
  elements.quizCounter.textContent = `${state.placement.score}/${state.placement.totalQuestions}`;
  elements.quizPanel.innerHTML = `
    <article class="quiz-summary">
      <div class="section-heading">
        <div>
          <p class="micro-label">Placement on file</p>
          <h2>${escapeHtml(state.placement.assignedLevelLabel)}</h2>
        </div>
        <span class="mode-pill">${escapeHtml(String(state.placement.percentage))}%</span>
      </div>
      <p>${escapeHtml(state.placement.recommendation)}</p>
      <div class="chip-row">
        <span class="skill-chip">Retakes: ${escapeHtml(String(state.retakeCount))}</span>
        <span class="skill-chip">Assigned level: ${escapeHtml(state.placement.assignedLevelLabel)}</span>
      </div>
      <div class="action-row">
        <button id="open-dashboard-from-placement" class="primary-button" type="button">Open dashboard</button>
        <button id="retake-placement-from-placement" class="secondary-button" type="button">Retake placement</button>
      </div>
    </article>
  `;

  document.querySelector("#open-dashboard-from-placement")?.addEventListener("click", () => {
    switchScreen("home");
  });
  document.querySelector("#retake-placement-from-placement")?.addEventListener("click", retakePlacement);
}

function renderPlacementScreen() {
  syncForm();

  if (!state.profileReady) {
    elements.quizCounter.textContent = "Locked";
    elements.quizPanel.innerHTML = `
      ${renderPlacementIntroCard()}
      <article class="locked-card">
        <div class="mini-row">
          <h3>Profile required</h3>
          <span class="mode-pill">Step 1</span>
        </div>
        <p>Enter your name, age, self-reported level if you know it, and your main learning goal. The placement test will unlock immediately after that.</p>
      </article>
    `;
    return;
  }

  if (state.showPlacementResult && state.placement) {
    renderPlacementResultCard();
    return;
  }

  if (state.placement) {
    renderPlacementCompletedSummary();
    return;
  }

  renderPlacementQuestionCard();
}

function renderLearnRail() {
  if (!state.placement || !state.progress) {
    elements.learnRail.innerHTML = `
      <article class="learn-banner-card">
        <div class="learn-banner-copy">
          <p class="micro-label">Study path locked</p>
          <h2>Placement must be completed first.</h2>
          <p>The study plan opens after the 15-question placement test assigns Beginner, Intermediate, or Advanced.</p>
        </div>
      </article>
    `;
    return;
  }

  const metrics = buildDashboardMetrics();
  const currentLevel = getCurrentLevel();
  const currentModule = getCurrentModule();
  const currentProgress = getLevelProgress(currentLevel.id);

  elements.learnRail.innerHTML = `
    <article class="learn-banner-card">
      <div class="learn-banner-copy">
        <p class="micro-label">Current learning route</p>
        <h2>${escapeHtml(currentLevel.title)}: ${escapeHtml(currentLevel.subtitle)}</h2>
        <p>${escapeHtml(currentLevel.dashboardFocus)}</p>
      </div>
      <div class="chip-row">
        <span class="pill">${escapeHtml(currentModule?.title || "Level test next")}</span>
        <span class="pill">${escapeHtml(`${currentProgress.completedModules}/${currentProgress.totalModules} sessions complete`)}</span>
        <span class="pill">${escapeHtml(`${metrics.xp} XP`)}</span>
      </div>
    </article>

    <div class="learn-rail-grid">
      <article class="learn-rail-card accent">
        <span>Assigned level</span>
        <strong>${escapeHtml(state.placement.assignedLevelLabel)}</strong>
        <p>${escapeHtml(state.placement.notes[1] || currentLevel.description)}</p>
      </article>
      <article class="learn-rail-card navy">
        <span>Current session</span>
        <strong>${escapeHtml(currentModule?.type === "practice" ? "Practice class" : "Lesson")}</strong>
        <p>${escapeHtml(currentModule?.title || "End-of-level test")}</p>
      </article>
      <article class="learn-rail-card mint">
        <span>Level progress</span>
        <strong>${escapeHtml(String(currentProgress.modulePercent))}%</strong>
        <p>${escapeHtml(`${currentProgress.completedModules}/${currentProgress.totalModules} required sessions finished`)}</p>
      </article>
      <article class="learn-rail-card sun">
        <span>Progress rule</span>
        <strong>70% to pass</strong>
        <p>End-of-session tests and level tests need at least 70% to advance.</p>
      </article>
    </div>
  `;
}

function getModuleResultSummary(levelId, moduleId) {
  const levelState = getLevelState(levelId);
  const quiz = levelState?.quizScores?.[moduleId] || null;
  const sessionTest = levelState?.sessionTestScores?.[moduleId] || null;

  return { quiz, sessionTest };
}

function renderLevels() {
  if (!state.placement || !state.progress) {
    elements.levelsList.innerHTML = `
      <article class="locked-card">
        <h3>Study plan locked</h3>
        <p>Complete placement to unlock level-based lessons, practice classes, quizzes, and level tests.</p>
      </article>
    `;
    return;
  }

  const selectedLevel = getSelectedLevel();

  elements.levelsList.innerHTML = getLevels()
    .map((level) => {
      const levelStatus = getLevelStatus(level.id);
      const progress = getLevelProgress(level.id);
      const selected = selectedLevel?.id === level.id ? "selected" : "";
      const levelTestStatus = getLevelTestStatus(level.id);

      return `
        <article class="study-level-card ${escapeHtml(levelStatus)} ${selected}">
          <button class="study-level-header" data-level-id="${escapeHtml(level.id)}" type="button">
            <div>
              <p class="micro-label">${escapeHtml(level.title)}</p>
              <h3>${escapeHtml(level.subtitle)}</h3>
            </div>
            <span class="status-badge">${escapeHtml(
              levelStatus === "credited"
                ? "Placement credited"
                : levelStatus === "current"
                  ? "Current"
                  : levelStatus === "completed"
                    ? "Completed"
                    : levelStatus === "open"
                      ? "Open"
                      : "Locked"
            )}</span>
          </button>
          <p class="level-text">${escapeHtml(level.description)}</p>
          <div class="bar-track compact">
            <div class="bar-fill" style="width: ${progress.modulePercent}%"></div>
          </div>
          <p class="caption">${escapeHtml(`${progress.completedModules}/${progress.totalModules} sessions complete`)}</p>
          ${
            selectedLevel?.id === level.id
              ? `
                <div class="module-stack">
                  ${level.modules
                    .map((module) => {
                      const moduleStatus = getModuleStatus(level.id, module.id);
                      return `
                        <button class="module-item ${escapeHtml(moduleStatus)}" data-module-id="${escapeHtml(
                          module.id
                        )}" data-level-id="${escapeHtml(level.id)}" type="button" ${
                          moduleStatus === "locked" ? "disabled" : ""
                        }>
                          <span class="module-item-top">
                            <strong>${escapeHtml(module.type === "practice" ? "Practice class" : "Lesson")}</strong>
                            <span class="mode-pill">${escapeHtml(module.duration)}</span>
                          </span>
                          <span class="module-item-title">${escapeHtml(module.title)}</span>
                          <span class="module-item-copy">${escapeHtml(module.focus)}</span>
                        </button>
                      `;
                    })
                    .join("")}
                  <button class="module-item level-test-item ${escapeHtml(levelTestStatus)}" data-level-test-id="${escapeHtml(
                    level.id
                  )}" type="button" ${levelTestStatus === "locked" ? "disabled" : ""}>
                    <span class="module-item-top">
                      <strong>Level test</strong>
                      <span class="mode-pill">${escapeHtml(String(level.levelTest.questions.length))} questions</span>
                    </span>
                    <span class="module-item-title">${escapeHtml(level.levelTest.title)}</span>
                    <span class="module-item-copy">${
                      levelTestStatus === "passed"
                        ? "Passed. This level is complete."
                        : levelTestStatus === "open"
                          ? "Unlocked. Score 70% or higher to move to the next level."
                          : "Complete every session test first."
                    }</span>
                  </button>
                </div>
              `
              : ""
          }
        </article>
      `;
    })
    .join("");

  elements.levelsList.querySelectorAll("[data-level-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const levelId = button.getAttribute("data-level-id");
      if (!levelId || getLevelStatus(levelId) === "locked") {
        return;
      }

      state.selectedLevelId = levelId;
      state.selectedModuleId = getCurrentModule(levelId)?.id || getLevelById(levelId)?.modules[0]?.id || null;
      state.assessmentSession = null;
      persistState();
      renderAll();
    });
  });

  elements.levelsList.querySelectorAll("[data-module-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const levelId = button.getAttribute("data-level-id");
      const moduleId = button.getAttribute("data-module-id");

      if (!levelId || !moduleId || getModuleStatus(levelId, moduleId) === "locked") {
        return;
      }

      state.selectedLevelId = levelId;
      state.selectedModuleId = moduleId;
      state.assessmentSession = null;
      persistState();
      renderAll();
    });
  });

  elements.levelsList.querySelectorAll("[data-level-test-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const levelId = button.getAttribute("data-level-test-id");

      if (!levelId || getLevelTestStatus(levelId) === "locked") {
        return;
      }

      startAssessment(levelId, null, "levelTest");
    });
  });
}

function renderAssessmentPanel() {
  const session = state.assessmentSession;

  if (!session) {
    return;
  }

  if (session.result) {
    const level = getLevelById(session.levelId);
    const module = session.moduleId ? getModuleById(session.levelId, session.moduleId) : null;
    const weakQuestions = session.questions
      .filter((question, index) => session.answers[index] !== question.correctIndex)
      .map((question) => question.prompt);

    elements.levelFocus.innerHTML = `
      <section class="focus-card unit-banner-card">
        <div class="focus-stack">
          <div class="mini-row">
            <p class="micro-label">${escapeHtml(session.title)}</p>
            <span class="mode-pill inverse">${escapeHtml(String(session.result.percentage))}%</span>
          </div>
          <h3 class="focus-title">${escapeHtml(session.result.passed ? "Assessment passed" : "Assessment needs review")}</h3>
          <p class="focus-copy">${
            session.kind === "levelTest"
              ? session.result.passed
                ? "This level is complete. The next level is now open if one exists."
                : "Review the weaker areas below, then try the level test again."
              : session.result.passed
                ? "This session is saved as complete."
                : "Review the session and retry the test when you are ready."
          }</p>
          <div class="unit-meta-row">
            <span class="unit-meta-pill">${escapeHtml(String(session.result.score))}/${escapeHtml(String(session.result.total))} correct</span>
            <span class="unit-meta-pill">Pass mark ${escapeHtml(String(session.passScore))}%</span>
          </div>
        </div>
      </section>

      <section class="module-card">
        <div class="mini-row">
          <h3>Answer review</h3>
          <span class="mode-pill">${escapeHtml(level?.title || module?.title || session.title)}</span>
        </div>
        <div class="results-list">
          ${session.questions
            .map((question, index) => {
              const userAnswer = question.options[session.answers[index]] || "No answer";
              const correctAnswer = question.options[question.correctIndex];
              const correct = session.answers[index] === question.correctIndex;

              return `
                <article class="result-item ${correct ? "correct" : "wrong"}">
                  <strong>${escapeHtml(`Question ${index + 1}`)}</strong>
                  <p>${escapeHtml(question.prompt)}</p>
                  <p><span class="result-label">Your answer:</span> ${escapeHtml(userAnswer)}</p>
                  <p><span class="result-label">Correct answer:</span> ${escapeHtml(correctAnswer)}</p>
                  <p>${escapeHtml(question.feedback)}</p>
                </article>
              `;
            })
            .join("")}
        </div>
        ${
          weakQuestions.length
            ? `
              <div class="review-note">
                <strong>Recommended review</strong>
                <p>${escapeHtml(
                  session.kind === "levelTest"
                    ? `Review ${weakQuestions.length} weaker questions before trying the level test again.`
                    : "Review the session explanation, examples, and guided practice before retaking the test."
                )}</p>
              </div>
            `
            : ""
        }
        <div class="action-row">
          <button id="assessment-return-button" class="primary-button" type="button">Return to study</button>
          ${
            !session.result.passed
              ? '<button id="assessment-retry-button" class="secondary-button" type="button">Retry this assessment</button>'
              : ""
          }
        </div>
      </section>
    `;

    document.querySelector("#assessment-return-button")?.addEventListener("click", () => {
      state.assessmentSession = null;
      persistState();
      renderAll();
    });

    document.querySelector("#assessment-retry-button")?.addEventListener("click", () => {
      const retrySession = createAssessmentSession(session.levelId, session.moduleId, session.kind);
      state.assessmentSession = retrySession;
      renderAll();
    });

    return;
  }

  const question = getCurrentAssessmentQuestion();
  const selectedAnswer = session.answers[session.currentIndex];
  const isCorrect = selectedAnswer === question.correctIndex;
  const feedbackTone = session.checked ? (isCorrect ? "correct" : "wrong") : "";
  const actionLabel = session.checked
    ? session.currentIndex === session.questions.length - 1
      ? "Finish assessment"
      : "Next question"
    : "Check answer";

  elements.levelFocus.innerHTML = `
    <section class="focus-card unit-banner-card">
      <div class="focus-stack">
        <div class="mini-row">
          <p class="micro-label">${escapeHtml(session.kind === "miniQuiz" ? "Mini quiz" : session.kind === "sessionTest" ? "Session test" : "Level test")}</p>
          <span class="mode-pill inverse">${escapeHtml(String(session.currentIndex + 1))}/${escapeHtml(String(session.questions.length))}</span>
        </div>
        <h3 class="focus-title">${escapeHtml(session.title)}</h3>
        <p class="focus-copy">Answer independently. Feedback appears after you check each answer, and a full review appears at the end.</p>
      </div>
    </section>

    <article class="quiz-card">
      <div class="mini-row">
        <p class="micro-label">${escapeHtml(question.skill)}</p>
        <span class="mode-pill">Pass mark ${escapeHtml(String(session.passScore))}%</span>
      </div>
      <h3 class="quiz-prompt">${escapeHtml(question.prompt)}</h3>
      <div class="answer-grid">
        ${question.options
          .map((option, index) => {
            const selected = selectedAnswer === index ? "selected" : "";
            const checked =
              session.checked && index === question.correctIndex
                ? "correct"
                : session.checked && selectedAnswer === index && index !== question.correctIndex
                  ? "wrong"
                  : "";
            return `
              <button class="answer-button ${selected} ${checked}" data-assessment-option="${index}" type="button" ${
                session.checked ? "disabled" : ""
              }>
                <span class="answer-index">${index + 1}</span>
                <span>${escapeHtml(option)}</span>
              </button>
            `;
          })
          .join("")}
      </div>
      <div class="feedback-box ${feedbackTone}">
        <strong>${escapeHtml(
          session.checked
            ? isCorrect
              ? "Correct."
              : "Review the correct answer."
            : "Check your answer when you are ready."
        )}</strong>
        <p>${escapeHtml(session.checked ? question.feedback : "No hints are shown during quizzes or tests.")}</p>
      </div>
      <div class="quiz-nav">
        <button id="assessment-exit-button" class="secondary-button" type="button">Exit</button>
        <button id="assessment-action-button" class="primary-button" type="button" ${
          selectedAnswer === null || selectedAnswer === undefined ? "disabled" : ""
        }>${escapeHtml(actionLabel)}</button>
      </div>
    </article>
  `;

  elements.levelFocus.querySelectorAll("[data-assessment-option]").forEach((button) => {
    button.addEventListener("click", () => {
      chooseAssessmentAnswer(Number(button.getAttribute("data-assessment-option")));
    });
  });

  document.querySelector("#assessment-exit-button")?.addEventListener("click", () => {
    state.assessmentSession = null;
    renderAll();
  });
  document.querySelector("#assessment-action-button")?.addEventListener("click", handleAssessmentAction);
}

function renderModuleDetail() {
  const level = getSelectedLevel();
  const module = getSelectedModule();

  if (!level || !module) {
    elements.levelFocus.innerHTML = `
      <article class="locked-card">
        <h3>No study item selected</h3>
        <p>Select an unlocked lesson or practice class from the current level plan.</p>
      </article>
    `;
    return;
  }

  const levelState = getLevelState(level.id);
  const status = getModuleStatus(level.id, module.id);
  const results = getModuleResultSummary(level.id, module.id);
  const sessionTestUnlocked = Boolean(results.quiz);
  const levelTestStatus = getLevelTestStatus(level.id);

  elements.levelFocus.innerHTML = `
    <section class="focus-card unit-banner-card">
      <div class="focus-stack">
        <div class="mini-row">
          <p class="micro-label">${escapeHtml(module.type === "practice" ? "Practice class" : "Lesson")}</p>
          <span class="mode-pill inverse">${escapeHtml(module.duration)}</span>
        </div>
        <h3 class="focus-title">${escapeHtml(module.title)}</h3>
        <p class="focus-copy">${escapeHtml(module.focus)}</p>
        <div class="unit-meta-row">
          <span class="unit-meta-pill">${escapeHtml(level.title)}</span>
          <span class="unit-meta-pill">${escapeHtml(
            status === "completed" ? "Session passed" : status === "current" ? "Current session" : "Available"
          )}</span>
        </div>
        <div class="skill-row">
          ${module.practicalSituations.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>
    </section>

    <section class="module-card module-detail-card">
      <div class="section-heading">
        <div>
          <p class="micro-label">Short explanation</p>
          <h2>${escapeHtml(module.title)}</h2>
        </div>
      </div>
      <p class="lesson-copy">${escapeHtml(module.explanation)}</p>
      <div class="detail-grid">
        <article class="detail-column">
          <h3>Real examples</h3>
          <ul class="mini-list">
            ${module.examples.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
        <article class="detail-column">
          <h3>Guided practice</h3>
          <ul class="mini-list">
            ${module.guidedPractice
              .map(
                (item) => `<li><strong>${escapeHtml(item.prompt)}</strong><br />${escapeHtml(
                  item.coaching
                )}</li>`
              )
              .join("")}
          </ul>
        </article>
      </div>
      <article class="practice-panel">
        <h3>User practice</h3>
        <ul class="mini-list">
          ${module.userPractice
            .map(
              (item) => `<li><strong>${escapeHtml(item.prompt)}</strong><br />${escapeHtml(
                item.selfCheck
              )}</li>`
            )
            .join("")}
        </ul>
      </article>
      <div class="assessment-grid">
        <article class="setting-card">
          <h3>Mini quiz</h3>
          <p>5 questions with stored score, correct answers, and feedback.</p>
          <p class="caption">${
            results.quiz
              ? `Last score: ${results.quiz.score}/${results.quiz.total} (${results.quiz.percentage}%)`
              : "Not taken yet."
          }</p>
          <button id="open-mini-quiz-button" class="primary-button" type="button">Open mini quiz</button>
        </article>
        <article class="setting-card">
          <h3>End-of-session test</h3>
          <p>5 questions. Score 70% or higher to complete this session and unlock the next one.</p>
          <p class="caption">${
            results.sessionTest
              ? `Last score: ${results.sessionTest.score}/${results.sessionTest.total} (${results.sessionTest.percentage}%)`
              : sessionTestUnlocked
                ? "Ready to take."
                : "Unlocks after the mini quiz."
          }</p>
          <button id="open-session-test-button" class="secondary-button" type="button" ${
            sessionTestUnlocked ? "" : "disabled"
          }>Open end-of-session test</button>
        </article>
      </div>
      ${
        isLevelTestUnlocked(level.id)
          ? `
            <article class="review-note">
              <strong>Level test ready</strong>
              <p>${
                levelTestStatus === "passed"
                  ? "This level test is already passed."
                  : "Every session is complete. You can now take the level test from the left column."
              }</p>
            </article>
          `
          : ""
      }
    </section>
  `;

  document.querySelector("#open-mini-quiz-button")?.addEventListener("click", () => {
    startAssessment(level.id, module.id, "miniQuiz");
  });
  document.querySelector("#open-session-test-button")?.addEventListener("click", () => {
    startAssessment(level.id, module.id, "sessionTest");
  });
}

function renderLearnScreen() {
  renderLearnRail();
  renderLevels();

  if (state.assessmentSession) {
    renderAssessmentPanel();
    return;
  }

  renderModuleDetail();
}

function buildQuestItems() {
  const currentLevel = getCurrentLevel();
  const currentModule = getCurrentModule();
  const currentProgress = currentLevel ? getLevelProgress(currentLevel.id) : { completedModules: 0, totalModules: 0 };

  return [
    {
      title: "Save your profile",
      current: state.profileReady ? 1 : 0,
      total: 1,
      copy: "Complete your learner profile once so the app can keep your progress."
    },
    {
      title: "Finish placement",
      current: state.placement ? 15 : state.placementAnswers.filter((answer) => answer !== null).length,
      total: 15,
      copy: "Placement assigns Beginner, Intermediate, or Advanced."
    },
    {
      title: "Complete current sessions",
      current: currentProgress.completedModules,
      total: currentProgress.totalModules,
      copy: currentModule ? `Your current study item is ${currentModule.title}.` : "Current level is waiting."
    },
    {
      title: "Pass the next level test",
      current: currentLevel && getLevelTestStatus(currentLevel.id) === "passed" ? 1 : 0,
      total: 1,
      copy: "Level tests need 70% or higher to unlock the next level."
    }
  ];
}

function renderProgressScreen() {
  const metrics = buildDashboardMetrics();
  const assignedLevel = getAssignedLevel();
  const levelSummaries = getLevels()
    .map((level) => {
      const progress = getLevelProgress(level.id);
      const testStatus = getLevelTestStatus(level.id);

      return `
        <article class="setting-card">
          <div class="section-heading">
            <div>
              <p class="micro-label">${escapeHtml(level.title)}</p>
              <h2>${escapeHtml(level.subtitle)}</h2>
            </div>
            <span class="mode-pill">${escapeHtml(
              testStatus === "passed" ? "Passed" : testStatus === "open" ? "Ready" : getLevelStatus(level.id)
            )}</span>
          </div>
          <p>${escapeHtml(level.dashboardFocus)}</p>
          <div class="bar-track compact">
            <div class="bar-fill" style="width: ${progress.modulePercent}%"></div>
          </div>
          <p class="caption">${escapeHtml(`${progress.completedModules}/${progress.totalModules} sessions complete`)}</p>
        </article>
      `;
    })
    .join("");

  elements.progressHud.innerHTML = `
    <article class="progress-chip accent">
      <strong>${escapeHtml(String(metrics.xp))}</strong>
      <span>Total XP</span>
    </article>
    <article class="progress-chip navy">
      <strong>${escapeHtml(String(metrics.completedModules))}</strong>
      <span>Completed sessions</span>
    </article>
    <article class="progress-chip mint">
      <strong>${escapeHtml(String(metrics.averageQuiz))}%</strong>
      <span>Average quiz score</span>
    </article>
    <article class="progress-chip sun">
      <strong>${escapeHtml(String(metrics.streak))}</strong>
      <span>Current streak</span>
    </article>
  `;

  elements.questPanel.innerHTML = buildQuestItems()
    .map((quest) => {
      const percent = quest.total ? Math.round((quest.current / quest.total) * 100) : 0;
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
            <p class="micro-label">Assigned route</p>
            <h2>${escapeHtml(assignedLevel?.title || "Pending")}</h2>
          </div>
        </div>
        <div class="insight-list">
          <div class="insight-item">
            <strong>Current dashboard reason</strong>
            <p>${escapeHtml(state.placement?.recommendation || "Finish placement to get your assigned route.")}</p>
          </div>
          <div class="insight-item">
            <strong>Retake count</strong>
            <p>${escapeHtml(String(state.retakeCount))}</p>
          </div>
        </div>
      </article>
      <article class="setting-card">
        <div class="section-heading">
          <div>
            <p class="micro-label">Assessment policy</p>
            <h2>Independent checks</h2>
          </div>
        </div>
        <div class="insight-list">
          <div class="insight-item">
            <strong>Mini quizzes</strong>
            <p>5 questions with saved scores, correct answers, and simple feedback.</p>
          </div>
          <div class="insight-item">
            <strong>Session tests and level tests</strong>
            <p>Passing score is 70% or higher. If you do not pass, the app recommends review.</p>
          </div>
        </div>
      </article>
    </div>
    <section class="module-card">
      <div class="section-heading">
        <div>
          <p class="micro-label">Level progress</p>
          <h2>All levels</h2>
        </div>
      </div>
      <div class="screen-grid progress-grid">
        ${levelSummaries}
      </div>
    </section>
  `;
}

function renderProfileScreen() {
  const assignedLevel = getAssignedLevel();

  elements.profilePanel.innerHTML = `
    <div class="screen-grid profile-grid">
      <section class="module-card profile-card">
        <div class="section-heading">
          <div>
            <p class="micro-label">Learner profile</p>
            <h2>${escapeHtml(state.profile.studentName || "Your profile")}</h2>
          </div>
          <span class="mode-pill">${escapeHtml(assignedLevel?.title || "Placement pending")}</span>
        </div>
        <form id="settings-profile-form" class="app-form">
          <label class="field">
            <span>Name</span>
            <input type="text" name="studentName" value="${escapeHtml(state.profile.studentName || "")}" required />
          </label>
          <div class="field-row">
            <label class="field">
              <span>Age</span>
              <input type="number" name="age" min="14" max="100" step="1" value="${escapeHtml(
                state.profile.age || ""
              )}" required />
            </label>
            <label class="field">
              <span>English level (if known)</span>
              <select name="selfReportedLevel">
                <option value="not-sure" ${state.profile.selfReportedLevel === "not-sure" ? "selected" : ""}>Not sure yet</option>
                <option value="beginner" ${state.profile.selfReportedLevel === "beginner" ? "selected" : ""}>Beginner</option>
                <option value="intermediate" ${state.profile.selfReportedLevel === "intermediate" ? "selected" : ""}>Intermediate</option>
                <option value="advanced" ${state.profile.selfReportedLevel === "advanced" ? "selected" : ""}>Advanced</option>
              </select>
            </label>
          </div>
          <label class="field">
            <span>Main goal</span>
            <select name="learningGoal">
              <option value="Improve English for work and daily conversations" ${
                state.profile.learningGoal === "Improve English for work and daily conversations" ? "selected" : ""
              }>Improve English for work and daily conversations</option>
              <option value="Speak more confidently in daily life" ${
                state.profile.learningGoal === "Speak more confidently in daily life" ? "selected" : ""
              }>Speak more confidently in daily life</option>
              <option value="Read and write more accurately" ${
                state.profile.learningGoal === "Read and write more accurately" ? "selected" : ""
              }>Read and write more accurately</option>
              <option value="Prepare for interviews, school, or formal communication" ${
                state.profile.learningGoal === "Prepare for interviews, school, or formal communication" ? "selected" : ""
              }>Prepare for interviews, school, or formal communication</option>
            </select>
          </label>
          <div class="action-row">
            <button class="primary-button" type="submit">Save profile changes</button>
            <button id="profile-go-to-learn" class="secondary-button" type="button">Open study plan</button>
          </div>
        </form>
      </section>

      <section class="module-card">
        <div class="section-heading">
          <div>
            <p class="micro-label">Settings</p>
            <h2>Controls</h2>
          </div>
        </div>
        <div class="setting-row">
          <div class="setting-copy">
            <strong>Theme</strong>
            <span>Keep the current visual style or switch to the ocean theme.</span>
          </div>
          <div class="theme-row">
            <button class="theme-button ${state.preferences.theme === "sunrise" ? "active" : ""}" data-theme-choice="sunrise" type="button">Sunrise</button>
            <button class="theme-button ${state.preferences.theme === "ocean" ? "active" : ""}" data-theme-choice="ocean" type="button">Ocean</button>
          </div>
        </div>
        <div class="setting-row">
          <div class="setting-copy">
            <strong>Night mode</strong>
            <span>Use a darker reading surface without changing the structure of the app.</span>
          </div>
          <button id="toggle-night-mode" class="setting-toggle ${state.preferences.nightMode ? "active" : ""}" type="button">${
            state.preferences.nightMode ? "On" : "Off"
          }</button>
        </div>
        <div class="setting-row">
          <div class="setting-copy">
            <strong>Edit mode</strong>
            <span>Keep edit controls visible in the dashboard when needed.</span>
          </div>
          <button id="toggle-edit-mode" class="setting-toggle ${state.preferences.editMode ? "active" : ""}" type="button">${
            state.preferences.editMode ? "On" : "Off"
          }</button>
        </div>
        <div class="setting-row">
          <div class="setting-copy">
            <strong>Placement</strong>
            <span>Retake the 15-question placement test without deleting the rest of the app shell.</span>
          </div>
          <button id="profile-retake-placement" class="secondary-button" type="button">Retake placement</button>
        </div>
        <div class="setting-row">
          <div class="setting-copy">
            <strong>Reset app</strong>
            <span>Clear local profile, placement, progress, and saved assessment data.</span>
          </div>
          <button id="profile-reset-app" class="secondary-button" type="button">Reset all data</button>
        </div>
      </section>
    </div>
  `;

  document.querySelector("#settings-profile-form")?.addEventListener("submit", saveProfileFromSettings);
  document.querySelector("#profile-go-to-learn")?.addEventListener("click", jumpToCurrentStudyItem);
  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      state.preferences.theme = button.getAttribute("data-theme-choice");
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
  document.querySelector("#profile-retake-placement")?.addEventListener("click", retakePlacement);
  document.querySelector("#profile-reset-app")?.addEventListener("click", resetApp);
}

function updateLearnButton() {
  if (!state.profileReady || !state.placement) {
    elements.completeLevelButton.textContent = "Complete placement first";
    elements.completeLevelButton.disabled = true;
    return;
  }

  const currentModule = getCurrentModule();

  elements.completeLevelButton.textContent = currentModule
    ? `Open ${currentModule.type === "practice" ? "practice" : "lesson"}`
    : "Open current level";
  elements.completeLevelButton.disabled = false;
}

function renderAll() {
  applyPreferences();
  syncForm();
  renderShell();
  renderHero();
  renderHome();
  renderPlacementScreen();
  renderLearnScreen();
  renderProgressScreen();
  renderProfileScreen();
  updateLearnButton();
}

async function init() {
  if (window.location.protocol === "file:") {
    renderStatus("Open this app through the local server or the GitHub Pages link instead of opening the HTML file directly.", "warning");
    return;
  }

  state.bootstrap = await loadBootstrapPayload();
  restoreState();

  if (!state.profileReady || !state.placement) {
    state.activeScreen = "placement";
  } else if (!isValidScreen(state.activeScreen)) {
    state.activeScreen = "home";
  }

  if (!state.selectedLevelId) {
    state.selectedLevelId = state.progress?.currentLevelId || state.placement?.assignedLevelId || getLevels()[0]?.id || null;
  }

  if (!state.selectedModuleId) {
    state.selectedModuleId = getCurrentModule(state.selectedLevelId)?.id || getLevelById(state.selectedLevelId)?.modules[0]?.id || null;
  }

  if (!Array.isArray(state.placementAnswers) || state.placementAnswers.length !== state.bootstrap.placementQuizQuestions.length) {
    state.placementAnswers = createBlankPlacementAnswers();
    state.placementIndex = 0;
    state.placementStatus = "idle";
    state.placementChecked = false;
  }

  elements.placementForm.addEventListener("submit", saveProfile);
  elements.profileSubmitButton.addEventListener("click", saveProfile);
  elements.completeLevelButton.addEventListener("click", jumpToCurrentStudyItem);
  elements.resetDemoButton.addEventListener("click", resetApp);
  elements.navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      switchScreen(button.getAttribute("data-screen-target"));
    });
  });

  persistState();
  renderAll();
}

init().catch((error) => {
  console.error("Failed to initialize Ruta English.", error);
  renderStatus("The app could not load. Try refreshing the page.", "warning");
});
