import { buildDemoProfile } from "../data/curriculum.js";
import { getPlacementBand, placementQuizQuestions } from "../data/placement-quiz.js";

export function normalizeProfile(payload = {}) {
  const answers = Array.isArray(payload.answers) ? payload.answers.map(Number) : [];

  return {
    studentName: String(payload.studentName || "Student").trim() || "Student",
    ageGroup: payload.ageGroup || "14-16",
    country: String(payload.country || "Mexico").trim() || "Mexico",
    learningGoal: payload.learningGoal || "school-success",
    answers
  };
}

function calculateCorrectCount(answers) {
  return placementQuizQuestions.reduce((count, question, index) => {
    return count + (answers[index] === question.correctOption ? 1 : 0);
  }, 0);
}

export function calculatePlacement(levels, payload = {}) {
  const profile = normalizeProfile(payload);
  const answers = profile.answers.slice(0, placementQuizQuestions.length);

  if (answers.length !== placementQuizQuestions.length) {
    throw new Error(`Expected ${placementQuizQuestions.length} placement answers.`);
  }

  const correctCount = calculateCorrectCount(answers);
  const placementBand = getPlacementBand(correctCount);
  const startingLevelId = levels[0]?.id ?? "level-1";

  return {
    profile,
    placementBandId: placementBand.id,
    stageLabel: placementBand.label,
    correctCount,
    totalQuestions: placementQuizQuestions.length,
    startingLevelId,
    autoCreditedLevelIds: [],
    notes: [
      `Placement profile: ${placementBand.label}.`,
      "You begin in Level 1 and unlock the next levels one by one.",
      placementBand.summary,
      "Quizzes and tests never show hints."
    ]
  };
}

export function buildDemoPlacement(levels) {
  return calculatePlacement(levels, buildDemoProfile());
}
