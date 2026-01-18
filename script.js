const inputNumber = document.getElementById('input-number');
const resultDisplay = document.getElementById('result');
const guessBtn = document.getElementById('guess-btn');
const scorepara = document.getElementById('score');
const generatedNum = document.getElementById('generated-num');

function resetGame() {
  // Tab to edit
  inputNumber.value = '';
}




function game() {
  // Tab to edit
  const randomNumber = Math.floor(Math.random()*6);
  console.log(randomNumber)
  generatedNum.innerText = 'Generated Number = '+ randomNumber;
  
  if (inputNumber.value != '') {
    
    if (inputNumber.value == randomNumber) {
      
  resultDisplay.innerText = 'You won🥳';
  resetGame();
} else {
  resultDisplay.innerText = 'Incorrect number!!!'
  resetGame();
}
} else {
  resultDisplay.innerText=('Enter number first!!!')
}
  
}

guessBtn.addEventListener('click', () => {
  game();
});

inputNumber.addEventListener('keydown', function(e) {
  // Tab to edit
  if (e.key==='Enter') {
    game();
  }
});