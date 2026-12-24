const WINNING_SCORE = 50;

const state = {
  scores: [0, 0],
  roundScore: 0,
  currentPlayer: 0,
  finished: false
};

const elements = {
  playerScores: [
    document.querySelector("#player-one-score"),
    document.querySelector("#player-two-score")
  ],
  playerCards: [
    document.querySelector("#player-one-card"),
    document.querySelector("#player-two-card")
  ],
  playerTurns: [
    document.querySelector("#player-one-turn"),
    document.querySelector("#player-two-turn")
  ],
  dice: document.querySelector("#dice-values"),
  roundScore: document.querySelector("#round-score"),
  message: document.querySelector("#game-message"),
  roll: document.querySelector("#roll-button"),
  hold: document.querySelector("#hold-button"),
  restart: document.querySelector("#restart-button")
};

function render() {
  state.scores.forEach((score, index) => {
    elements.playerScores[index].textContent = String(score);
    elements.playerCards[index].classList.toggle(
      "active",
      !state.finished && state.currentPlayer === index
    );
    elements.playerTurns[index].textContent =
      state.finished ? (state.scores[index] >= WINNING_SCORE ? "Winner" : "Game over") :
      (state.currentPlayer === index ? "Your turn" : "Waiting");
  });

  elements.roundScore.textContent = String(state.roundScore);
  elements.roll.disabled = state.finished;
  elements.hold.disabled = state.finished || state.roundScore === 0;
}

function passTurn(message) {
  state.roundScore = 0;
  state.currentPlayer = 1 - state.currentPlayer;
  elements.message.textContent = message;
  render();
}

function rollDice() {
  if (state.finished) return;

  const dieOne = Math.floor(Math.random() * 6) + 1;
  const dieTwo = Math.floor(Math.random() * 6) + 1;
  elements.dice.textContent = `${dieOne} and ${dieTwo}`;

  if ([dieOne, dieTwo].some((value) => value === 1 || value === 6)) {
    passTurn(`Player ${state.currentPlayer + 1} rolled a 1 or 6. The round score was lost; the turn passes.`);
    return;
  }

  state.roundScore += dieOne + dieTwo;
  elements.message.textContent = `Player ${state.currentPlayer + 1}, you can roll again or hold your points.`;
  render();
}

function holdScore() {
  if (state.finished || state.roundScore === 0) return;

  const player = state.currentPlayer;
  state.scores[player] += state.roundScore;
  state.roundScore = 0;

  if (state.scores[player] >= WINNING_SCORE) {
    state.finished = true;
    elements.message.textContent = `Player ${player + 1} wins! Select Restart to play again.`;
    render();
    return;
  }

  state.currentPlayer = 1 - player;
  elements.message.textContent = `Player ${player + 1} banked their points. Player ${state.currentPlayer + 1}, it's your turn.`;
  render();
}

function restartGame() {
  state.scores = [0, 0];
  state.roundScore = 0;
  state.currentPlayer = 0;
  state.finished = false;
  elements.dice.textContent = "—";
  elements.message.textContent = "Player 1 starts. Good luck!";
  render();
}

elements.roll.addEventListener("click", rollDice);
elements.hold.addEventListener("click", holdScore);
elements.restart.addEventListener("click", restartGame);

render();
