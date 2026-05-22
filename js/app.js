const QUESTIONS = [
  {
    category: "Programming",
    question: "Which language is commonly used to make websites interactive?",
    options: ["JavaScript", "Photoshop", "Excel", "Bluetooth"],
    answer: "JavaScript",
  },
  {
    category: "Artificial Intelligence",
    question: "What does AI stand for?",
    options: ["Artificial Intelligence", "Automatic Internet", "Advanced Input", "Active Icon"],
    answer: "Artificial Intelligence",
  },
  {
    category: "Cybersecurity",
    question: "Why should you use a strong password?",
    options: ["To protect your account", "To make the screen brighter", "To increase volume", "To print faster"],
    answer: "To protect your account",
  },
  {
    category: "Web Development",
    question: "What is HTML mainly used for?",
    options: ["Creating web page structure", "Charging a laptop", "Cleaning viruses", "Storing electricity"],
    answer: "Creating web page structure",
  },
  {
    category: "Hardware",
    question: "Which part is known as the brain of the computer?",
    options: ["CPU", "Mouse", "Monitor", "Speaker"],
    answer: "CPU",
  },
  {
    category: "Operating Systems",
    question: "Which of these is an operating system?",
    options: ["Windows", "Google Chrome", "YouTube", "Keyboard"],
    answer: "Windows",
  },
  {
    category: "Computer Science",
    question: "What do we call a step-by-step method to solve a problem?",
    options: ["Algorithm", "Wallpaper", "Folder", "Cable"],
    answer: "Algorithm",
  },
  {
    category: "Networking",
    question: "What does Wi-Fi help you connect to?",
    options: ["Internet", "Notebook pages", "Water supply", "Pencil box"],
    answer: "Internet",
  },
  {
    category: "Databases",
    question: "What is a database used for?",
    options: ["Storing data", "Playing sound louder", "Cooling the room", "Drawing on paper"],
    answer: "Storing data",
  },
  {
    category: "Cybersecurity",
    question: "What is a fake message asking for your password called?",
    options: ["Phishing", "Gaming", "Typing", "Charging"],
    answer: "Phishing",
  },
  {
    category: "Web Development",
    question: "What does CSS mainly control on a web page?",
    options: ["Design and style", "Battery power", "Keyboard sound", "Internet speed"],
    answer: "Design and style",
  },
  {
    category: "Software",
    question: "Which one is an example of software?",
    options: ["Mobile app", "Mouse", "Printer cable", "Monitor stand"],
    answer: "Mobile app",
  },
  {
    category: "Gadgets",
    question: "Which technology is often used to connect wireless earphones?",
    options: ["Bluetooth", "HDMI", "USB cable", "Printer ink"],
    answer: "Bluetooth",
  },
  {
    category: "Artificial Intelligence",
    question: "Which app feature is an example of AI?",
    options: ["Voice assistant", "Phone cover", "Charging wire", "Screen guard"],
    answer: "Voice assistant",
  },
  {
    category: "Hardware",
    question: "Which device is used to type on a computer?",
    options: ["Keyboard", "Router", "Projector", "Webcam"],
    answer: "Keyboard",
  },
  {
    category: "Operating Systems",
    question: "What do you usually click to open an app on a computer?",
    options: ["Icon", "Fan", "Wire", "Table"],
    answer: "Icon",
  },
  {
    category: "Computer Science",
    question: "In binary, which two digits are used?",
    options: ["0 and 1", "2 and 3", "5 and 6", "8 and 9"],
    answer: "0 and 1",
  },
  {
    category: "Cloud Computing",
    question: "What is cloud storage used for?",
    options: ["Saving files online", "Making tea", "Cleaning the screen", "Changing font color only"],
    answer: "Saving files online",
  },
  {
    category: "Programming",
    question: "What is a bug in a computer program?",
    options: ["An error or mistake", "A type of keyboard", "A music file", "A monitor brand"],
    answer: "An error or mistake",
  },
  {
    category: "Networking",
    question: "Which device is commonly used to share internet at home?",
    options: ["Router", "Scanner", "Speaker", "Microphone"],
    answer: "Router",
  },
];

const TIME_PER_QUESTION = 30;

const state = {
  questions: [],
  currentIndex: 0,
  answers: [],
  timerEnabled: true,
  secondsLeft: TIME_PER_QUESTION,
  timerId: null,
};

const elements = {
  coverScreen: document.querySelector("#coverScreen"),
  coverStartBtn: document.querySelector("#coverStartBtn"),
  quizPanel: document.querySelector(".quiz-panel"),
  timerHud: document.querySelector("#timerHud"),
  intensityHud: document.querySelector("#intensityHud"),
  timerRing: document.querySelector("#timerRing"),
  hudTimerValue: document.querySelector("#hudTimerValue"),
  hudTimerStatus: document.querySelector("#hudTimerStatus"),
  intensityFill: document.querySelector("#intensityFill"),
  intensityValue: document.querySelector("#intensityValue"),
  intensityStatus: document.querySelector("#intensityStatus"),
  introScreen: document.querySelector("#introScreen"),
  quizScreen: document.querySelector("#quizScreen"),
  resultScreen: document.querySelector("#resultScreen"),
  startBtn: document.querySelector("#startBtn"),
  restartBtn: document.querySelector("#restartBtn"),
  timerToggle: document.querySelector("#timerToggle"),
  questionCounter: document.querySelector("#questionCounter"),
  timerDisplay: document.querySelector("#timerDisplay"),
  progressBar: document.querySelector("#progressBar"),
  categoryLabel: document.querySelector("#categoryLabel"),
  questionText: document.querySelector("#questionText"),
  optionsGrid: document.querySelector("#optionsGrid"),
  prevBtn: document.querySelector("#prevBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  compliment: document.querySelector("#compliment"),
  scoreText: document.querySelector("#scoreText"),
  scoreMessage: document.querySelector("#scoreMessage"),
  percentageText: document.querySelector("#percentageText"),
  correctText: document.querySelector("#correctText"),
  missedText: document.querySelector("#missedText"),
  reviewList: document.querySelector("#reviewList"),
};

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastEmberTime = 0;

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function prepareQuestions() {
  return shuffle(QUESTIONS).map((item) => ({
    ...item,
    options: shuffle(item.options),
  }));
}

function startQuiz() {
  state.questions = prepareQuestions();
  state.currentIndex = 0;
  state.answers = Array(state.questions.length).fill(null);
  state.timerEnabled = elements.timerToggle.checked;
  elements.coverScreen.classList.add("hidden");
  elements.quizPanel.classList.remove("hidden");
  elements.timerHud.classList.remove("hidden");
  elements.intensityHud.classList.remove("hidden");
  elements.introScreen.classList.add("hidden");
  elements.resultScreen.classList.add("hidden");
  elements.quizScreen.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const question = state.questions[state.currentIndex];
  const selectedAnswer = state.answers[state.currentIndex];
  const progress = ((state.currentIndex + 1) / state.questions.length) * 100;

  elements.questionCounter.textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
  elements.progressBar.style.width = `${progress}%`;
  updateIntensityHud();
  elements.categoryLabel.textContent = question.category;
  elements.questionText.textContent = question.question;
  elements.optionsGrid.innerHTML = "";

  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.type = "button";
    button.textContent = option;
    if (selectedAnswer === option) {
      button.classList.add("selected");
    }
    button.addEventListener("click", () => selectAnswer(option));
    elements.optionsGrid.appendChild(button);
  });

  elements.prevBtn.disabled = state.currentIndex === 0;
  elements.nextBtn.textContent = state.currentIndex === state.questions.length - 1 ? "Finish" : "Next";
  resetTimer();
}

function selectAnswer(option) {
  state.answers[state.currentIndex] = option;

  [...elements.optionsGrid.children].forEach((button) => {
    button.classList.toggle("selected", button.textContent === option);
  });
}

function resetTimer() {
  clearInterval(state.timerId);
  state.secondsLeft = TIME_PER_QUESTION;
  elements.timerDisplay.textContent = state.timerEnabled ? `${state.secondsLeft}s` : "Off";
  updateTimerHud();
  updateIntensityHud();

  if (!state.timerEnabled) {
    return;
  }

  state.timerId = setInterval(() => {
    state.secondsLeft -= 1;
    elements.timerDisplay.textContent = `${state.secondsLeft}s`;
    updateTimerHud();
    updateIntensityHud();

    if (state.secondsLeft <= 0) {
      clearInterval(state.timerId);
      moveNext();
    }
  }, 1000);
}

function updateTimerHud() {
  const timePercent = state.timerEnabled ? (state.secondsLeft / TIME_PER_QUESTION) * 100 : 100;

  elements.timerRing.style.setProperty("--timer-percent", Math.max(timePercent, 0));
  elements.timerRing.classList.toggle("is-critical", state.timerEnabled && state.secondsLeft <= 8);
  elements.hudTimerValue.textContent = state.timerEnabled ? state.secondsLeft : "--";

  if (!state.timerEnabled) {
    elements.hudTimerStatus.textContent = "Timer off";
  } else if (state.secondsLeft <= 8) {
    elements.hudTimerStatus.textContent = "Final seconds";
  } else {
    elements.hudTimerStatus.textContent = "Seconds left";
  }
}

function updateIntensityHud() {
  if (state.questions.length === 0) {
    elements.intensityFill.style.height = "0%";
    elements.intensityValue.textContent = "0%";
    elements.intensityStatus.textContent = "Warming up";
    return;
  }

  const quizProgress = ((state.currentIndex + 1) / state.questions.length) * 62;
  const timePressure = state.timerEnabled ? ((TIME_PER_QUESTION - state.secondsLeft) / TIME_PER_QUESTION) * 38 : 12;
  const intensity = Math.min(Math.round(quizProgress + timePressure), 100);

  elements.intensityFill.style.height = `${intensity}%`;
  elements.intensityValue.textContent = `${intensity}%`;

  if (intensity >= 78) {
    elements.intensityStatus.textContent = "Blazing";
  } else if (intensity >= 52) {
    elements.intensityStatus.textContent = "Heating up";
  } else if (intensity >= 28) {
    elements.intensityStatus.textContent = "Sparking";
  } else {
    elements.intensityStatus.textContent = "Warming up";
  }
}

function moveNext() {
  if (state.currentIndex === state.questions.length - 1) {
    showResults();
    return;
  }

  state.currentIndex += 1;
  renderQuestion();
}

function movePrevious() {
  if (state.currentIndex === 0) {
    return;
  }

  state.currentIndex -= 1;
  renderQuestion();
}

function getCompliment(percentage) {
  if (percentage >= 90) return ["Excellent 🔥", "Outstanding work. Your tech fundamentals are seriously sharp."];
  if (percentage >= 75) return ["Very Good 🚀", "Strong score. A little review and you are operating at expert speed."];
  if (percentage >= 55) return ["Good 👍", "Nice effort. You have a solid base with a few areas to polish."];
  if (percentage >= 35) return ["Average 🙂", "You are building momentum. Revisit the misses and try another round."];
  return ["Needs Improvement 💡", "Every expert started somewhere. Review the answers and come back stronger."];
}

function showResults() {
  clearInterval(state.timerId);
  elements.timerHud.classList.add("hidden");
  elements.intensityHud.classList.add("hidden");

  const correctCount = state.questions.reduce((total, question, index) => {
    return total + (state.answers[index] === question.answer ? 1 : 0);
  }, 0);
  const percentage = Math.round((correctCount / state.questions.length) * 100);
  const [compliment, message] = getCompliment(percentage);

  elements.quizScreen.classList.add("hidden");
  elements.resultScreen.classList.remove("hidden");
  elements.compliment.textContent = compliment;
  elements.scoreText.textContent = `${correctCount} / ${state.questions.length}`;
  elements.scoreMessage.textContent = message;
  elements.percentageText.textContent = `${percentage}%`;
  elements.correctText.textContent = correctCount;
  elements.missedText.textContent = state.questions.length - correctCount;
  renderReview();
}

function renderReview() {
  elements.reviewList.innerHTML = "";

  state.questions.forEach((question, index) => {
    const userAnswer = state.answers[index];
    const card = document.createElement("article");
    card.className = "review-card";
    card.style.animationDelay = `${Math.min(index * 0.03, 0.5)}s`;

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${question.question}`;
    card.appendChild(title);

    question.options.forEach((option) => {
      const row = document.createElement("div");
      row.className = "review-option";
      row.textContent = option;

      if (option === question.answer) {
        row.classList.add("correct-answer");
        row.textContent = `Correct: ${option}`;
      }

      if (option === userAnswer && option !== question.answer) {
        row.classList.add("user-wrong");
        row.textContent = `Your answer: ${option}`;
      }

      card.appendChild(row);
    });

    if (!userAnswer) {
      const skipped = document.createElement("div");
      skipped.className = "review-option user-wrong";
      skipped.textContent = "Your answer: Not answered";
      card.appendChild(skipped);
    }

    elements.reviewList.appendChild(card);
  });
}

function removeAfterAnimation(node) {
  node.addEventListener("animationend", () => node.remove(), { once: true });
}

function createEmberTrail(x, y) {
  if (motionQuery.matches) {
    return;
  }

  const ember = document.createElement("span");
  const driftX = (Math.random() - 0.5) * 42;
  const driftY = -18 - Math.random() * 30;

  ember.className = "ember-particle";
  ember.style.left = `${x}px`;
  ember.style.top = `${y}px`;
  ember.style.setProperty("--ember-x", `${driftX}px`);
  ember.style.setProperty("--ember-y", `${driftY}px`);
  document.body.appendChild(ember);
  removeAfterAnimation(ember);
}

function createClickBurst(x, y) {
  if (motionQuery.matches) {
    return;
  }

  const ripple = document.createElement("span");
  ripple.className = "click-ripple";
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  document.body.appendChild(ripple);
  removeAfterAnimation(ripple);

  for (let index = 0; index < 14; index += 1) {
    const spark = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 14 + Math.random() * 0.35;
    const distance = 28 + Math.random() * 46;

    spark.className = "click-spark";
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--spark-x", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--spark-y", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(spark);
    removeAfterAnimation(spark);
  }
}

document.addEventListener("pointermove", (event) => {
  const now = performance.now();

  if (now - lastEmberTime < 46 || event.pointerType === "touch") {
    return;
  }

  lastEmberTime = now;
  createEmberTrail(event.clientX, event.clientY);
});

document.addEventListener("pointerdown", (event) => {
  createClickBurst(event.clientX, event.clientY);
});

elements.coverStartBtn.addEventListener("click", startQuiz);
elements.startBtn.addEventListener("click", startQuiz);
elements.restartBtn.addEventListener("click", startQuiz);
elements.nextBtn.addEventListener("click", moveNext);
elements.prevBtn.addEventListener("click", movePrevious);
elements.timerToggle.addEventListener("change", () => {
  state.timerEnabled = elements.timerToggle.checked;
  if (!elements.quizScreen.classList.contains("hidden")) {
    resetTimer();
  }
});
