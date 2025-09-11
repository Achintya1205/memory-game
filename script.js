
let timer; 
let timeBtn;
let time = 0;
let running = false;
let currentMode = "easy";


function startTimer() {
  clearInterval(timer);
  timeBtn.textContent = "Stop";
  time = 0;
  running = true;
  document.getElementById('timer').textContent = `Time: ${time}s`;
  timer = setInterval(() => {
    time++;
    document.getElementById('timer').textContent = `Time: ${time}s`;
  }, 1000);

}

function stopTimer() {
  clearInterval(timer);
  running = false;
  timeBtn.textContent = "Start";

  time = 0;
  document.getElementById('timer').textContent = `Time: 0s`;
}

const emojiSets = {
  easy: [
    '🐱','🐱','🐶','🐶','🦊','🦊','🐸','🐸',
    '🐵','🐵','🐼','🐼','🐷','🐷','🐯','🐯'
  ],
  medium: [
    '🐱','🐱','🐶','🐶','🦊','🦊','🐸','🐸','🐵','🐵','🐼','🐼',
    '🐷','🐷','🐯','🐯','🐰','🐰','🐮','🐮','🐔','🐔','🦁','🦁',
    '🐨','🐨','🐙','🐙','🦄','🦄','🐢','🐢','🐍','🐍','🐧','🐧'
  ],
  hard: [
    '🐱','🐱','🐶','🐶','🦊','🦊','🐸','🐸','🐵','🐵','🐼','🐼',
    '🐷','🐷','🐯','🐯','🐰','🐰','🐮','🐮','🐔','🐔','🦁','🦁',
    '🐨','🐨','🐙','🐙','🦄','🦄','🐢','🐢','🐍','🐍','🐧','🐧',
    '🐴','🐴','🐝','🐝','🦉','🦉','🦖','🦖','🐊','🐊','🦓','🦓',
    '🦒','🦒','🦘','🦘','🦔','🦔','🦕','🦕','🦚','🦚','🦜','🦜',
    '🦩','🦩','🦢','🦢'
  ]
};
const gameBoard = document.getElementById('gameBoard');
let flippedCards = [];
let lockBoard = false;

function currGame(mode = currentMode){
  currentMode = mode;
  gameBoard.innerHTML = '';
  flippedCards = [];
  lockBoard = false;
  gameBoard.classList.remove("easy","medium","hard");
  gameBoard.classList.add(mode);

  stopTimer(); 

  const emojis = [...emojiSets[mode]];
  // Shuffle
  const shuffled = emojis.sort(() => 0.5 - Math.random());

  // Create Cards
  shuffled.forEach(symbol => {
    const card = document.createElement('div');
    card.classList.add('card',mode);
    card.innerHTML = `
      <div class="front"></div>
      <div class="back">${symbol}</div>
    `;
    gameBoard.appendChild(card);

    card.addEventListener('click', () => {
      if (lockBoard || card.classList.contains('flipped')) return;
      card.classList.add('flipped');
      flippedCards.push(card);

      if (flippedCards.length === 2) {
        lockBoard = true;
        const [first, second] = flippedCards;
        const firstSymbol = first.querySelector('.back').textContent;
        const secondSymbol = second.querySelector('.back').textContent;

        if (firstSymbol === secondSymbol){
          flippedCards = [];
          lockBoard = false;
          if (document.querySelectorAll('.card.flipped').length === emojis.length) {
            stopTimer(); 
          }
        }else{
          setTimeout(() => {
            first.classList.remove('flipped');
            second.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false;
          }, 1000);
        }
      }
    });
  });
}
window.onload = () => {                    
  document.getElementById("replayBtn").addEventListener('click', () => {
    stopTimer();
    document.getElementById('timer').textContent = `Time: 0s`;
    currGame();

    document.getElementById('timer').textContent = `Time: 0s`;
  timeBtn.textContent = "Start";  
  running = false;  
  });

  timeBtn = document.getElementById("timerBtn");
  timeBtn.addEventListener("click", () => {
    if(!running){
      startTimer();
    }else{
      stopTimer();
    }
  });

 currGame();
};