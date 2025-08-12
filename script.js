
const emojis = ['🐱','🐱','🐶','🐶','🦊','🦊','🐸','🐸','🐵','🐵','🐼','🐼','🐷','🐷','🐯','🐯'];
const gameBoard = document.getElementById('gameBoard');
let flippedCards = [];
let lockBoard = false;

function currGame(){
  gameBoard.innerHTML = '';
  flippedCards = [];
  lockBoard = false;
// Shuffle
const shuffled = emojis.sort(() => 0.5 - Math.random());

// Create Cards
shuffled.forEach(symbol => {
  const card = document.createElement('div');
  card.classList.add('card');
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

      if (firstSymbol === secondSymbol) {
        flippedCards = [];
        lockBoard = false;
      } else {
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
document.getElementById("replayBtn").addEventListener('click', currGame);

currGame();