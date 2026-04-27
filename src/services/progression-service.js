function createLevelState(level, isCredited) {
  const moduleIds = level.modules.map((module) => module.id);
  const firstModuleId = level.modules[0]?.id ?? null;

  return {
    currentModuleId: isCredited ? null : firstModuleId,
    unlockedModuleIds: isCredited ? moduleIds : firstModuleId ? [firstModuleId] : [],
    completedModuleIds: isCredited ? moduleIds : [],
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
}

export function createProgressFromPlacement(levels, placement) {
  const orderedLevels = [...levels].sort((left, right) => left.order - right.order);
  const assignedIndex = Math.max(
    0,
    orderedLevels.findIndex((level) => level.id === placement.assignedLevelId)
  );
  const assignedLevel = orderedLevels[assignedIndex] ?? orderedLevels[0] ?? null;
  const creditedLevelIds = orderedLevels.slice(0, assignedIndex).map((level) => level.id);
  const unlockedLevelIds = orderedLevels
    .filter((level) => level.order <= (assignedLevel?.order ?? 1))
    .map((level) => level.id);

  const levelStates = {};

  orderedLevels.forEach((level) => {
    levelStates[level.id] = createLevelState(level, creditedLevelIds.includes(level.id));
  });

  return {
    assignedLevelId: assignedLevel?.id ?? null,
    currentLevelId: assignedLevel?.id ?? null,
    unlockedLevelIds,
    completedLevelIds: [...creditedLevelIds],
    creditedLevelIds,
    visibleLevelIds: orderedLevels.map((level) => level.id),
    levelStates,
    totalQuizAttempts: 0,
    totalSessionTests: 0,
    totalLevelTests: 0,
    activityDates: []
  };
}
