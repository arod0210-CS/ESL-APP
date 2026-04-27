export const placementQuizQuestions = [
  {
    id: "p1",
    skill: "Vocabulary",
    difficulty: "Starter",
    prompt: "Choose the best meaning of the word 'receipt'.",
    options: ["A paper that shows what you bought", "A train ticket", "A school report", "A medicine bottle"],
    correctOption: 0,
    explanation: "A receipt is the paper record you get after you pay for something."
  },
  {
    id: "p2",
    skill: "Grammar",
    difficulty: "Starter",
    prompt: "Complete the sentence: 'She ___ at the hospital.'",
    options: ["work", "works", "working", "worked"],
    correctOption: 1,
    explanation: "Use works with she in the simple present."
  },
  {
    id: "p3",
    skill: "Sentence building",
    difficulty: "Starter",
    prompt: "Choose the best sentence.",
    options: ["I need to call my doctor today.", "I need call my doctor today.", "Need to I call my doctor today.", "I needing to call my doctor today."],
    correctOption: 0,
    explanation: "Need to + base verb is the correct pattern."
  },
  {
    id: "p4",
    skill: "Reading comprehension",
    difficulty: "Starter",
    prompt: "Read: 'The class starts at 6:15, so Marta leaves work at 5:30.' Why does Marta leave work at 5:30?",
    options: ["She wants dinner.", "Her class starts at 6:15.", "She missed the bus.", "She works at school."],
    correctOption: 1,
    explanation: "The sentence says she leaves work because her class starts at 6:15."
  },
  {
    id: "p5",
    skill: "Sentence correction",
    difficulty: "Starter",
    prompt: "Correct the sentence: 'They is ready for the meeting.'",
    options: ["They ready for the meeting.", "They are ready for the meeting.", "They am ready for the meeting.", "They be ready for the meeting."],
    correctOption: 1,
    explanation: "Use are with they."
  },
  {
    id: "p6",
    skill: "Vocabulary",
    difficulty: "Building",
    prompt: "Which word best completes the sentence? 'Please wait in the ___ until the nurse calls your name.'",
    options: ["waiting room", "traffic light", "department store", "classmate"],
    correctOption: 0,
    explanation: "A waiting room is the place where patients wait before an appointment."
  },
  {
    id: "p7",
    skill: "Grammar",
    difficulty: "Building",
    prompt: "Choose the best sentence about yesterday.",
    options: ["I go to the store after work.", "I went to the store after work.", "I gone to the store after work.", "I going to the store after work."],
    correctOption: 1,
    explanation: "Went is the correct past form of go."
  },
  {
    id: "p8",
    skill: "Sentence building",
    difficulty: "Building",
    prompt: "Choose the best question for a phone call.",
    options: ["Did you receive my message?", "You received my message?", "Receive my message you?", "Did received my message?"],
    correctOption: 0,
    explanation: "Did + subject + base verb is the correct past question form."
  },
  {
    id: "p9",
    skill: "Reading comprehension",
    difficulty: "Building",
    prompt: "Read: 'Luis missed the first train, but he still arrived on time because the next train was express.' Why did Luis still arrive on time?",
    options: ["He drove to work.", "The next train was express.", "The meeting was canceled.", "He left work early."],
    correctOption: 1,
    explanation: "The sentence says the next train was express, so it helped him arrive on time."
  },
  {
    id: "p10",
    skill: "Sentence correction",
    difficulty: "Building",
    prompt: "Choose the correction: 'She didn't finished the report.'",
    options: ["She didn't finish the report.", "She didn't finishing the report.", "She didn't finishes the report.", "She not finish the report."],
    correctOption: 0,
    explanation: "After didn't, use the base verb finish."
  },
  {
    id: "p11",
    skill: "Vocabulary",
    difficulty: "Strong",
    prompt: "Which word is closest in meaning to 'reliable' in a workplace context?",
    options: ["Late", "Dependable", "Unclear", "Temporary"],
    correctOption: 1,
    explanation: "Reliable means dependable or consistently trustworthy."
  },
  {
    id: "p12",
    skill: "Grammar",
    difficulty: "Strong",
    prompt: "Complete the sentence: 'If the customer calls again, I ___ the supervisor immediately.'",
    options: ["told", "tell", "will tell", "am telling yesterday"],
    correctOption: 2,
    explanation: "In a first conditional, use will + base verb in the result clause."
  },
  {
    id: "p13",
    skill: "Sentence building",
    difficulty: "Strong",
    prompt: "Choose the strongest professional sentence.",
    options: [
      "I would recommend checking the final numbers before we send the report.",
      "I recommend check the final numbers before send the report.",
      "Recommend the final numbers before we send the report.",
      "I would recommended checking final numbers before send."
    ],
    correctOption: 0,
    explanation: "This sentence is grammatically correct and sounds professional."
  },
  {
    id: "p14",
    skill: "Reading comprehension",
    difficulty: "Strong",
    prompt: "Read: 'Although the workshop was useful, several participants said the final section moved too quickly.' What concern did participants mention?",
    options: ["The workshop started late.", "The final section moved too quickly.", "The trainer canceled the workshop.", "The topic was too basic."],
    correctOption: 1,
    explanation: "The sentence directly states that the final section moved too quickly."
  },
  {
    id: "p15",
    skill: "Sentence correction",
    difficulty: "Strong",
    prompt: "Choose the best correction: 'If he will arrive early, we start the interview at once.'",
    options: [
      "If he arrives early, we will start the interview at once.",
      "If he will arrive early, we will start the interview at once.",
      "If he arrive early, we start the interview at once.",
      "If arrives he early, we will start the interview at once."
    ],
    correctOption: 0,
    explanation: "Use present in the if clause and will in the result clause."
  }
];

export const placementBands = [
  {
    id: "beginner",
    label: "Beginner",
    minScore: 0,
    maxScore: 5,
    summary:
      "Start with clear foundations, everyday vocabulary, and short real-life sentences before moving into longer explanations."
  },
  {
    id: "intermediate",
    label: "Intermediate",
    minScore: 6,
    maxScore: 10,
    summary:
      "Build stronger control with past and future English, more accurate questions, and practical conversations for work and daily life."
  },
  {
    id: "advanced",
    label: "Advanced",
    minScore: 11,
    maxScore: 15,
    summary:
      "Refine professional communication, complex sentence control, reading comprehension, and confident explanations."
  }
];

export function getPlacementBand(score) {
  return placementBands.find((band) => score >= band.minScore && score <= band.maxScore) || placementBands[0];
}
