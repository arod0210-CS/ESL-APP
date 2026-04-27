import { buildDemoProfile } from "../data/curriculum.js";
import { getPlacementBand, placementQuizQuestions } from "../data/placement-quiz.js";

const defaultProfile = {
  studentName: "",
  age: 18,
  selfReportedLevel: "not-sure",
  learningGoal: "Improve English for work and daily conversations"
};

export function normalizeProfile(payload = {}) {
  const answers = Array.isArray(payload.answers) ? payload.answers.map(Number) : [];
  const parsedAge = Number(payload.age);

  return {
    studentName: String(payload.studentName || defaultProfile.studentName).trim(),
    age: Number.isFinite(parsedAge) ? Math.max(14, Math.min(100, parsedAge)) : defaultProfile.age,
    selfReportedLevel: payload.selfReportedLevel || defaultProfile.selfReportedLevel,
    learningGoal: String(payload.learningGoal || defaultProfile.learningGoal).trim(),
    answers
  };
}

function calculateCorrectCount(answers) {
  return placementQuizQuestions.reduce((count, question, index) => {
    return count + (answers[index] === question.correctOption ? 1 : 0);
  }, 0);
}

function buildPlacementNotes(placementBand, selfReportedLevel) {
  return [
    `Assigned level: ${placementBand.label}.`,
    placementBand.summary,
    `Self-reported level: ${selfReportedLevel === "not-sure" ? "Not sure" : selfReportedLevel}.`,
    "Quizzes and tests keep hints turned off so progress stays independent."
  ];
}

export function calculatePlacement(levels, payload = {}) {
  const profile = normalizeProfile(payload);
  const answers = profile.answers.slice(0, placementQuizQuestions.length);

  if (answers.length !== placementQuizQuestions.length) {
    throw new Error(`Expected ${placementQuizQuestions.length} placement answers.`);
  }

  const score = calculateCorrectCount(answers);
  const placementBand = getPlacementBand(score);
  const assignedLevel = levels.find((level) => level.id === placementBand.id) ?? levels[0];

  return {
    profile,
    placementBandId: placementBand.id,
    assignedLevelId: assignedLevel?.id ?? "beginner",
    assignedLevelLabel: placementBand.label,
    stageLabel: placementBand.label,
    score,
    correctCount: score,
    totalQuestions: placementQuizQuestions.length,
    percentage: Math.round((score / placementQuizQuestions.length) * 100),
    autoCreditedLevelIds:
      assignedLevel?.id === "advanced"
        ? ["beginner", "intermediate"]
        : assignedLevel?.id === "intermediate"
          ? ["beginner"]
          : [],
    recommendation:
      assignedLevel?.id === "beginner"
        ? "Start with short lessons, practical phrases, and daily repetition."
        : assignedLevel?.id === "intermediate"
          ? "Keep building accuracy, longer answers, and practical conversations."
          : "Focus on precision, professional tone, and advanced reading and speaking tasks.",
    notes: buildPlacementNotes(placementBand, profile.selfReportedLevel)
  };
}

export function buildDemoPlacement(levels) {
  return calculatePlacement(levels, buildDemoProfile());
}
