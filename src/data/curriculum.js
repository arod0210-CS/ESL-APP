function createQuestion(id, prompt, options, correctIndex, feedback, skill) {
  return {
    id,
    prompt,
    options,
    correctIndex,
    feedback,
    skill
  };
}

function createModule({
  id,
  type,
  title,
  duration,
  focus,
  explanation,
  examples,
  guidedPractice,
  userPractice,
  miniQuiz,
  sessionTest,
  practicalSituations
}) {
  return {
    id,
    type,
    title,
    duration,
    focus,
    explanation,
    examples,
    guidedPractice,
    userPractice,
    practicalSituations,
    miniQuiz: {
      title: "Mini quiz",
      passScore: 80,
      questions: miniQuiz
    },
    sessionTest: {
      title: "End-of-session test",
      passScore: 70,
      questions: sessionTest
    }
  };
}

const beginnerModules = [
  createModule({
    id: "beginner-lesson-1",
    type: "lesson",
    title: "Pronouns, be, and clear basic sentences",
    duration: "5-8 minutes",
    focus: "Build short English sentences that sound natural in class, at work, and at home.",
    explanation:
      "English sentences usually need a subject and a verb. Start with pronouns such as I, you, he, she, we, and they, then choose the correct form of be or a simple action verb.",
    examples: [
      "I am ready for class.",
      "She works in the office on Mondays.",
      "They are tired after work."
    ],
    guidedPractice: [
      {
        prompt: "Complete the sentence: We ___ early every day.",
        answer: "study",
        coaching: "Use the base verb after we."
      },
      {
        prompt: "Choose the correct form: He ___ my manager.",
        answer: "is",
        coaching: "Use is with he, she, and it."
      }
    ],
    userPractice: [
      {
        prompt: "Write one sentence about your daily routine with I + a verb.",
        selfCheck: "Does your sentence have a subject, a verb, and a clear detail?"
      },
      {
        prompt: "Write one sentence describing another person with he, she, or they.",
        selfCheck: "Did you choose the right form of be or a simple verb?"
      }
    ],
    practicalSituations: ["school introduction", "work introduction", "daily routine"],
    miniQuiz: [
      createQuestion(
        "b1-mq1",
        "Choose the correct sentence.",
        ["She is on time.", "She are on time.", "She am on time.", "She be on time."],
        0,
        "Use is with she.",
        "grammar"
      ),
      createQuestion(
        "b1-mq2",
        "Which sentence sounds natural?",
        ["I work at home on Fridays.", "I working at home on Fridays.", "I works at home on Fridays.", "I am work at home on Fridays."],
        0,
        "After I, use the base verb in a simple present sentence.",
        "sentence building"
      ),
      createQuestion(
        "b1-mq3",
        "Choose the best pronoun: Maria and Luis are late. ___ are on the bus.",
        ["He", "She", "They", "It"],
        2,
        "Use they for two or more people.",
        "pronouns"
      ),
      createQuestion(
        "b1-mq4",
        "Which answer fits? 'How are you today?'",
        ["At school.", "I am fine, thank you.", "Two o'clock.", "Teacher."],
        1,
        "This answer responds directly to a basic greeting.",
        "conversation"
      ),
      createQuestion(
        "b1-mq5",
        "Correct the sentence: 'He are tired.'",
        ["He tired.", "He is tired.", "He am tired.", "He be tired."],
        1,
        "He takes is.",
        "sentence correction"
      )
    ],
    sessionTest: [
      createQuestion(
        "b1-st1",
        "Complete the sentence: I ___ a student in the evening program.",
        ["am", "is", "are", "be"],
        0,
        "Use am with I.",
        "grammar"
      ),
      createQuestion(
        "b1-st2",
        "Choose the best sentence for a work introduction.",
        ["I am Carlos. I work in shipping.", "I Carlos work shipping.", "I am Carlos. Work in shipping.", "Carlos am in shipping."],
        0,
        "This sentence has a clear subject and verb in both parts.",
        "work English"
      ),
      createQuestion(
        "b1-st3",
        "Which sentence is correct?",
        ["They is early.", "They are early.", "They am early.", "They be early."],
        1,
        "They takes are.",
        "grammar"
      ),
      createQuestion(
        "b1-st4",
        "Choose the best question.",
        ["Where you work?", "Where do you work?", "Where are work you?", "Where working you?"],
        1,
        "Use do to form a simple present question with you.",
        "questions"
      ),
      createQuestion(
        "b1-st5",
        "Pick the best sentence for school.",
        ["We study English after dinner.", "We studies English after dinner.", "We are study English after dinner.", "We studying English after dinner."],
        0,
        "Use the base verb after we in simple present.",
        "sentence building"
      )
    ]
  }),
  createModule({
    id: "beginner-lesson-2",
    type: "lesson",
    title: "Numbers, time, daily routines, and common phrases",
    duration: "6-9 minutes",
    focus: "Talk about schedules, everyday habits, and simple needs in real situations.",
    explanation:
      "Beginners need language for time, routines, and common requests. Use numbers, clock time, and routine verbs to talk about work, school, appointments, and home life.",
    examples: [
      "My class starts at 7:30.",
      "I eat breakfast before work.",
      "Can you help me, please?"
    ],
    guidedPractice: [
      {
        prompt: "Complete the schedule sentence: The meeting starts ___ 9:15.",
        answer: "at",
        coaching: "Use at with clock time."
      },
      {
        prompt: "Choose a routine verb: I ___ dinner at 6:00.",
        answer: "eat",
        coaching: "Use the action that matches a meal."
      }
    ],
    userPractice: [
      {
        prompt: "Write two sentences about your morning routine.",
        selfCheck: "Did you include a time or an order word such as first, then, or after that?"
      },
      {
        prompt: "Write a polite request for help in English.",
        selfCheck: "Does it sound respectful and clear?"
      }
    ],
    practicalSituations: ["doctor appointment", "class schedule", "store request"],
    miniQuiz: [
      createQuestion(
        "b2-mq1",
        "Choose the best sentence about time.",
        ["The bus comes at 8:10.", "The bus comes on 8:10.", "The bus comes in 8:10.", "The bus comes for 8:10."],
        0,
        "Use at for exact clock time.",
        "time"
      ),
      createQuestion(
        "b2-mq2",
        "Which phrase is the most polite in a store?",
        ["Give me water.", "I want this now.", "Can I have a bottle of water, please?", "Water there."],
        2,
        "This is clear, polite, and complete.",
        "common phrases"
      ),
      createQuestion(
        "b2-mq3",
        "Choose the correct sentence.",
        ["I wake up at six every day.", "I wake at six every day up.", "Wake up I at six every day.", "I waking up at six every day."],
        0,
        "This sentence uses correct word order and verb form.",
        "daily routines"
      ),
      createQuestion(
        "b2-mq4",
        "What time does lunch start?",
        ["At 12:30.", "Tomorrow.", "In the office.", "Yes, I do."],
        0,
        "The question asks for a specific time.",
        "conversation"
      ),
      createQuestion(
        "b2-mq5",
        "Correct the sentence: 'My class start at 8.'",
        ["My class starts at 8.", "My class starting at 8.", "My class is start at 8.", "My class start on 8."],
        0,
        "A singular subject takes starts in simple present.",
        "sentence correction"
      )
    ],
    sessionTest: [
      createQuestion(
        "b2-st1",
        "Choose the sentence that fits a doctor visit.",
        ["My appointment is at 2:00.", "My appointment is in 2:00.", "My appointment at 2:00 is.", "Appointment is my 2:00."],
        0,
        "Use at for exact time and keep the sentence order clear.",
        "doctor"
      ),
      createQuestion(
        "b2-st2",
        "Which answer fits the question: 'What do you do after work?'",
        ["At 5:00.", "I go home and cook dinner.", "Tuesday.", "In the office."],
        1,
        "The answer needs an action after work.",
        "daily conversation"
      ),
      createQuestion(
        "b2-st3",
        "Choose the best sentence.",
        ["She studies at night.", "She study at night.", "She studying at night.", "She do study at night."],
        0,
        "She takes the verb with -s in simple present.",
        "grammar"
      ),
      createQuestion(
        "b2-st4",
        "Choose the best request on the phone.",
        ["You repeat?", "Repeat now.", "Could you say that again, please?", "Again say."],
        2,
        "This request is polite and natural.",
        "phone call"
      ),
      createQuestion(
        "b2-st5",
        "Which sentence is correct?",
        ["We have break at noon.", "We have a break at noon.", "We are have a break at noon.", "We have break in noon."],
        1,
        "Use the article a before break here.",
        "sentence building"
      )
    ]
  }),
  createModule({
    id: "beginner-practice-1",
    type: "practice",
    title: "Practice lab: everyday survival English",
    duration: "7-10 minutes",
    focus: "Review beginner English in realistic situations with repetition and active recall.",
    explanation:
      "Practice classes help you reuse earlier ideas. This lab brings back pronouns, time, routine verbs, and polite requests in school, store, and doctor situations.",
    examples: [
      "Excuse me, where is room 204?",
      "I need to buy a notebook and a pen.",
      "My appointment is at 3:15 this afternoon."
    ],
    guidedPractice: [
      {
        prompt: "Say the full sentence: notebook / need / I / a",
        answer: "I need a notebook.",
        coaching: "Put the subject first, then the verb, then the object."
      },
      {
        prompt: "Finish the request: 'Could you ___ me, please?'",
        answer: "help",
        coaching: "Use a base verb after could you."
      }
    ],
    userPractice: [
      {
        prompt: "Write one sentence asking for help at school or work.",
        selfCheck: "Did you use please or another polite phrase?"
      },
      {
        prompt: "Write one sentence about a doctor, store, or class appointment with a time.",
        selfCheck: "Did you use at before the time?"
      }
    ],
    practicalSituations: ["school office", "store", "doctor visit"],
    miniQuiz: [
      createQuestion(
        "bp-mq1",
        "Choose the best sentence for a school office.",
        ["I need help with my schedule.", "Need help schedule.", "I helping schedule.", "Schedule help need."],
        0,
        "This sentence is complete and natural.",
        "school"
      ),
      createQuestion(
        "bp-mq2",
        "Which sentence is polite in a store?",
        ["Where milk?", "Can you show me the milk, please?", "Show milk now.", "Milk tell me."],
        1,
        "This sentence is polite and clear.",
        "store"
      ),
      createQuestion(
        "bp-mq3",
        "Choose the correct sentence.",
        ["My appointment is at 4:45.", "My appointment is on 4:45.", "My appointment at 4:45 is.", "My appointment 4:45 at is."],
        0,
        "Use at for exact time.",
        "doctor"
      ),
      createQuestion(
        "bp-mq4",
        "What is the best response to 'Can I help you?'",
        ["At five.", "Yes, I need a form.", "Teacher.", "Tomorrow."],
        1,
        "This answer matches the offer of help.",
        "conversation"
      ),
      createQuestion(
        "bp-mq5",
        "Correct the sentence: 'She need help.'",
        ["She needs help.", "She needing help.", "She need helps.", "She is need help."],
        0,
        "She takes the verb with -s in simple present.",
        "sentence correction"
      )
    ],
    sessionTest: [
      createQuestion(
        "bp-st1",
        "Choose the best sentence for a phone call.",
        ["This is Ana from the clinic.", "Ana from clinic this.", "I clinic Ana.", "This Ana clinic from."],
        0,
        "This is how speakers often identify themselves on the phone.",
        "phone call"
      ),
      createQuestion(
        "bp-st2",
        "Which sentence asks for clarification?",
        ["I do not understand. Could you repeat that, please?", "Repeat.", "You say again.", "Again now."],
        0,
        "This is polite and clear.",
        "conversation"
      ),
      createQuestion(
        "bp-st3",
        "Choose the correct sentence.",
        ["We start work at nine.", "We start work on nine.", "We starting work at nine.", "We are start work at nine."],
        0,
        "Use at with time and the base verb after we.",
        "work"
      ),
      createQuestion(
        "bp-st4",
        "Which sentence is correct?",
        ["They are in room 12.", "They is in room 12.", "They am in room 12.", "They be in room 12."],
        0,
        "They takes are.",
        "grammar"
      ),
      createQuestion(
        "bp-st5",
        "Choose the best sentence for a routine.",
        ["I usually study after dinner.", "Usually I study after dinner am.", "I study usually after dinner do.", "I after dinner usually study am."],
        0,
        "This sentence has clear word order and a useful adverb.",
        "daily routines"
      )
    ]
  })
];

const intermediateModules = [
  createModule({
    id: "intermediate-lesson-1",
    type: "lesson",
    title: "Past tense and sentence correction",
    duration: "6-9 minutes",
    focus: "Talk about finished actions clearly and fix common tense mistakes.",
    explanation:
      "Intermediate learners need to explain what happened and correct their own writing. Use regular and common irregular past tense forms to describe work, school, and daily events.",
    examples: [
      "I finished the report before lunch.",
      "She went to the doctor after class.",
      "We did not understand the first question."
    ],
    guidedPractice: [
      {
        prompt: "Correct the verb: Yesterday they ___ the bus late. (miss)",
        answer: "missed",
        coaching: "Use the past form for a finished event yesterday."
      },
      {
        prompt: "Fix the sentence: 'He go to work early yesterday.'",
        answer: "He went to work early yesterday.",
        coaching: "Go changes to went in the past."
      }
    ],
    userPractice: [
      {
        prompt: "Write two sentences about what you did yesterday.",
        selfCheck: "Did you use clear past tense verbs?"
      },
      {
        prompt: "Correct one sentence you often say incorrectly in English.",
        selfCheck: "Can you explain why your corrected version is better?"
      }
    ],
    practicalSituations: ["school report", "missed bus", "doctor visit"],
    miniQuiz: [
      createQuestion(
        "i1-mq1",
        "Choose the correct sentence.",
        ["We went home early.", "We go home early yesterday.", "We gone home early.", "We going home early."],
        0,
        "Went is the correct past form of go.",
        "past tense"
      ),
      createQuestion(
        "i1-mq2",
        "Correct the sentence: 'She didn't went to class.'",
        ["She didn't go to class.", "She didn't goes to class.", "She not went to class.", "She didn't gone to class."],
        0,
        "After didn't, use the base verb.",
        "sentence correction"
      ),
      createQuestion(
        "i1-mq3",
        "Choose the best answer: 'Why were you late?'",
        ["Because I missed the train.", "At eight o'clock.", "To the station.", "Next week."],
        0,
        "The answer explains the reason.",
        "conversation"
      ),
      createQuestion(
        "i1-mq4",
        "Which sentence is correct?",
        ["He studied for the test last night.", "He study for the test last night.", "He was study for the test last night.", "He studies for the test last night."],
        0,
        "Studied is the correct past form.",
        "grammar"
      ),
      createQuestion(
        "i1-mq5",
        "Choose the corrected sentence.",
        ["Yesterday I buyed groceries.", "Yesterday I bought groceries.", "Yesterday I buying groceries.", "Yesterday I buys groceries."],
        1,
        "Bought is the irregular past form of buy.",
        "sentence correction"
      )
    ],
    sessionTest: [
      createQuestion(
        "i1-st1",
        "Choose the best sentence for a work update.",
        ["I finished the task this morning.", "I finish the task this morning.", "I finishing the task this morning.", "I finished the task tomorrow."],
        0,
        "Finished matches a completed action in the morning.",
        "work"
      ),
      createQuestion(
        "i1-st2",
        "What is the best correction? 'They didn't saw the email.'",
        ["They didn't see the email.", "They didn't seen the email.", "They no saw the email.", "They didn't sees the email."],
        0,
        "After didn't, use the base form see.",
        "sentence correction"
      ),
      createQuestion(
        "i1-st3",
        "Choose the correct sentence.",
        ["We were tired because we worked late.", "We tired because we worked late.", "We were tired because we work late.", "We were tired because worked late."],
        0,
        "Both parts need the correct tense and subject.",
        "complex meaning"
      ),
      createQuestion(
        "i1-st4",
        "Which sentence best answers a teacher's question about homework?",
        ["I completed it last night after dinner.", "Homework after dinner.", "I am complete it last night.", "Last night complete."],
        0,
        "This answer is complete and specific.",
        "school"
      ),
      createQuestion(
        "i1-st5",
        "Choose the best sentence.",
        ["My friend called me after work.", "My friend call me after work.", "My friend calling me after work.", "My friend did called me after work."],
        0,
        "Called is the correct past form here.",
        "phone call"
      )
    ]
  }),
  createModule({
    id: "intermediate-lesson-2",
    type: "lesson",
    title: "Future plans, questions, and practical conversations",
    duration: "6-9 minutes",
    focus: "Use future English and better questions in work, shopping, and travel situations.",
    explanation:
      "Intermediate speakers need to make plans, ask follow-up questions, and solve everyday problems. Use will, going to, and clear information questions to keep a conversation moving.",
    examples: [
      "I am going to call the customer after lunch.",
      "Will you need a receipt?",
      "What time will the train leave?"
    ],
    guidedPractice: [
      {
        prompt: "Complete the question: 'When ___ the store close?'",
        answer: "does",
        coaching: "Use does to ask about store hours in the present."
      },
      {
        prompt: "Choose the best future sentence: tomorrow / we / meet / client",
        answer: "We are going to meet the client tomorrow.",
        coaching: "Use a future pattern and keep time expressions at the end."
      }
    ],
    userPractice: [
      {
        prompt: "Write one question you might ask while traveling.",
        selfCheck: "Does the question use the right helping verb?"
      },
      {
        prompt: "Write one future plan about school, work, or family.",
        selfCheck: "Did you use will or going to correctly?"
      }
    ],
    practicalSituations: ["shopping", "travel", "work conversation"],
    miniQuiz: [
      createQuestion(
        "i2-mq1",
        "Choose the best travel question.",
        ["Where the bus leaves?", "Where does the bus leave?", "Where leave the bus?", "Where the bus is leave?"],
        1,
        "Use does + base verb for this question.",
        "questions"
      ),
      createQuestion(
        "i2-mq2",
        "Which sentence shows a future plan?",
        ["I am going to study tonight.", "I studied tonight.", "I study yesterday.", "I am studied tonight."],
        0,
        "Going to shows a planned future action.",
        "future tense"
      ),
      createQuestion(
        "i2-mq3",
        "Choose the best sentence in a store.",
        ["Will you pay with cash or card?", "You will pay cash or card?", "Pay with cash or card will you?", "Cash or card you pay will?"],
        0,
        "This is the clearest and most natural question.",
        "shopping"
      ),
      createQuestion(
        "i2-mq4",
        "Correct the sentence: 'I will to call you later.'",
        ["I will call you later.", "I will calling you later.", "I will called you later.", "I going call you later."],
        0,
        "Use will + base verb.",
        "sentence correction"
      ),
      createQuestion(
        "i2-mq5",
        "Which answer fits? 'What are you going to do after class?'",
        ["I am going to review my notes.", "At 7:00.", "In the library yesterday.", "Because the teacher asked."],
        0,
        "The question asks about a future plan.",
        "conversation"
      )
    ],
    sessionTest: [
      createQuestion(
        "i2-st1",
        "Choose the best work sentence.",
        ["I will send the email before noon.", "I will to send the email before noon.", "I sending the email before noon will.", "I send the email before noon yesterday."],
        0,
        "Will + base verb is correct for a future promise.",
        "work"
      ),
      createQuestion(
        "i2-st2",
        "What is the best travel question?",
        ["How much does the ticket cost?", "How much the ticket cost?", "How much cost the ticket does?", "How much is cost the ticket?"],
        0,
        "This question uses does correctly.",
        "travel"
      ),
      createQuestion(
        "i2-st3",
        "Choose the best response in a shopping conversation.",
        ["I am looking for black shoes in size 8.", "Looking shoes size 8.", "I look black shoes yesterday.", "Black shoes maybe."],
        0,
        "This answer is complete and useful.",
        "shopping"
      ),
      createQuestion(
        "i2-st4",
        "Correct the sentence: 'Where you are going tomorrow?'",
        ["Where are you going tomorrow?", "Where you going are tomorrow?", "Where going tomorrow are you?", "Where you are go tomorrow?"],
        0,
        "Use are you going for this future question.",
        "questions"
      ),
      createQuestion(
        "i2-st5",
        "Choose the sentence with the best meaning.",
        ["If the train is late, I will call the office.", "If the train late, I call office.", "If the train is late, I called the office tomorrow.", "If train late, will office."],
        0,
        "This sentence is clear and grammatically correct.",
        "problem solving"
      )
    ]
  }),
  createModule({
    id: "intermediate-practice-1",
    type: "practice",
    title: "Practice lab: work, travel, and correction drills",
    duration: "7-10 minutes",
    focus: "Recycle past, future, questions, and corrections in realistic conversations.",
    explanation:
      "This practice lab brings older concepts back in later tasks. Review past tense, future planning, question forms, and sentence correction through common adult situations.",
    examples: [
      "I missed the meeting, so I will send a follow-up note.",
      "What time does the store open on Sundays?",
      "She did not receive the message yesterday."
    ],
    guidedPractice: [
      {
        prompt: "Correct the sentence: 'He don't work on Fridays.'",
        answer: "He doesn't work on Fridays.",
        coaching: "Use doesn't with he in simple present."
      },
      {
        prompt: "Build a future sentence with: next week / interview / have / I",
        answer: "I have an interview next week.",
        coaching: "Use a clear subject-verb-object order."
      }
    ],
    userPractice: [
      {
        prompt: "Write one past tense sentence and one future sentence about work or study.",
        selfCheck: "Did you change the verb form correctly in each sentence?"
      },
      {
        prompt: "Write one useful question for travel or shopping.",
        selfCheck: "Would a real person understand and answer it easily?"
      }
    ],
    practicalSituations: ["job interview", "shopping trip", "phone follow-up"],
    miniQuiz: [
      createQuestion(
        "ip-mq1",
        "Choose the corrected sentence.",
        ["She doesn't need more time.", "She don't need more time.", "She doesn't needs more time.", "She not need more time."],
        0,
        "Use doesn't + base verb with she.",
        "sentence correction"
      ),
      createQuestion(
        "ip-mq2",
        "Which question is best for a phone follow-up?",
        ["Did you receive my message?", "You received my message?", "Receive my message you?", "Did received my message?"],
        0,
        "This is the most natural and correct question.",
        "phone call"
      ),
      createQuestion(
        "ip-mq3",
        "Choose the best sentence for a job interview.",
        ["I worked in customer service for two years.", "I work in customer service for two years yesterday.", "I worked customer service two years am.", "Customer service worked I two years."],
        0,
        "This gives a clear past work experience statement.",
        "job interview"
      ),
      createQuestion(
        "ip-mq4",
        "Which sentence shows a future action?",
        ["I will confirm the reservation tonight.", "I confirmed the reservation tonight yesterday.", "I am confirm the reservation tonight.", "I confirming the reservation last week."],
        0,
        "Will confirm shows a future action.",
        "future tense"
      ),
      createQuestion(
        "ip-mq5",
        "Choose the best answer: 'Why did you cancel the trip?'",
        ["Because my flight changed.", "At the airport.", "Next month.", "The ticket counter."],
        0,
        "This answer explains the reason clearly.",
        "conversation"
      )
    ],
    sessionTest: [
      createQuestion(
        "ip-st1",
        "Choose the best correction: 'When the meeting will start?'",
        ["When will the meeting start?", "When will start the meeting?", "When the meeting start will?", "When starts the meeting will?"],
        0,
        "Will comes before the subject in this question.",
        "questions"
      ),
      createQuestion(
        "ip-st2",
        "Which sentence is correct?",
        ["We bought the tickets online.", "We buyed the tickets online.", "We buying the tickets online yesterday.", "We did bought the tickets online."],
        0,
        "Bought is the correct past form.",
        "past tense"
      ),
      createQuestion(
        "ip-st3",
        "Choose the best travel sentence.",
        ["I need to change my reservation.", "I need change my reservation.", "I needing to change my reservation.", "I need to changed my reservation."],
        0,
        "Need to + base verb is correct here.",
        "travel"
      ),
      createQuestion(
        "ip-st4",
        "Choose the strongest response in a work conversation.",
        ["I will finish it by 3:00 and send an update.", "Finish it by 3:00.", "I finished it tomorrow.", "By 3:00 finish."],
        0,
        "This response is specific and professional.",
        "work conversation"
      ),
      createQuestion(
        "ip-st5",
        "Which sentence is best?",
        ["Did you talk to the manager after lunch?", "Did you talked to the manager after lunch?", "Did talk you to the manager after lunch?", "Talked you to the manager after lunch?"],
        0,
        "Use did + base verb for the question.",
        "grammar"
      )
    ]
  })
];

const advancedModules = [
  createModule({
    id: "advanced-lesson-1",
    type: "lesson",
    title: "Complex sentences and conditionals",
    duration: "7-10 minutes",
    focus: "Connect ideas smoothly and explain possible results with confidence.",
    explanation:
      "Advanced learners need to link reasons, contrasts, and conditions. Use because, although, while, and if clauses to create more precise speaking and writing.",
    examples: [
      "Although the office was busy, the team answered every call.",
      "If the client asks for changes, I will revise the proposal.",
      "Because the train was delayed, we joined the meeting online."
    ],
    guidedPractice: [
      {
        prompt: "Join the ideas: The meeting ran late. We stayed until the manager finished.",
        answer: "We stayed until the manager finished because the meeting ran late.",
        coaching: "Use because to show the reason."
      },
      {
        prompt: "Complete the sentence: If the report is unclear, we ___ it together.",
        answer: "will review",
        coaching: "Use will + base verb in the result clause."
      }
    ],
    userPractice: [
      {
        prompt: "Write one sentence with because and one sentence with if.",
        selfCheck: "Does each sentence clearly connect two ideas?"
      },
      {
        prompt: "Write a short response explaining how you solve a problem at work or school.",
        selfCheck: "Did you use a connector to show reason or condition?"
      }
    ],
    practicalSituations: ["team meeting", "proposal revision", "problem solving"],
    miniQuiz: [
      createQuestion(
        "a1-mq1",
        "Choose the best sentence.",
        ["If the file is missing, I will email the client.", "If the file is missing, I email the client will.", "If the file missing, I will emailed the client.", "If missing the file, will client email I."],
        0,
        "This first conditional sentence is clear and correct.",
        "conditionals"
      ),
      createQuestion(
        "a1-mq2",
        "Which connector best completes the sentence? '___ the office was crowded, the interview stayed on schedule.'",
        ["Because", "Although", "If", "So"],
        1,
        "Although shows contrast between the crowded office and the on-time interview.",
        "complex sentences"
      ),
      createQuestion(
        "a1-mq3",
        "Choose the strongest explanation.",
        ["We rescheduled because the client requested a later time.", "We rescheduled because later time.", "Because the client requested later time we rescheduled is.", "We because requested later time rescheduled."],
        0,
        "This sentence gives a full, professional explanation.",
        "workplace English"
      ),
      createQuestion(
        "a1-mq4",
        "Correct the sentence: 'If he will call, I tell you.'",
        ["If he calls, I will tell you.", "If he will call, I will tell you.", "If he call, I tell you will.", "If calls he, I will tell."],
        0,
        "In this pattern, use present in the if clause and will in the result clause.",
        "conditionals"
      ),
      createQuestion(
        "a1-mq5",
        "Choose the best sentence for a meeting summary.",
        ["Although we disagreed at first, we reached a decision by the end.", "Although we disagreed at first, reached decision by the end.", "We reached a decision although disagree at first.", "Although disagree, decision by end."],
        0,
        "This sentence links contrast and outcome clearly.",
        "professional conversation"
      )
    ],
    sessionTest: [
      createQuestion(
        "a1-st1",
        "Choose the best revision.",
        ["Because the shipment arrived late, we changed the delivery plan.", "Because the shipment arrived late, we change the delivery plan yesterday.", "Shipment arrived late because we changed the delivery plan.", "Because late arrived the shipment, changed plan we."],
        0,
        "This sentence uses a complex structure accurately.",
        "complex sentences"
      ),
      createQuestion(
        "a1-st2",
        "Which sentence is the strongest conditional?",
        ["If the system fails again, the team will contact support immediately.", "If the system fails again, the team contact support immediately.", "If the system will fail again, the team contacts support immediately.", "If fails system again, support contact team."],
        0,
        "This sentence follows the standard first conditional pattern.",
        "conditionals"
      ),
      createQuestion(
        "a1-st3",
        "Choose the clearest explanation.",
        ["While the project moved forward, we kept documenting each change.", "While the project moved forward, documenting each change we kept.", "Project moved while forward we documented each change kept.", "While moving project forward, each change kept."],
        0,
        "This sentence is the clearest and most professional.",
        "work"
      ),
      createQuestion(
        "a1-st4",
        "Which sentence best answers a manager's question about a delay?",
        ["The vendor responded late, so we submitted the form this morning instead.", "Vendor late so form morning instead.", "We submitted the form morning because late.", "The vendor late responded so instead."],
        0,
        "This explanation is complete and well organized.",
        "problem solving"
      ),
      createQuestion(
        "a1-st5",
        "Choose the strongest sentence.",
        ["Although the instructions were detailed, the new employee still had questions.", "Although the instructions detailed, the new employee still had questions is.", "The new employee still had questions although detailed instructions were.", "Although were detailed instructions, employee had questions."],
        0,
        "This sentence uses contrast accurately and naturally.",
        "reading and explanation"
      )
    ]
  }),
  createModule({
    id: "advanced-lesson-2",
    type: "lesson",
    title: "Opinions, explanations, and professional conversation",
    duration: "7-10 minutes",
    focus: "State opinions, support them with reasons, and speak more professionally.",
    explanation:
      "Advanced users need to explain decisions, compare options, and respond professionally in interviews, meetings, and formal conversations. Strong answers often include an opinion, a reason, and a practical example.",
    examples: [
      "In my view, the second option is more efficient because it reduces delays.",
      "I would recommend calling the client first so we can confirm the details directly.",
      "From my experience, clear follow-up notes prevent confusion."
    ],
    guidedPractice: [
      {
        prompt: "Complete the opinion: In my view, remote training works better because ___",
        answer: "employees can review the material more than once",
        coaching: "Add a clear reason after because."
      },
      {
        prompt: "Choose a professional phrase to disagree politely.",
        answer: "I see your point, but I would suggest another approach.",
        coaching: "Acknowledge the other view before giving your own."
      }
    ],
    userPractice: [
      {
        prompt: "Write a short opinion about a workplace or study habit and support it with one reason.",
        selfCheck: "Did you clearly separate your opinion from your reason?"
      },
      {
        prompt: "Write one polite disagreement sentence.",
        selfCheck: "Would the sentence sound respectful in a real meeting?"
      }
    ],
    practicalSituations: ["team meeting", "job interview", "formal email follow-up"],
    miniQuiz: [
      createQuestion(
        "a2-mq1",
        "Choose the strongest opinion sentence.",
        ["In my view, flexible scheduling improves productivity because employees can plan focused work time.", "In my view flexible scheduling because productivity.", "Flexible scheduling productivity because in my view.", "In my view, improve productivity employees."],
        0,
        "This sentence states an opinion and supports it clearly.",
        "opinions"
      ),
      createQuestion(
        "a2-mq2",
        "Which response disagrees politely?",
        ["You are wrong.", "No, that makes no sense.", "I understand your point, but I would recommend a different timeline.", "Bad idea."],
        2,
        "This response stays respectful while offering another idea.",
        "professional conversation"
      ),
      createQuestion(
        "a2-mq3",
        "Choose the best interview answer opener.",
        ["One reason I am interested in this role is that it matches my customer service experience.", "Interested role because service experience.", "I interested this role because matching.", "Role interest because me experience."],
        0,
        "This opener sounds professional and organized.",
        "job interview"
      ),
      createQuestion(
        "a2-mq4",
        "Which sentence is strongest?",
        ["I would recommend reviewing the contract before signing it.", "I recommend review the contract before signing it.", "I would recommended reviewing the contract.", "Recommend contract before sign."],
        0,
        "This sentence is accurate and professional.",
        "workplace English"
      ),
      createQuestion(
        "a2-mq5",
        "Choose the clearest explanation.",
        ["The schedule changed so that the support team could cover the evening shift.", "The schedule changed so the support team evening shift cover could.", "Support team could cover evening shift so changed schedule.", "Changed schedule evening shift could cover."],
        0,
        "This sentence clearly shows purpose and outcome.",
        "explanations"
      )
    ],
    sessionTest: [
      createQuestion(
        "a2-st1",
        "Choose the best professional sentence.",
        ["From my perspective, the first plan is stronger because it reduces both cost and risk.", "From my perspective, stronger first plan because reduces cost risk.", "The first plan stronger because cost and risk.", "Perspective first plan strong reduces."],
        0,
        "This sentence is complete, balanced, and professional.",
        "opinions"
      ),
      createQuestion(
        "a2-st2",
        "Which sentence is best for a job interview?",
        ["I solved customer problems by listening carefully and offering clear next steps.", "I solve customer problems by listening carefully yesterday.", "Customer problems I listening carefully and steps.", "I solved customer problems by clear next steps offering and."],
        0,
        "This answer describes a skill and a process clearly.",
        "job interview"
      ),
      createQuestion(
        "a2-st3",
        "Choose the best polite disagreement.",
        ["I respect that idea, although I think a shorter timeline would be more realistic.", "I respect that idea, shorter timeline realistic.", "That idea not realistic, no.", "Shorter timeline because I think."],
        0,
        "This response stays polite while giving a reasoned alternative.",
        "professional conversation"
      ),
      createQuestion(
        "a2-st4",
        "Which sentence explains a decision most clearly?",
        ["We moved the training online because several team members were traveling that week.", "We moved training online because traveling week.", "Moved online training several members traveling.", "We because members traveling training online."],
        0,
        "This sentence explains both the action and the reason.",
        "workplace English"
      ),
      createQuestion(
        "a2-st5",
        "Choose the strongest response.",
        ["I would be happy to clarify the report if any part needs more detail.", "Happy clarify report if detail.", "I clarify report if any part.", "Would happy report clarify."],
        0,
        "This sentence sounds professional and helpful.",
        "formal tone"
      )
    ]
  }),
  createModule({
    id: "advanced-practice-1",
    type: "practice",
    title: "Practice lab: professional English and reading",
    duration: "8-10 minutes",
    focus: "Apply advanced English in reading, interviews, phone calls, and real workplace situations.",
    explanation:
      "Advanced practice should feel practical. This lab mixes reading comprehension, professional conversation, job interview language, and real-life decision making.",
    examples: [
      "After reviewing the report, I noticed two data points that need clarification.",
      "If the customer is still concerned, I can schedule a follow-up call this afternoon.",
      "I believe the best option is to revise the timeline and explain the reason clearly."
    ],
    guidedPractice: [
      {
        prompt: "Summarize this idea in one sentence: The team changed the plan to avoid a delay.",
        answer: "The team revised the plan so the project could stay on schedule.",
        coaching: "Use a result phrase such as so or in order to."
      },
      {
        prompt: "Build a professional reply: review / issue / will / I / today",
        answer: "I will review the issue today.",
        coaching: "Keep the subject and helping verb together at the start."
      }
    ],
    userPractice: [
      {
        prompt: "Write a short professional response to a delayed project, missed phone call, or job interview question.",
        selfCheck: "Does your answer sound calm, clear, and specific?"
      },
      {
        prompt: "Write one sentence that reviews an older concept and one that shows an advanced idea.",
        selfCheck: "Did you bring back an earlier grammar point accurately?"
      }
    ],
    practicalSituations: ["job interview", "phone follow-up", "reading report"],
    miniQuiz: [
      createQuestion(
        "ap-mq1",
        "Read the sentence: 'The supervisor requested a revision because the tone was too informal.' Why was a revision needed?",
        ["The report was too short.", "The tone was too informal.", "The supervisor was late.", "The meeting was canceled."],
        1,
        "The sentence directly states the reason.",
        "reading comprehension"
      ),
      createQuestion(
        "ap-mq2",
        "Choose the strongest phone follow-up sentence.",
        ["I am calling to confirm whether you received the updated schedule.", "I call confirm schedule receive?", "Calling updated schedule confirm.", "Schedule received I calling."],
        0,
        "This sentence is clear, formal, and complete.",
        "phone call"
      ),
      createQuestion(
        "ap-mq3",
        "Choose the best interview response.",
        ["When problems appear, I first gather the facts, then I explain the options clearly.", "Problems appear, gather facts, explain options.", "I first gather when problems options clearly.", "When problems appear, I gather facts because options."],
        0,
        "This answer shows process, clarity, and control.",
        "job interview"
      ),
      createQuestion(
        "ap-mq4",
        "Which sentence is most professional?",
        ["I appreciate the feedback, and I will revise the draft by tomorrow morning.", "Thanks feedback revise tomorrow.", "I appreciate feedback and revise draft tomorrow morning will.", "Feedback good, tomorrow revise."],
        0,
        "This response is polite, specific, and professional.",
        "workplace English"
      ),
      createQuestion(
        "ap-mq5",
        "Choose the strongest explanation.",
        ["Although the results were mixed, the team identified two clear next steps.", "Although the results mixed, clear next steps identified team.", "The team identified next steps although results.", "Mixed results clear next steps team."],
        0,
        "This sentence presents contrast and a clear conclusion.",
        "reading and explanation"
      )
    ],
    sessionTest: [
      createQuestion(
        "ap-st1",
        "Choose the best workplace sentence.",
        ["If the client requests additional data, I can send the report before the end of the day.", "If the client request additional data, I can sent the report.", "If the client will request data, I send report before end day.", "Client requests data, can send report day."],
        0,
        "This sentence is clear, professional, and grammatically accurate.",
        "work"
      ),
      createQuestion(
        "ap-st2",
        "Which sentence gives the clearest summary?",
        ["The article argues that strong communication improves both safety and efficiency.", "The article communication safety efficiency.", "The article argues improve both safety and efficiency communication.", "Strong communication article safety and efficiency."],
        0,
        "This sentence captures the main point precisely.",
        "reading comprehension"
      ),
      createQuestion(
        "ap-st3",
        "Choose the strongest phone response.",
        ["I am sorry I missed your call. I am available after 2:00 if you would like to speak then.", "Sorry missed call speak after 2:00.", "I missed your call and available 2:00 speak then if like.", "Missed call after 2:00."],
        0,
        "This response sounds professional and helpful.",
        "phone call"
      ),
      createQuestion(
        "ap-st4",
        "Which sentence is the best professional opinion?",
        ["I believe the second option is more practical because it balances cost, timing, and staff availability.", "Second option practical because cost timing staff availability.", "I believe second option more practical balances cost timing.", "Option second because staff availability practical."],
        0,
        "This opinion is supported with several clear reasons.",
        "opinions"
      ),
      createQuestion(
        "ap-st5",
        "Choose the best interview closing sentence.",
        ["Thank you for your time. I would be glad to discuss how my experience matches the role in more detail.", "Thanks time discuss role more detail.", "My experience matches role more detail thank you.", "Thank role experience discuss."],
        0,
        "This closing is polished and professional.",
        "job interview"
      )
    ]
  })
];

const levelBlueprints = [
  {
    id: "beginner",
    order: 1,
    title: "Beginner",
    subtitle: "Clear foundations for real life",
    description:
      "Build the grammar, vocabulary, and confidence needed for daily English in school, work, stores, clinics, and short conversations.",
    dashboardFocus:
      "Focus on short, correct sentences and useful language for everyday tasks.",
    practicalContexts: ["school", "work", "store", "doctor", "daily conversation"],
    modules: beginnerModules,
    levelTest: {
      title: "Beginner level test",
      passScore: 70,
      questions: [
        createQuestion(
          "bt-1",
          "Choose the correct sentence.",
          ["They are ready.", "They is ready.", "They am ready.", "They be ready."],
          0,
          "They takes are.",
          "grammar"
        ),
        createQuestion(
          "bt-2",
          "Which phrase is most polite?",
          ["Give me the form.", "Can I have the form, please?", "Form now.", "I want form."],
          1,
          "This request is polite and complete.",
          "conversation"
        ),
        createQuestion(
          "bt-3",
          "Choose the best routine sentence.",
          ["I go to work at 8:00.", "I go work on 8:00.", "I going to work at 8:00 every.", "I go to work in 8:00."],
          0,
          "Use at with exact time.",
          "time"
        ),
        createQuestion(
          "bt-4",
          "Correct the sentence: 'She need a doctor.'",
          ["She needs a doctor.", "She needing a doctor.", "She need doctors.", "She is need a doctor."],
          0,
          "She takes needs in simple present.",
          "sentence correction"
        ),
        createQuestion(
          "bt-5",
          "What is the best answer to 'Where is your class?'",
          ["Room 12.", "At 6:00.", "I am fine.", "Teacher."],
          0,
          "The question asks for location.",
          "school"
        ),
        createQuestion(
          "bt-6",
          "Choose the correct sentence.",
          ["He works at the store.", "He work at the store.", "He is work at the store.", "He working at the store."],
          0,
          "He takes works in simple present.",
          "work"
        ),
        createQuestion(
          "bt-7",
          "Which sentence is correct?",
          ["My appointment is at 10:30.", "My appointment is on 10:30.", "My appointment at 10:30 is.", "My appointment is for 10:30 at."],
          0,
          "Use at for exact time.",
          "doctor"
        ),
        createQuestion(
          "bt-8",
          "Choose the best store question.",
          ["Where can I find bread?", "Where I can find bread?", "Where find bread I can?", "Where bread can?"],
          0,
          "This question sounds natural and correct.",
          "store"
        ),
        createQuestion(
          "bt-9",
          "Which answer fits? 'What do you do after dinner?'",
          ["I study English.", "At seven.", "In the kitchen.", "My teacher."],
          0,
          "The question asks about an action.",
          "daily routines"
        ),
        createQuestion(
          "bt-10",
          "Choose the best sentence.",
          ["Could you repeat that, please?", "Repeat that now.", "You repeat that?", "Repeat please that."],
          0,
          "This is the most polite and useful response.",
          "phone call"
        )
      ]
    }
  },
  {
    id: "intermediate",
    order: 2,
    title: "Intermediate",
    subtitle: "Stronger control for work and daily life",
    description:
      "Use past and future English, ask stronger questions, and handle practical conversations at work, in stores, while traveling, and on the phone.",
    dashboardFocus:
      "Focus on clearer explanations, cleaner corrections, and longer real-life conversations.",
    practicalContexts: ["work", "shopping", "travel", "phone call", "daily conversation"],
    modules: intermediateModules,
    levelTest: {
      title: "Intermediate level test",
      passScore: 70,
      questions: [
        createQuestion(
          "it-1",
          "Choose the correct sentence.",
          ["We went to the meeting early.", "We gone to the meeting early.", "We go to the meeting early yesterday.", "We did went to the meeting early."],
          0,
          "Went is the correct past form.",
          "past tense"
        ),
        createQuestion(
          "it-2",
          "Correct the sentence: 'She didn't finished the report.'",
          ["She didn't finish the report.", "She didn't finishing the report.", "She didn't finishes the report.", "She not finish the report."],
          0,
          "After didn't, use the base verb.",
          "sentence correction"
        ),
        createQuestion(
          "it-3",
          "Choose the strongest question.",
          ["What time does the flight leave?", "What time the flight leaves?", "What time leaves the flight?", "What time the flight is leave?"],
          0,
          "This question uses does + base verb correctly.",
          "travel"
        ),
        createQuestion(
          "it-4",
          "Which sentence shows a future plan?",
          ["I am going to review the contract tonight.", "I going reviewed the contract tonight.", "I reviewed the contract tonight tomorrow.", "I am review the contract tonight."],
          0,
          "Going to shows a planned future action.",
          "future tense"
        ),
        createQuestion(
          "it-5",
          "Choose the best store response.",
          ["I am looking for a charger for my phone.", "Looking charger my phone.", "I look charger phone yesterday.", "Phone charger looking."],
          0,
          "This response is complete and natural.",
          "shopping"
        ),
        createQuestion(
          "it-6",
          "Which answer is best? 'Why did you call the office?'",
          ["To confirm my appointment.", "At 3:00.", "In the lobby.", "Next week."],
          0,
          "The answer explains purpose clearly.",
          "phone call"
        ),
        createQuestion(
          "it-7",
          "Choose the best work sentence.",
          ["I will send the update after lunch.", "I will to send the update after lunch.", "I sending the update after lunch will.", "I sent the update after lunch tomorrow."],
          0,
          "Will + base verb is correct.",
          "work"
        ),
        createQuestion(
          "it-8",
          "Choose the corrected sentence.",
          ["He doesn't like long meetings.", "He don't like long meetings.", "He doesn't likes long meetings.", "He not like long meetings."],
          0,
          "Use doesn't + base verb with he.",
          "grammar"
        ),
        createQuestion(
          "it-9",
          "Which sentence is strongest?",
          ["If the train is delayed, we will take a taxi.", "If the train will delayed, we take a taxi.", "If the train is delayed, we take a taxi yesterday.", "If delayed train, taxi we will."],
          0,
          "This conditional sentence is clear and correct.",
          "problem solving"
        ),
        createQuestion(
          "it-10",
          "Choose the best professional response.",
          ["I missed the first message, but I replied as soon as I saw it.", "I missed message but replied see it.", "Missed message replied soon I saw it.", "I reply as soon as saw it yesterday missed."],
          0,
          "This response is complete and professional.",
          "work conversation"
        )
      ]
    }
  },
  {
    id: "advanced",
    order: 3,
    title: "Advanced",
    subtitle: "Professional and academic confidence",
    description:
      "Handle complex explanations, professional discussions, reading tasks, and formal communication with stronger control and more natural English.",
    dashboardFocus:
      "Focus on reasoning, professional tone, precise detail, and reading with clear follow-up explanations.",
    practicalContexts: ["workplace English", "professional conversation", "job interview", "reading", "phone call"],
    modules: advancedModules,
    levelTest: {
      title: "Advanced level test",
      passScore: 70,
      questions: [
        createQuestion(
          "at-1",
          "Choose the strongest sentence.",
          ["Although the project was delayed, the team still met the client deadline.", "Although the project delayed, team met client deadline.", "The project was delayed although met the client deadline.", "Although delayed project, deadline client met."],
          0,
          "This sentence uses contrast clearly and accurately.",
          "complex sentences"
        ),
        createQuestion(
          "at-2",
          "Which conditional sentence is correct?",
          ["If the client requests changes, I will revise the draft tonight.", "If the client will request changes, I revise the draft tonight.", "If the client requests changes, I revised the draft tonight.", "If requests client changes, revise draft."],
          0,
          "This is the clearest first conditional sentence.",
          "conditionals"
        ),
        createQuestion(
          "at-3",
          "Choose the best professional opinion.",
          ["In my view, the shorter timeline is risky because it leaves no room for testing.", "In my view shorter timeline risky because testing.", "Shorter timeline risky no room testing in my view.", "View risky timeline testing."],
          0,
          "This opinion is complete and well supported.",
          "opinions"
        ),
        createQuestion(
          "at-4",
          "Read the sentence: 'The report recommends weekly check-ins so the team can address issues early.' Why are weekly check-ins recommended?",
          ["To reduce early issues by addressing them sooner.", "To shorten the report.", "To cancel the team meeting.", "To hire more staff."],
          0,
          "The sentence explains the purpose of weekly check-ins.",
          "reading comprehension"
        ),
        createQuestion(
          "at-5",
          "Choose the best interview answer.",
          ["When priorities change, I clarify the goal, reorganize the work, and communicate the new timeline early.", "When priorities change, reorganize work timeline early.", "I clarify goals because priorities change communication early.", "Priorities change, timeline reorganize."],
          0,
          "This answer shows process and professional control.",
          "job interview"
        ),
        createQuestion(
          "at-6",
          "Choose the strongest phone response.",
          ["I appreciate your patience. I have reviewed the account, and I can explain the next steps now.", "I reviewed account and explain steps now patience.", "Patience reviewed account next steps.", "I can explain now account patience."],
          0,
          "This response sounds professional and reassuring.",
          "phone call"
        ),
        createQuestion(
          "at-7",
          "Which sentence is best?",
          ["Because the numbers were inconsistent, we paused the presentation and verified the data.", "Because the numbers inconsistent, paused presentation verified data.", "We paused presentation because inconsistent numbers were and verified the data.", "Numbers inconsistent paused verified presentation."],
          0,
          "This sentence is the clearest and most accurate.",
          "workplace English"
        ),
        createQuestion(
          "at-8",
          "Choose the best polite disagreement.",
          ["I understand the concern, but I think the current plan still needs one more review step.", "I understand concern, current plan review step.", "Current plan still review step needed concern.", "Concern yes but one more step."],
          0,
          "This sentence stays respectful while making a clear point.",
          "professional conversation"
        ),
        createQuestion(
          "at-9",
          "Which sentence gives the clearest summary of a reading passage?",
          ["The article argues that training is most effective when practice is repeated over time.", "The article training effective repeated time.", "Practice repeated over time the article argues effective.", "Article effective training time repeated."],
          0,
          "This sentence presents the main idea clearly.",
          "reading comprehension"
        ),
        createQuestion(
          "at-10",
          "Choose the strongest closing sentence.",
          ["Thank you for the opportunity. I would welcome the chance to contribute to the team and continue learning in the role.", "Thank opportunity contribute team role learning.", "I welcome role chance team continue learning thank you.", "Opportunity team chance learning role."],
          0,
          "This closing sounds professional and polished.",
          "formal tone"
        )
      ]
    }
  }
];

export const assessmentPolicy = {
  lessonHints: "Minimal support inside guided practice only.",
  quizHints: "None.",
  testHints: "None.",
  masteryThresholds: {
    miniQuiz: 0.8,
    sessionTest: 0.7,
    levelTest: 0.7
  }
};

export const teacherFeatures = [
  {
    id: "placement-overview",
    title: "Placement overview",
    description: "Use the 15-question placement score together with the learner goal and self-reported level for starting guidance."
  },
  {
    id: "progress-review",
    title: "Progress review",
    description: "Track completed sessions, quiz scores, end-of-session tests, and level test results."
  },
  {
    id: "retake-control",
    title: "Retake control",
    description: "Allow learners to retake placement from settings without deleting the rest of the app."
  }
];

export function buildCurriculum() {
  return {
    levels: levelBlueprints.map((level, index, allLevels) => ({
      ...level,
      nextLevelId: allLevels[index + 1]?.id ?? null,
      prerequisiteLevelId: allLevels[index - 1]?.id ?? null
    }))
  };
}

export function buildDemoProfile() {
  return {
    studentName: "Alex",
    age: 29,
    selfReportedLevel: "not-sure",
    learningGoal: "Improve English for work and daily conversations",
    answers: [0, 1, 1, 0, 2, 1, 2, 2, 0, 0, 3, 1, 2, 0, 1]
  };
}
