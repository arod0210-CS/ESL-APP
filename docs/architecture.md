# Architecture Notes

## Goal

Build a practical ESL app foundation for Spanish-speaking students in grades `6-12` with:

- sequential grade-based unlocks
- research-informed placement
- English-first lessons
- minimal lesson hints only
- no hints in quizzes or tests

## App structure

### Frontend

- `public/index.html`
- `public/styles.css`
- `public/app.js`

The frontend is a lightweight dashboard that covers:

1. research summary
2. placement form
3. grade path and unlock states
4. lesson, quiz, and test examples
5. teacher/admin planning view

### Backend

- `src/server.js`
- `src/data/research.js`
- `src/data/curriculum.js`
- `src/services/placement-service.js`
- `src/services/progression-service.js`

The backend uses only Node built-ins and exposes:

- `GET /api/health`
- `GET /api/bootstrap`
- `POST /api/placement`

## Core product rules

### Progression

- Each level has one prerequisite.
- The next level unlocks only after the current level is completed.
- Placement can auto-credit earlier stages in the same starting grade.
- Middle school and high school run as separate grade-band paths.

### Hint policy

- `lesson` items can have `hintPolicy = minimal`
- `quiz` items always use `hintPolicy = none`
- `test` items always use `hintPolicy = none`

The frontend does not render hint controls for quizzes or tests.

## Data model

### StudentProfile

```ts
type StudentProfile = {
  studentName: string;
  grade: number;
  homeLanguage: "Spanish";
  yearsInUs: number;
  widaComposite: number;
  homeLiteracy: "beginning" | "developing" | "strong";
  interruptedFormalEducation: boolean;
};
```

### PlacementSnapshot

```ts
type PlacementSnapshot = {
  gradeBandId: "middle-school" | "high-school";
  stageId: string;
  startingLevelId: string;
  visibleGrades: number[];
  autoCreditedLevelIds: string[];
  notes: string[];
};
```

### Level

```ts
type Level = {
  id: string;
  grade: number;
  gradeBandId: string;
  stageId: string;
  sequence: number;
  prerequisiteLevelId: string | null;
  nextLevelId: string | null;
  title: string;
  focus: string;
  skillTargets: string[];
  lessons: Lesson[];
  assessments: {
    quiz: Assessment;
    test: Assessment;
  };
};
```

### Lesson

```ts
type Lesson = {
  id: string;
  title: string;
  hintPolicy: "minimal";
  objectives: string[];
  activities: {
    prompt: string;
    microHint?: string;
  }[];
};
```

### Assessment

```ts
type Assessment = {
  id: string;
  type: "quiz" | "test";
  hintPolicy: "none";
  rules: string[];
  items: {
    prompt: string;
    skill: string;
  }[];
};
```

### ProgressRecord

```ts
type ProgressRecord = {
  currentLevelId: string | null;
  unlockedIds: string[];
  completedIds: string[];
  creditedIds: string[];
};
```

## Why this structure fits the research

- WIDA separates `6-8` and `9-12`, so the app does too.
- Secondary newcomer guidance stresses home-language literacy, content knowledge, and prior schooling, so placement stores them.
- High school guidance stresses credits and graduation planning, so the data model leaves room for teacher/admin credit planning.
- High-quality programs keep rigorous content and coherent pathways, so the curriculum is sequential and content-aware instead of survival English only.
