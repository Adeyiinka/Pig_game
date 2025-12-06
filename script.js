'use strict';
// Saving Player element into a variable
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

// Saving Player total score elements
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');

// Dice Element
const diceEl = document.querySelector('.dice');

// Button Elements
const btnNewGame = document.querySelector('.btn--new');
const btnRollDice = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

// Current score element
const currentScore0EL = document.getElementById('current--0');
const currentScore1EL = document.getElementById('current--1');

// Declaring variables
let scores, currentScore, activePlayer, playing;

// function to hide dice
function hideDice() {
  diceEl.classList.add('hidden');
}

// function to show dice
function showDice() {
  diceEl.classList.remove('hidden');
}

// function to switch player
function switchPlayer() {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
}

// function to reset the game
function init() {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  currentScore0EL.textContent = 0;
  currentScore1EL.textContent = 0;

  hideDice();
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player1El.classList.remove('player--active');
  player0El.classList.add('player--active');
}

// Calling function init to reset the game before playing
init();

// Event listener for when roll dice button is clicked
btnRollDice.addEventListener('click', function () {
  if (playing) {
    // Generate a dice number between 1 to 6
    const dice = Math.trunc(Math.random() * 6) + 1;
    // hide the dice img
    showDice();
    // updating the img src attribute to match the dice rolled
    diceEl.src = `dice-${dice}.png`;

    if (dice !== 1) {
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      // switch player if dice === 1
      switchPlayer();
    }
  }
});

// Event listener for when hold button is clicked
btnHold.addEventListener('click', function () {
  // Add current score to active players total score
  if (playing) {
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    hideDice();

    // Active player wins when score >= 50
    if (scores[activePlayer] >= 50) {
      playing = false;
      hideDice();
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    } else {
      switchPlayer();
    }
  }
});

// Event listener to reset the game to default on new game button click
btnNewGame.addEventListener('click', init);
