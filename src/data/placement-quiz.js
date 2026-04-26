export const placementQuizQuestions = [
  {
    id: "q1",
    prompt: "Choose the correct sentence.",
    options: ["I am Maria.", "I is Maria.", "I are Maria.", "I be Maria."],
    correctOption: 0,
    skill: "grammar"
  },
  {
    id: "q2",
    prompt: "What does 'book' mean?",
    options: ["Libro", "Mesa", "Puerta", "Ventana"],
    correctOption: 0,
    skill: "vocabulary"
  },
  {
    id: "q3",
    prompt: "Choose the correct answer: 'She ___ my friend.'",
    options: ["am", "is", "are", "be"],
    correctOption: 1,
    skill: "grammar"
  },
  {
    id: "q4",
    prompt: "What is the opposite of 'big'?",
    options: ["Fast", "Small", "Tall", "Late"],
    correctOption: 1,
    skill: "vocabulary"
  },
  {
    id: "q5",
    prompt: "Complete the sentence: 'I go to school ___ Monday.'",
    options: ["at", "in", "on", "for"],
    correctOption: 2,
    skill: "grammar"
  },
  {
    id: "q6",
    prompt: "Choose the correct question.",
    options: ["Where you live?", "Where do you live?", "Where lives you?", "Where are live you?"],
    correctOption: 1,
    skill: "grammar"
  },
  {
    id: "q7",
    prompt: "What does 'teacher' mean?",
    options: ["Estudiante", "Maestro", "Hermano", "Vecino"],
    correctOption: 1,
    skill: "vocabulary"
  },
  {
    id: "q8",
    prompt: "Choose the best answer: 'I have two ___.'",
    options: ["brother", "brothers", "brotheres", "brothes"],
    correctOption: 1,
    skill: "grammar"
  },
  {
    id: "q9",
    prompt: "Read the sentence: 'The boy is eating lunch.' What is the boy doing?",
    options: ["Sleeping", "Eating", "Running", "Reading"],
    correctOption: 1,
    skill: "reading"
  },
  {
    id: "q10",
    prompt: "Choose the correct word: 'I can ___ English a little.'",
    options: ["speak", "speaks", "speaking", "spoke"],
    correctOption: 0,
    skill: "grammar"
  },
  {
    id: "q11",
    prompt: "What does 'yesterday' mean?",
    options: ["Hoy", "Ayer", "Mañana", "Después"],
    correctOption: 1,
    skill: "vocabulary"
  },
  {
    id: "q12",
    prompt: "Choose the best answer: 'There ___ a pencil on the desk.'",
    options: ["are", "am", "is", "be"],
    correctOption: 2,
    skill: "grammar"
  },
  {
    id: "q13",
    prompt: "Which sentence is correct?",
    options: ["He don't like math.", "He doesn't like math.", "He not like math.", "He isn't like math."],
    correctOption: 1,
    skill: "grammar"
  },
  {
    id: "q14",
    prompt: "What does 'library' mean?",
    options: ["Biblioteca", "Cafetería", "Cancha", "Oficina"],
    correctOption: 0,
    skill: "vocabulary"
  },
  {
    id: "q15",
    prompt: "Read the sentence: 'Ana studied because she had a test.' Why did Ana study?",
    options: ["She was tired.", "She had a test.", "She was late.", "She was hungry."],
    correctOption: 1,
    skill: "reading"
  },
  {
    id: "q16",
    prompt: "Choose the correct answer: 'My parents ___ at work now.'",
    options: ["is", "am", "are", "be"],
    correctOption: 2,
    skill: "grammar"
  },
  {
    id: "q17",
    prompt: "What is the best response to 'How are you?'",
    options: ["Blue.", "Tomorrow.", "I am fine, thank you.", "At school."],
    correctOption: 2,
    skill: "conversation"
  },
  {
    id: "q18",
    prompt: "Choose the correct sentence.",
    options: ["She can sings well.", "She can sing well.", "She cans sing well.", "She singing well can."],
    correctOption: 1,
    skill: "grammar"
  },
  {
    id: "q19",
    prompt: "What does 'between' mean?",
    options: ["Encima de", "Debajo de", "Entre", "Detrás de"],
    correctOption: 2,
    skill: "vocabulary"
  },
  {
    id: "q20",
    prompt: "Choose the correct answer: 'If it rains, we will stay ___ home.'",
    options: ["at", "on", "for", "to"],
    correctOption: 0,
    skill: "grammar"
  },
  {
    id: "q21",
    prompt: "Read the sentence: 'The science class starts at 9:15.' When does science start?",
    options: ["8:15", "9:15", "9:50", "10:15"],
    correctOption: 1,
    skill: "reading"
  },
  {
    id: "q22",
    prompt: "Which word best completes the sentence? 'I was tired, ___ I finished my homework.'",
    options: ["but", "because", "or", "if"],
    correctOption: 0,
    skill: "grammar"
  },
  {
    id: "q23",
    prompt: "What does 'careful' mean?",
    options: ["Ruidoso", "Lento", "Cuidadoso", "Cansado"],
    correctOption: 2,
    skill: "vocabulary"
  },
  {
    id: "q24",
    prompt: "Choose the sentence with the best grammar.",
    options: ["Yesterday I go to the store.", "Yesterday I went to the store.", "Yesterday I goed to the store.", "Yesterday I going to the store."],
    correctOption: 1,
    skill: "grammar"
  },
  {
    id: "q25",
    prompt: "Read the sentence: 'Luis wants to improve his English so he can study nursing.' Why does Luis want better English?",
    options: ["To buy a car", "To travel tomorrow", "To study nursing", "To play soccer"],
    correctOption: 2,
    skill: "reading"
  }
];

export const placementBands = [
  {
    id: "starter",
    label: "Starter",
    minScore: 0,
    maxScore: 7,
    summary: "You need strong basics first, so Level 1 will focus on core words, simple sentences, and confidence."
  },
  {
    id: "growing",
    label: "Growing",
    minScore: 8,
    maxScore: 14,
    summary: "You already know some English, so Level 1 will move a little faster and use more short reading and speaking practice."
  },
  {
    id: "moving-up",
    label: "Moving Up",
    minScore: 15,
    maxScore: 20,
    summary: "You have a solid base, so Level 1 will emphasize clearer explanations, stronger writing, and independent responses."
  },
  {
    id: "strong-start",
    label: "Strong Start",
    minScore: 21,
    maxScore: 25,
    summary: "You are starting with good English control, but the app still begins at Level 1 so each level unlocks in order."
  }
];

export function getPlacementBand(score) {
  return (
    placementBands.find((band) => score >= band.minScore && score <= band.maxScore) ??
    placementBands[0]
  );
}
