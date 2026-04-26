export function createProgressFromPlacement(levels, placement) {
  const orderedLevels = [...levels].sort((left, right) => left.order - right.order);
  const currentLevel =
    orderedLevels.find((level) => level.id === placement.startingLevelId) ?? orderedLevels[0];

  return {
    currentLevelId: currentLevel ? currentLevel.id : null,
    unlockedIds: currentLevel ? [currentLevel.id] : [],
    completedIds: [],
    creditedIds: placement.autoCreditedLevelIds ?? [],
    visibleLevelIds: orderedLevels.map((level) => level.id)
  };
}

export function completeLevel(levels, progress, levelId) {
  if (!progress || !progress.visibleLevelIds.includes(levelId)) {
    return progress;
  }

  const orderedVisible = progress.visibleLevelIds
    .map((visibleId) => levels.find((level) => level.id === visibleId))
    .filter(Boolean)
    .sort((left, right) => left.order - right.order);

  const currentIndex = orderedVisible.findIndex((level) => level.id === levelId);

  if (currentIndex === -1) {
    return progress;
  }

  const next = orderedVisible[currentIndex + 1] ?? null;
  const completedIds = Array.from(new Set([...progress.completedIds, levelId]));
  const unlockedIds = Array.from(
    new Set(next ? [...progress.unlockedIds, next.id] : progress.unlockedIds)
  );

  return {
    ...progress,
    completedIds,
    unlockedIds,
    currentLevelId: next ? next.id : null
  };
}
