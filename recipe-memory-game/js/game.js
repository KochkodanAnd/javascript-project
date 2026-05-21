const gameBoard = document.getElementById("gameBoard");
const movesElement = document.getElementById("moves");
const pairsElement = document.getElementById("pairs");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");

let cards = [];
let firstCard = null;
let secondCard = null;
let moves = 0;
let pairs = 0;
let lockBoard = false;

function startGame() {
  cards = shuffleCards([...ingredients, ...ingredients]);

  gameBoard.innerHTML = "";
  moves = 0;
  pairs = 0;
  firstCard = null;
  secondCard = null;
  lockBoard = false;

  movesElement.textContent = moves;
  pairsElement.textContent = pairs;
  message.classList.add("hidden");

  cards.forEach(function (ingredient) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.id = ingredient.id;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">
          <div class="emoji">${ingredient.emoji}</div>
          <div class="name">${ingredient.name}</div>
        </div>
      </div>
    `;

    card.addEventListener("click", function () {
      openCard(card);
    });

    gameBoard.appendChild(card);
  });
}

function shuffleCards(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[randomIndex];
    shuffled[randomIndex] = temp;
  }

  return shuffled;
}

function openCard(card) {
  if (lockBoard || card === firstCard || card.classList.contains("matched")) {
    return;
  }

  card.classList.add("open");

  if (firstCard === null) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;
  movesElement.textContent = moves;

  checkCards();
}

function checkCards() {
  const firstId = firstCard.dataset.id;
  const secondId = secondCard.dataset.id;

  if (firstId === secondId) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    pairs++;
    pairsElement.textContent = pairs;

    resetSelectedCards();

    if (pairs === ingredients.length) {
      message.classList.remove("hidden");
    }
  } else {
    lockBoard = true;

    setTimeout(function () {
      firstCard.classList.remove("open");
      secondCard.classList.remove("open");
      resetSelectedCards();
    }, 900);
  }
}

function resetSelectedCards() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function setupGameEvents() {
  restartBtn.addEventListener("click", startGame);
}
