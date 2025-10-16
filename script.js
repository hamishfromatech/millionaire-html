// Millionaire Game Script
const questions = [
  {
    question: "What is the capital of France?",
    answers: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correctAnswer: 2,
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3,
  },
  {
    question: "In which year did World War II end?",
    answers: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2,
  },
  {
    question: "What is the smallest prime number?",
    answers: ["0", "1", "2", "3"],
    correctAnswer: 2,
  },
  {
    question: "Which element has the chemical symbol 'Au'?",
    answers: ["Silver", "Gold", "Aluminum", "Argon"],
    correctAnswer: 1,
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctAnswer: 1,
  },
  {
    question: "What is the speed of light in vacuum?",
    answers: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "99,792 km/s"],
    correctAnswer: 0,
  },
  {
    question: "Which country is home to the kangaroo?",
    answers: ["New Zealand", "South Africa", "Australia", "Brazil"],
    correctAnswer: 2,
  },
  {
    question: "What is the longest river in the world?",
    answers: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
    correctAnswer: 1,
  },
  {
    question: "Who developed the theory of relativity?",
    answers: ["Isaac Newton", "Nikola Tesla", "Albert Einstein", "Stephen Hawking"],
    correctAnswer: 2,
  },
  {
    question: "What is the hardest natural substance on Earth?",
    answers: ["Gold", "Iron", "Diamond", "Platinum"],
    correctAnswer: 2,
  },
  {
    question: "In which country would you find the Great Barrier Reef?",
    answers: ["Australia", "Indonesia", "Philippines", "Thailand"],
    correctAnswer: 0,
  },
  {
    question: "What is the chemical formula for water?",
    answers: ["H2O", "CO2", "O2", "H2SO4"],
    correctAnswer: 0,
  },
  {
    question: "Who was the first person to walk on the moon?",
    answers: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"],
    correctAnswer: 1,
  },
];

const moneyLevels = [
  "$100",
  "$200",
  "$300",
  "$500",
  "$1,000",
  "$2,000",
  "$4,000",
  "$8,000",
  "$16,000",
  "$32,000",
  "$64,000",
  "$125,000",
  "$250,000",
  "$500,000",
  "$1,000,000",
  "$2,000,000",
];

let currentQuestion = 0;
let currentMoney = 0;
let guaranteedMoney = 0;
let lifelines = {
  fiftyFifty: true,
  phoneAFriend: true,
  askTheAudience: true,
};
let selectedAnswer = null;
let answerLocked = false;
let eliminatedAnswers = [];

// DOM Elements
const introScreen = document.getElementById("intro-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const moneyDisplay = document.getElementById("money-display");
const questionText = document.getElementById("question-text");
const answerBtns = document.querySelectorAll(".answer-btn");
const moneyLadder = document.getElementById("money-ladder");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const playAgainBtn = document.getElementById("play-again-btn");

// Lifeline buttons - updated selectors
const fiftyFiftyBtn = document.getElementById("fifty-fifty");
const phoneFriendBtn = document.getElementById("phone-friend");
const askAudienceBtn = document.getElementById("ask-audience");

// Modal elements
const phoneFriendModal = document.getElementById("phone-friend-modal");
const audienceModal = document.getElementById("audience-modal");
const finalAnswerModal = document.getElementById("final-answer-modal");
const phoneFriendAnswer = document.getElementById("phone-friend-answer");
const audienceBars = document.querySelectorAll(".audience-bar .bar");
const audiencePercents = document.querySelectorAll(
  ".audience-bar .bar-percent",
);
const finalAnswerCloseBtn = document.getElementById("final-answer-close");
let confirmYesBtn = document.getElementById("confirm-yes");
let confirmNoBtn = document.getElementById("confirm-no");
const selectedAnswerDisplay = document.getElementById(
  "selected-answer-display",
);

// Audio elements
const introMusic = document.getElementById("intro-music");
const questionSound = document.getElementById("question-sound");
const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");
const finalAnswerSound = document.getElementById("final-answer-sound");
const phoneRingSound = document.getElementById("phone-ring-sound");

let phoneCallOverlayInterval = null;
let phoneCallOverlay = null;

// Event Listeners
startBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", resetGame);

// Custom questions button
const customQuestionsBtn = document.getElementById("custom-questions-btn");
const customQuestionsModal = document.getElementById("custom-questions-modal");
const generateQuestionsBtn = document.getElementById("generate-questions-btn");
const questionPromptInput = document.getElementById("question-prompt");
const apiKeyInput = document.getElementById("api-key-input");
const generationStatus = document.getElementById("generation-status");
const statusMessage = document.getElementById("status-message");

customQuestionsBtn.addEventListener("click", () => {
  customQuestionsModal.showModal();
});

generateQuestionsBtn.addEventListener("click", generateCustomQuestions);

// Answer button event listeners
answerBtns.forEach((btn) => {
  btn.addEventListener("click", () =>
    selectAnswer(parseInt(btn.dataset.index)),
  );
});

// Lifeline button event listeners - fixed to properly handle clicks
fiftyFiftyBtn.addEventListener("click", useFiftyFifty);
phoneFriendBtn.addEventListener("click", usePhoneAFriend);
askAudienceBtn.addEventListener("click", useAskTheAudience);

// Add event listeners for backdrop click on all dialogs
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
});

// Confirm No button handler
if (confirmNoBtn) {
  confirmNoBtn.addEventListener("click", closeFinalAnswerModal);
}

// Handle page visibility changes for audio
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    introMusic.pause();
    questionSound.pause();
    correctSound.pause();
    wrongSound.pause();
    finalAnswerSound.pause();
    phoneRingSound.pause();
  } else if (!introScreen.classList.contains("hidden")) {
    introMusic.play().catch((e) => console.log("Audio play failed:", e));
  } else if (!gameScreen.classList.contains("hidden") && !answerLocked) {
    questionSound.play().catch((e) => console.log("Audio play failed:", e));
  }
});

// Game Functions
function startGame() {
  // Disable start button to prevent multiple clicks
  startBtn.disabled = true;

  // Play intro music
  introMusic.currentTime = 0;
  introMusic.play().catch((e) => console.log("Audio play failed:", e));

  // Create transition overlay
  const overlay = document.createElement("div");
  overlay.className = "transition-overlay";
  overlay.innerHTML = '<div class="loading-spinner"></div>';
  document.body.appendChild(overlay);

  // Start fade out animation on intro screen
  introScreen.classList.add("fade-out");

  // Wait for fade out animation + music (4 seconds total)
  setTimeout(() => {
    // Hide intro screen and show game screen
    introScreen.classList.add("hidden");
    introScreen.classList.remove("fade-out");
    gameScreen.classList.remove("hidden");
    gameScreen.classList.add("fade-in");
    
    // Initialize the game
    resetGame();

    // Fade out overlay after game screen starts fading in
    setTimeout(() => {
      overlay.classList.add("fade-out-overlay");
      
      // Remove overlay after fade out completes
      setTimeout(() => {
        if (document.body.contains(overlay)) {
          document.body.removeChild(overlay);
        }
      }, 800);
    }, 500);

    // Stop intro music and start question music after fade in
    setTimeout(() => {
      introMusic.pause();
      introMusic.currentTime = 0;
      questionSound.currentTime = 0;
      questionSound.play().catch((e) => console.log("Audio play failed:", e));
      
      // Remove fade-in class and re-enable start button
      gameScreen.classList.remove("fade-in");
      startBtn.disabled = false;
    }, 1500);
  }, 2500);
}

function resetGame() {
  currentQuestion = 0;
  currentMoney = 0;
  guaranteedMoney = 0;
  selectedAnswer = null;
  answerLocked = false;
  eliminatedAnswers = [];

  lifelines = {
    fiftyFifty: true,
    phoneAFriend: true,
    askTheAudience: true,
  };

  fiftyFiftyBtn.classList.remove("used");
  phoneFriendBtn.classList.remove("used");
  askAudienceBtn.classList.remove("used");

  gameScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");

  populateMoneyLadder();
  loadQuestion();
}

function populateMoneyLadder() {
  moneyLadder.innerHTML = "";
  moneyLevels.forEach((amount, index) => {
    const level = document.createElement("div");
    level.className = "money-level";
    // Milestones at $1,000 (index 4), $32,000 (index 9), and $1,000,000 (index 14)
    if (index === 4 || index === 9 || index === 14) {
      level.classList.add("milestone");
    }
    level.textContent = amount;
    moneyLadder.appendChild(level);
  });
  updateMoneyLadder();
}

function updateMoneyLadder() {
  const levels = moneyLadder.querySelectorAll(".money-level");
  levels.forEach((level, index) => {
    level.classList.remove("current", "completed");
    if (index === currentQuestion) {
      level.classList.add("current");
    } else if (index < currentQuestion) {
      level.classList.add("completed");
    }
  });
}

function loadQuestion() {
  const q = questions[currentQuestion];
  questionText.textContent = q.question;

  answerBtns.forEach((btn, index) => {
    btn.textContent = `${String.fromCharCode(65 + index)}: ${q.answers[index]}`;
    btn.classList.remove("selected", "correct", "incorrect", "disabled");
    btn.disabled = false;
  });

  answerLocked = false;
  selectedAnswer = null;
  eliminatedAnswers = [];

  moneyDisplay.textContent = `$${currentMoney}`;
  updateMoneyLadder();

  questionSound.currentTime = 0;
  questionSound.play().catch((e) => console.log("Audio play failed:", e));
}

function selectAnswer(index) {
  if (answerLocked) return;

  answerBtns.forEach((btn) => btn.classList.remove("selected"));
  answerBtns[index].classList.add("selected");
  selectedAnswer = index;

  showFinalAnswerConfirmation(index);
}

function showFinalAnswerConfirmation(index) {
  if (
    !finalAnswerModal ||
    !confirmYesBtn ||
    !confirmNoBtn ||
    !selectedAnswerDisplay
  ) {
    console.error("Modal elements not found");
    checkAnswer(index);
    return;
  }

  const answerText = answerBtns[index].textContent;
  selectedAnswerDisplay.textContent = answerText;

  // Remove existing event listener and add new one
  const newYesBtn = confirmYesBtn.cloneNode(true);
  confirmYesBtn.parentNode.replaceChild(newYesBtn, confirmYesBtn);
  confirmYesBtn = newYesBtn;

  newYesBtn.addEventListener("click", () => {
    const wasPlaying = !questionSound.paused;
    if (wasPlaying) questionSound.pause();

    finalAnswerSound.currentTime = 0;
    finalAnswerSound.play().catch((e) => console.log("Audio play failed:", e));

    if (wasPlaying) {
      finalAnswerSound.onended = () => {
        questionSound.play().catch((e) => console.log("Audio play failed:", e));
      };
    }

    finalAnswerModal.close();
    checkAnswer(index);
  });

  // Show modal
  try {
    finalAnswerModal.showModal();
    setTimeout(() => newYesBtn.focus(), 100);
  } catch (e) {
    console.error("Error showing modal:", e);
    checkAnswer(index);
  }
}

function closeFinalAnswerModal() {
  if (finalAnswerModal) {
    finalAnswerModal.close();
  }
  // Clear selection when modal is closed without confirming
  answerBtns.forEach((btn) => btn.classList.remove("selected"));
  selectedAnswer = null;
}

function checkAnswer(index) {
  answerLocked = true;
  questionSound.pause();

  const correctIndex = questions[currentQuestion].correctAnswer;
  const isCorrect = index === correctIndex;

  // Show correct/incorrect states
  answerBtns[correctIndex].classList.add("correct");
  if (!isCorrect) {
    answerBtns[index].classList.add("incorrect");
  }

  // Disable all buttons
  answerBtns.forEach((btn) => {
    btn.disabled = true;
  });

  if (isCorrect) {
    currentMoney = parseInt(moneyLevels[currentQuestion].replace(/[$,]/g, ""));
    // Update guaranteed money at milestone questions
    if (currentQuestion === 4 || currentQuestion === 9 || currentQuestion === 14) {
      guaranteedMoney = currentMoney;
    }

    correctSound.currentTime = 0;
    correctSound.play().catch((e) => console.log("Audio play failed:", e));

    setTimeout(() => {
      currentQuestion++;
      if (currentQuestion < questions.length) {
        loadQuestion();
      } else {
        endGame(true);
      }
    }, 3000);
  } else {
    wrongSound.currentTime = 0;
    wrongSound.play().catch((e) => console.log("Audio play failed:", e));

    setTimeout(() => {
      endGame(false);
    }, 3000);
  }
}

function showMoneyWonAnimation() {
  const animation = document.createElement("div");
  animation.className = "money-animation";
  animation.textContent = `$${currentMoney.toLocaleString()}`;
  document.body.appendChild(animation);

  setTimeout(() => {
    document.body.removeChild(animation);
  }, 2500);
}

function createConfetti() {
  // Confetti animation implementation
}

function endGame(won) {
  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  if (won) {
    resultTitle.textContent = "Congratulations!";
    resultMessage.textContent = `You won: $${currentMoney.toLocaleString()}`;
    showMoneyWonAnimation();
    createConfetti();
  } else {
    resultTitle.textContent = "Game Over!";
    resultMessage.textContent = `You won: $${guaranteedMoney.toLocaleString()}`;
  }
}

// Lifeline Functions
function useFiftyFifty() {
  if (!lifelines.fiftyFifty || answerLocked) return;

  lifelines.fiftyFifty = false;
  fiftyFiftyBtn.classList.add("used");

  const correctIndex = questions[currentQuestion].correctAnswer;
  let availableWrongAnswers = [0, 1, 2, 3].filter((i) => i !== correctIndex);

  for (let i = 0; i < 2; i++) {
    if (availableWrongAnswers.length > 0) {
      const randomIndex = Math.floor(
        Math.random() * availableWrongAnswers.length,
      );
      const answerToRemove = availableWrongAnswers[randomIndex];

      answerBtns[answerToRemove].classList.add("disabled");
      eliminatedAnswers.push(answerToRemove);
      availableWrongAnswers.splice(randomIndex, 1);
    }
  }
}

function usePhoneAFriend() {
  if (!lifelines.phoneAFriend || answerLocked) return;

  lifelines.phoneAFriend = false;
  phoneFriendBtn.classList.add("used");

  const wasPlaying = !questionSound.paused;
  if (wasPlaying) questionSound.pause();

  showPhoneCallAnimation();

  const correctIndex = questions[currentQuestion].correctAnswer;
  const isCorrect = Math.random() < (currentQuestion < 8 ? 0.8 : 0.6);
  let friendAnswer;

  if (isCorrect) {
    friendAnswer = correctIndex;
  } else {
    const wrongAnswers = [0, 1, 2, 3].filter(
      (i) => i !== correctIndex && !eliminatedAnswers.includes(i),
    );
    friendAnswer =
      wrongAnswers[Math.floor(Math.random() * wrongAnswers.length)];
  }

  const answerLetter = String.fromCharCode(65 + friendAnswer);

  setTimeout(() => {
    phoneFriendAnswer.textContent = `Your friend thinks the answer is ${answerLetter}.`;
    phoneFriendModal.showModal();

    if (wasPlaying) {
      questionSound.play().catch((e) => console.log("Audio play failed:", e));
    }
  }, 5000);
}

function showPhoneCallAnimation() {
  // Create phone call overlay
  phoneCallOverlay = document.createElement("div");
  phoneCallOverlay.className = "phone-call-animation";
  phoneCallOverlay.innerHTML = `
    <div class="call-waves"></div>
    <div class="call-waves"></div>
    <div class="call-waves"></div>
    <div class="phone-avatar">
      <span style="font-size: 3rem;">📞</span>
    </div>
    <div class="phone-status">Calling Friend...</div>
    <div class="phone-timer" id="call-timer">00:00</div>
  `;
  document.body.appendChild(phoneCallOverlay);

  // Play phone ring sound
  phoneRingSound.currentTime = 0;
  phoneRingSound.play().catch((e) => console.log("Audio play failed:", e));

  // Animate timer
  let seconds = 0;
  const timerElement = document.getElementById("call-timer");
  phoneCallOverlayInterval = setInterval(() => {
    seconds++;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    timerElement.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }, 1000);

  // Remove overlay after 5 seconds
  setTimeout(() => {
    phoneRingSound.pause();
    phoneRingSound.currentTime = 0;
    clearInterval(phoneCallOverlayInterval);
    if (phoneCallOverlay && document.body.contains(phoneCallOverlay)) {
      document.body.removeChild(phoneCallOverlay);
    }
    phoneCallOverlay = null;
  }, 5000);
}

function useAskTheAudience() {
  if (!lifelines.askTheAudience || answerLocked) return;

  lifelines.askTheAudience = false;
  askAudienceBtn.classList.add("used");

  const wasPlaying = !questionSound.paused;
  if (wasPlaying) questionSound.pause();

  const correctIndex = questions[currentQuestion].correctAnswer;
  let percentages = [0, 0, 0, 0];
  const correctBoost = currentQuestion < 8 ? 60 : 40;
  let remainingPercent = 100;

  percentages[correctIndex] = correctBoost;
  remainingPercent -= correctBoost;

  const availableAnswers = [0, 1, 2, 3].filter(
    (i) => i !== correctIndex && !eliminatedAnswers.includes(i),
  );

  for (let i = 0; i < availableAnswers.length; i++) {
    let percent =
      i === availableAnswers.length - 1
        ? remainingPercent
        : Math.floor(Math.random() * remainingPercent);
    if (percent > remainingPercent / 2)
      percent = Math.floor(remainingPercent / 2);
    percentages[availableAnswers[i]] = percent;
    remainingPercent -= percent;
  }

  audienceBars.forEach((bar, i) => {
    if (eliminatedAnswers.includes(i)) {
      bar.style.height = "0%";
      audiencePercents[i].textContent = "0%";
    } else {
      setTimeout(() => {
        bar.style.height = percentages[i] + "%";
        audiencePercents[i].textContent = percentages[i] + "%";
      }, 500 * i);
    }
  });

  audienceModal.showModal();

  if (wasPlaying) {
    audienceModal.addEventListener(
      "close",
      () => {
        questionSound.play().catch((e) => console.log("Audio play failed:", e));
      },
      { once: true },
    );
  }
}

// Debug function to test modals
function testModals() {
  phoneFriendModal.showModal();
  setTimeout(() => {
    phoneFriendModal.close();
    audienceModal.showModal();
  }, 2000);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Custom Questions API Function
async function generateCustomQuestions() {
  const userPrompt = questionPromptInput.value.trim();
  const apiKey = apiKeyInput.value.trim();

  if (!userPrompt) {
    showStatus("Please enter a description of the questions you want.", "error");
    return;
  }

  // Disable button and show loading
  generateQuestionsBtn.disabled = true;
  generateQuestionsBtn.textContent = "⏳ Generating...";
  showStatus("Generating your custom questions with AI...", "loading");

  const systemPrompt = `You are a quiz question generator for "Who Wants to Be a Millionaire" game. Generate exactly 16 multiple choice questions based on the user's request.

IMPORTANT: Return ONLY valid JSON in this exact format, with no additional text:
{
  "questions": [
    {
      "question": "Question text here?",
      "answers": ["Answer 1", "Answer 2", "Answer 3", "Answer 4"],
      "correctAnswer": 0
    }
  ]
}

Rules:
- Generate exactly 16 questions
- Each question must have 4 answer options
- correctAnswer is the index (0-3) of the correct answer
- Questions should increase in difficulty
- Make questions challenging but fair
- Return ONLY the JSON object, no markdown formatting or additional text`;

  try {
    // Use local proxy server to avoid CORS issues
    const response = await fetch("http://localhost:3001/api/generate-questions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: userPrompt,
        apiKey: apiKey || undefined,
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const aiResponse = data.message?.content || data.response;

    // Parse the JSON response
    let parsedData;
    try {
      // Try to extract JSON from markdown code blocks if present
      const jsonMatch = aiResponse.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, aiResponse];
      const cleanJson = jsonMatch[1].trim();
      parsedData = JSON.parse(cleanJson);
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      throw new Error("Failed to parse AI response. Please try again.");
    }

    // Validate the response
    if (!parsedData.questions || !Array.isArray(parsedData.questions) || parsedData.questions.length !== 16) {
      throw new Error("AI did not generate exactly 16 questions. Please try again.");
    }

    // Validate each question
    for (let i = 0; i < parsedData.questions.length; i++) {
      const q = parsedData.questions[i];
      if (!q.question || !Array.isArray(q.answers) || q.answers.length !== 4 || 
          typeof q.correctAnswer !== "number" || q.correctAnswer < 0 || q.correctAnswer > 3) {
        throw new Error(`Invalid question format at position ${i + 1}`);
      }
    }

    // Success! Update the questions
    questions.length = 0;
    questions.push(...parsedData.questions);

    showStatus("✅ Successfully generated 16 custom questions! You can now start the game.", "success");
    
    setTimeout(() => {
      customQuestionsModal.close();
      generateQuestionsBtn.disabled = false;
      generateQuestionsBtn.textContent = "🤖 Generate Questions";
      generationStatus.style.display = "none";
    }, 2000);

  } catch (error) {
    console.error("Error generating questions:", error);
    
    // Check if it's a connection error (proxy server not running)
    if (error.message.includes("Failed to fetch") || error.message.includes("NetworkError")) {
      showStatus("❌ Cannot connect to proxy server. Make sure to run 'npm start' first! See README for setup instructions.", "error");
    } else {
      showStatus(`❌ Error: ${error.message}`, "error");
    }
    
    generateQuestionsBtn.disabled = false;
    generateQuestionsBtn.textContent = "🤖 Generate Questions";
  }
}

function showStatus(message, type) {
  generationStatus.style.display = "block";
  statusMessage.textContent = message;
  
  if (type === "error") {
    generationStatus.style.background = "rgba(239, 68, 68, 0.2)";
    generationStatus.style.border = "1px solid rgba(239, 68, 68, 0.5)";
  } else if (type === "success") {
    generationStatus.style.background = "rgba(16, 185, 129, 0.2)";
    generationStatus.style.border = "1px solid rgba(16, 185, 129, 0.5)";
  } else {
    generationStatus.style.background = "rgba(59, 130, 246, 0.2)";
    generationStatus.style.border = "1px solid rgba(59, 130, 246, 0.5)";
  }
}

// Initialize game
populateMoneyLadder();
