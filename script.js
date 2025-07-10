const quotes = [
  "Practice makes perfect",
  "JavaScript is fun to learn",
  "Typing fast is a useful skill",
  "Consistency leads to success",
  "Frontend development is creative"
];

const quoteEl = document.getElementById("quote");
const inputArea = document.getElementById("input-area");
const startBtn = document.getElementById("start-btn");
const doneBtn = document.getElementById("done-btn");
const wpmEl = document.getElementById("wpm");
const mistakesEl = document.getElementById("mistakes");

let startTime, endTime, currentQuote = "";

startBtn.addEventListener("click", () => {
  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.innerText = currentQuote;

  inputArea.disabled = false;
  inputArea.value = "";
  inputArea.focus();

  wpmEl.innerText = "";
  mistakesEl.innerText = "";

  startTime = new Date().getTime();

  doneBtn.disabled = false;
  startBtn.disabled = true;
});

doneBtn.addEventListener("click", () => {
  endTime = new Date().getTime();
  const totalTime = (endTime - startTime) / 1000;

  const typedText = inputArea.value;
  const wordCount = typedText.trim().split(" ").length;

  const speed = Math.round((wordCount / totalTime) * 60);
  const errors = calculateMistakes(currentQuote, typedText);

  wpmEl.innerText = `Typing Speed: ${speed} WPM`;
  mistakesEl.innerText = `Mistakes: ${errors}`;

  inputArea.disabled = true;
  doneBtn.disabled = true;
  startBtn.disabled = false;
});

function calculateMistakes(original, typed) {
  let mistakes = 0;
  const oWords = original.trim().split(" ");
  const tWords = typed.trim().split(" ");

  for (let i = 0; i < oWords.length; i++) {
    if (oWords[i] !== tWords[i]) {
      mistakes++;
    }
  }

  return mistakes;
}
