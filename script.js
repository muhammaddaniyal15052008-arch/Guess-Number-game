const inputNumber = document.getElementById('input-number');
const resultDisplay = document.getElementById('result');
const guessBtn = document.getElementById('guess-btn');
const scorepara = document.getElementById('score');
const generatedNum = document.getElementById('generated-num');
let score = 0;
function game() {
  const raw = inputNumber.value.trim();
  const guess = Number(raw);
  if (!raw || !Number.isInteger(guess) || guess < 0 || guess > 5) {
    generatedNum.textContent = '';
    resultDisplay.textContent = 'Enter a whole number from 0 to 5.';
    return;
  }
  const randomNumber = Math.floor(Math.random()*6);
  generatedNum.textContent = 'Generated Number = ' + randomNumber;
  if (guess === randomNumber) { score += 1; resultDisplay.textContent = 'You won 🥳'; }
  else { resultDisplay.textContent = 'Incorrect number!'; }
  scorepara.textContent = 'Score: ' + score;
  inputNumber.value = '';
}
guessBtn.addEventListener('click', game);
inputNumber.addEventListener('keydown', event => { if (event.key === 'Enter') game(); });
