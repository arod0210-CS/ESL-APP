export const researchSources = [
  {
    id: "wida-eld-framework",
    title: "WIDA ELD Standards Framework",
    url: "https://wida.wisc.edu/teach/standards/eld",
    whyItMatters: "Defines six proficiency levels and grade-cluster expectations."
  },
  {
    id: "wida-can-do",
    title: "WIDA Can Do Descriptors",
    url: "https://wida.wisc.edu/teach/can-do/descriptors",
    whyItMatters: "Shows what students can do by grade band and language level."
  },
  {
    id: "wida-screener",
    title: "WIDA Screener",
    url: "https://wida.wisc.edu/assess/screener",
    whyItMatters: "Supports intake with listening, speaking, reading, and writing scores."
  },
  {
    id: "wida-secondary-newcomers",
    title: "WIDA: Content, Language, and Literacy Learning for Secondary Newcomers",
    url: "https://wida.wisc.edu/resources/content-language-and-literacy-learning-secondary-newcomers",
    whyItMatters: "Supports grade-level content instruction for secondary newcomers."
  },
  {
    id: "doe-newcomer-toolkit",
    title: "U.S. Department of Education: Newcomer Toolkit",
    url: "https://www.ed.gov/teaching-and-administration/supporting-students/newcomer-toolkit",
    whyItMatters: "Outlines high-quality newcomer practices and schoolwide supports."
  },
  {
    id: "ies-secondary-toolkit",
    title: "IES Secondary Newcomer Toolkit",
    url: "https://ies.ed.gov/use-work/resource-library/resource/training-material/welcoming-registering-and-supporting-newcomer-students-toolkit-educators-immigrant-and-refugee",
    whyItMatters: "Adds intake, credit, placement, and graduation planning guidance for grades 6-12."
  },
  {
    id: "nces-el-data",
    title: "NCES: English Learners in Public Schools",
    url: "https://nces.ed.gov/programs/coe/indicator/cgf?cid=com-btb-sky-dis-us-blg-na-1023-200-na-na-na",
    whyItMatters: "Shows Spanish is the dominant home language among EL students nationally."
  }
];

export const researchSummary = [
  {
    id: "population",
    title: "Spanish-Speaking Learner Base",
    summary:
      "Spanish is the most commonly reported home language among U.S. English learners, so the first version focuses on Spanish-speaking students while keeping the learning environment English-first.",
    sourceIds: ["nces-el-data"]
  },
  {
    id: "grade-bands",
    title: "Separate 6-8 and 9-12 Paths",
    summary:
      "WIDA separates middle and high school grade clusters, so the app keeps two different academic language pathways instead of one generic sequence.",
    sourceIds: ["wida-eld-framework", "wida-can-do"]
  },
  {
    id: "placement",
    title: "Placement Needs Multiple Signals",
    summary:
      "Official newcomer guidance points to screener data, home-language survey results, prior schooling, home-language literacy, content knowledge, and interrupted formal education as important intake signals.",
    sourceIds: ["wida-screener", "ies-secondary-toolkit"]
  },
  {
    id: "instruction",
    title: "Rigorous Content, Not Simplified Schooling",
    summary:
      "High-quality newcomer programs keep grade-level content and literacy at the center while integrating language development, family support, and coherent pathways across grades.",
    sourceIds: ["doe-newcomer-toolkit", "wida-secondary-newcomers"]
  },
  {
    id: "high-school",
    title: "High School Requires Credit Planning",
    summary:
      "Secondary newcomer guidance adds credit review, graduation planning, and postsecondary pathway support in grades 9-12, so the app includes a teacher/admin credit-aware layer for high school.",
    sourceIds: ["ies-secondary-toolkit"]
  }
];

export const intakeDataFields = [
  "studentName",
  "ageGroup",
  "country",
  "learningGoal",
  "placementQuizAnswers"
];

export const policySummary = {
  lessonHints: "Minimal micro-hints only. Hints may guide attention to a pattern but must not reveal the answer.",
  quizHints: "Disabled.",
  testHints: "Disabled.",
  spanishSupport:
    "Spanish is used only for onboarding context, family clarity, and strategic accessibility. Lessons and assessments stay English-first."
};
