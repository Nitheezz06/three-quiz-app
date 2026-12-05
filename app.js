// ---------- Original quiz data (unchanged from the starter) ----------
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

// ---------- State ----------
let index = 0, score = 0, answered = false;

// ---------- Page elements ----------
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreEl = document.getElementById('score');
const questionNumberEl = document.getElementById('question-number');
const progressFill = document.getElementById('progress-fill');
const quizCard = document.getElementById('quiz-card');
const resultCard = document.getElementById('result-card');
const resultMessageEl = document.getElementById('result-message');
const restartButton = document.getElementById('restart');

// Show the current question and its answer buttons.
function render() {
  const current = questions[index];

  questionEl.textContent = current.text;
  questionNumberEl.textContent = 'Question ' + (index + 1) + ' of ' + questions.length;
  progressFill.style.width = (index / questions.length * 100) + '%';

  // Clear old feedback and old buttons.
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  answersEl.textContent = '';
  answered = false;

  // Next stays disabled until the user answers.
  nextButton.disabled = true;
  nextButton.textContent = (index === questions.length - 1) ? 'See My Score' : 'Next Question';

  // Create one button per choice.
  current.choices.forEach(function (choiceText, choiceIndex) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = choiceText;
    button.addEventListener('click', function () {
      selectAnswer(choiceIndex, button);
    });
    answersEl.appendChild(button);
  });
}

// Handle the user's answer.
function selectAnswer(choiceIndex, clickedButton) {
  if (answered) return; // only the first click counts
  answered = true;

  const correctIndex = questions[index].answer;
  const allButtons = answersEl.querySelectorAll('button');

  // Lock every button.
  allButtons.forEach(function (button) { button.disabled = true; });

  if (choiceIndex === correctIndex) {
    score++;
    clickedButton.classList.add('correct');
    feedbackEl.textContent = 'Correct!';
    feedbackEl.className = 'feedback success';
  } else {
    clickedButton.classList.add('incorrect');
    allButtons[correctIndex].classList.add('correct'); // reveal the right answer
    feedbackEl.textContent = 'Incorrect!';
    feedbackEl.className = 'feedback error';
  }

  nextButton.disabled = false;
}

// Show the final result screen.
function showResult() {
  quizCard.hidden = true;
  resultCard.hidden = false;
  scoreEl.textContent = 'Your Score: ' + score + ' / ' + questions.length;

  let message;
  if (score === questions.length) message = 'Perfect! You answered all questions correctly.';
  else if (score >= 2) message = 'Great job! You answered ' + score + ' questions correctly out of ' + questions.length + '.';
  else message = 'You answered ' + score + ' question' + (score === 1 ? '' : 's') + ' correctly out of ' + questions.length + '. Try again!';
  resultMessageEl.textContent = message;
}

// Next button: require an answer, then move on or finish.
nextButton.addEventListener('click', function () {
  if (!answered) return; // cannot skip
  index++;
  if (index < questions.length) {
    render();
  } else {
    showResult(); // never reads questions[3]
  }
});

// Restart: reset everything.
restartButton.addEventListener('click', function () {
  index = 0;
  score = 0;
  answered = false;
  scoreEl.textContent = '';
  resultCard.hidden = true;
  quizCard.hidden = false;
  render();
});

render();
