const levelBlueprints = [
  {
    id: "level-1",
    order: 1,
    title: "Level 1",
    subtitle: "Foundations",
    focus: "start understanding everyday English, classroom words, and short sentence patterns",
    masteryTarget: "understand key directions, answer simple questions, and build short complete sentences",
    theme: "everyday English and confidence",
    contexts: ["school life", "family", "daily routines"]
  },
  {
    id: "level-2",
    order: 2,
    title: "Level 2",
    subtitle: "Everyday Communication",
    focus: "speak more clearly about familiar topics and read short texts with less support",
    masteryTarget: "hold short conversations, describe ideas, and write connected sentences",
    theme: "communication and fluency",
    contexts: ["friends", "classes", "plans"]
  },
  {
    id: "level-3",
    order: 3,
    title: "Level 3",
    subtitle: "Academic Growth",
    focus: "move from daily English into stronger reading, explanation, and classroom writing",
    masteryTarget: "explain steps, compare ideas, and respond to short academic texts",
    theme: "reading and explanation",
    contexts: ["science", "history", "reading"]
  },
  {
    id: "level-4",
    order: 4,
    title: "Level 4",
    subtitle: "Confidence and Control",
    focus: "use English more independently in speaking, writing, and content learning",
    masteryTarget: "support answers with details, speak in longer phrases, and organize writing",
    theme: "independent performance",
    contexts: ["projects", "discussion", "evidence"]
  },
  {
    id: "level-5",
    order: 5,
    title: "Level 5",
    subtitle: "Independent English",
    focus: "prepare for lighter support through stronger academic language and self-expression",
    masteryTarget: "read, speak, and write with clear control across more complex tasks",
    theme: "advanced communication",
    contexts: ["analysis", "argument", "future goals"]
  }
];

const languageUses = ["Discuss", "Explain", "Recount"];

export const assessmentPolicy = {
  lessonHints: "minimal",
  quizHints: "none",
  testHints: "none",
  masteryThresholds: {
    lessonPractice: 0.8,
    quiz: 0.85,
    test: 0.9
  }
};

export const teacherFeatures = [
  {
    id: "placement-profile",
    title: "Placement Profile",
    description: "Use the 25-question quiz result to shape lesson pace and support without skipping locked levels."
  },
  {
    id: "progress-notes",
    title: "Progress Notes",
    description: "Track what the learner can already do before Level 2 unlocks."
  },
  {
    id: "family-share",
    title: "Family Share",
    description: "Explain placement and progress clearly for Spanish-speaking families without revealing test help."
  }
];

function toTitleCase(value) {
  return value
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function createLesson(level, lessonIndex, context) {
  const promptSets = [
    {
      title: "Speak the Pattern",
      objectives: [
        "Use English aloud before writing or testing.",
        "Practice a useful sentence pattern for a familiar situation."
      ],
      activities: [
        {
          prompt: `Listen and repeat one useful sentence pattern about ${context}.`,
          microHint: "Notice how the sentence starts before you change the last word."
        },
        {
          prompt: `Answer one short question about ${context} in your own English words.`,
          microHint: "Use a complete short sentence, not only one word."
        }
      ]
    },
    {
      title: "Read and Notice",
      objectives: [
        "Read a short text and find the main idea.",
        "Notice words and patterns that make meaning clearer."
      ],
      activities: [
        {
          prompt: `Read a short ${context} passage and highlight the main idea.`,
          microHint: "Look for the sentence that the details keep returning to."
        },
        {
          prompt: `Sort vocabulary from the passage into meaning groups before speaking about it.`,
          microHint: "Group words by what they describe, do, or compare."
        }
      ]
    },
    {
      title: "Write Your Own Answer",
      objectives: [
        "Write an English answer that fits the current level.",
        "Use clear meaning before perfect grammar."
      ],
      activities: [
        {
          prompt: `Write a short response explaining one idea from ${context}.`,
          microHint: "Use one connector such as because, so, or for example."
        },
        {
          prompt: "Read your response aloud and revise one sentence for clarity.",
          microHint: "Check whether every sentence points back to the main idea."
        }
      ]
    }
  ];

  const selected = promptSets[lessonIndex];

  return {
    id: `${level.id}-lesson-${lessonIndex + 1}`,
    title: `${selected.title}: ${toTitleCase(context)}`,
    hintPolicy: "minimal",
    objectives: selected.objectives,
    activities: selected.activities,
    languageUse: languageUses[lessonIndex % languageUses.length]
  };
}

function createAssessment(level, type, context) {
  const independentRules = [
    "No hints are shown.",
    "No answer elimination prompts are shown.",
    "Students answer independently."
  ];

  const quizItems = [
    {
      prompt: `Read a short ${context} text and choose the best answer.`,
      skill: "reading"
    },
    {
      prompt: `Write one accurate sentence using this level's target words.`,
      skill: "writing"
    },
    {
      prompt: "Listen and respond in English without support.",
      skill: "listening/speaking"
    }
  ];

  const testItems = [
    {
      prompt: `Read a longer ${context} passage and explain the key idea in English.`,
      skill: "reading"
    },
    {
      prompt: `Write an organized response using the language expected for ${level.title}.`,
      skill: "writing"
    },
    {
      prompt: "Explain your thinking orally in English using complete ideas and content vocabulary.",
      skill: "speaking"
    }
  ];

  return {
    id: `${level.id}-${type}`,
    type,
    title: `${level.title} ${type === "quiz" ? "Checkpoint Quiz" : "Independent Test"}`,
    hintPolicy: "none",
    rules: independentRules,
    items: type === "quiz" ? quizItems : testItems
  };
}

function createLevel(levelBlueprint) {
  return {
    id: levelBlueprint.id,
    order: levelBlueprint.order,
    title: levelBlueprint.title,
    subtitle: levelBlueprint.subtitle,
    focus: levelBlueprint.focus,
    masteryTarget: levelBlueprint.masteryTarget,
    theme: levelBlueprint.theme,
    prerequisiteLevelId: null,
    nextLevelId: null,
    skillTargets: [
      `Listening and speaking around ${levelBlueprint.contexts[0]}`,
      `Reading around ${levelBlueprint.contexts[1]}`,
      `Writing around ${levelBlueprint.contexts[2]}`,
      "Vocabulary and grammar in context"
    ],
    lessons: [
      createLesson(levelBlueprint, 0, levelBlueprint.contexts[0]),
      createLesson(levelBlueprint, 1, levelBlueprint.contexts[1]),
      createLesson(levelBlueprint, 2, levelBlueprint.contexts[2])
    ],
    assessments: {
      quiz: createAssessment(levelBlueprint, "quiz", levelBlueprint.contexts[0]),
      test: createAssessment(levelBlueprint, "test", levelBlueprint.contexts[1])
    }
  };
}

export function buildCurriculum() {
  const levels = levelBlueprints.map(createLevel);

  levels.forEach((level, index) => {
    level.prerequisiteLevelId = levels[index - 1]?.id ?? null;
    level.nextLevelId = levels[index + 1]?.id ?? null;
  });

  return { levels };
}

export function buildDemoProfile() {
  return {
    studentName: "Marisol",
    ageGroup: "14-16",
    country: "Mexico",
    learningGoal: "school-success",
    answers: [0, 0, 1, 1, 2, 1, 1, 1, 1, 0, 1, 2, 1, 0, 1, 2, 2, 1, 2, 0, 1, 0, 2, 1, 2]
  };
}
