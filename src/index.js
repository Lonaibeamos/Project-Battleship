import "./style.css";
import Player from "./player.js";
import Ship from "./ship.js";
import {
  renderBoard,
  setStatus,
  initMute,
  renderFleet,
  showPreview,
  clearPreview,
} from "./dom.js";
import { playSound } from "./sound.js";

const FLEET = [5, 4, 3, 3, 2];
const human = new Player("human");
const computer = new Player("computer");

const playerBoardEl = document.getElementById("player-board");
const enemyBoardEl = document.getElementById("enemy-board");
const setupEl = document.getElementById("setup");
const rotateBtn = document.getElementById("rotate");

let phase = "setup"; // setup -> player -> computer -> over
let remaining = [...FLEET]; // ship sizes still to place
let selected = 0; // index into remaining
let direction = "horizontal"; // X = horizontal, Y = vertical

const MESSAGES = {
  you: {
    sunk: "You sunk an enemy ship!",
    hit: "Direct hit!",
    miss: "Splash. Nothing there.",
  },
  enemy: {
    sunk: "They sunk one of your ships!",
    hit: "They hit your ship!",
    miss: "They missed.",
  },
};

const countSunk = (board) =>
  board.ships.filter((entry) => entry.ship.isSunk()).length;

function result(hit, sunkNow) {
  if (sunkNow) return "sunk";
  return hit ? "hit" : "miss";
}

function render() {
  renderBoard(human.board, playerBoardEl, true);
  renderBoard(computer.board, enemyBoardEl, phase === "over");
}

function showFleet() {
  renderFleet(remaining, selected, (i) => {
    selected = i;
    showFleet();
  });
}

function startBattle() {
  phase = "player";
  setupEl.hidden = true;
  playerBoardEl.classList.remove("placing");
  enemyBoardEl.classList.remove("locked");
  setStatus("All ships in position. Fire when ready, General!");
}

function endGame(text, sound) {
  phase = "over";
  render();
  setStatus(text);
  playSound(sound);
}

// --- Setup phase: place your ships ---
function placeAt(row, col) {
  const ship = new Ship(remaining[selected]);
  if (!human.board.placeShip(ship, [row, col], direction)) {
    setStatus("Can't place a ship there, General.");
    return;
  }
  remaining.splice(selected, 1);
  selected = 0;
  render();
  if (remaining.length === 0) {
    startBattle();
  } else {
    showFleet();
    setStatus("Ship placed. Choose the next one.");
  }
}

playerBoardEl.addEventListener("click", (event) => {
  const cell = event.target.closest(".cell");
  if (cell && phase === "setup") {
    placeAt(Number(cell.dataset.row), Number(cell.dataset.col));
  }
});

playerBoardEl.addEventListener("mouseover", (event) => {
  const cell = event.target.closest(".cell");
  if (!cell || phase !== "setup") return;
  const start = [Number(cell.dataset.row), Number(cell.dataset.col)];
  const size = remaining[selected];
  showPreview(
    playerBoardEl,
    human.board.squaresFor(size, start, direction),
    human.board.canPlace(size, start, direction),
  );
});

playerBoardEl.addEventListener("mouseleave", () => clearPreview(playerBoardEl));

rotateBtn.addEventListener("click", () => {
  direction = direction === "horizontal" ? "vertical" : "horizontal";
  rotateBtn.textContent =
    direction === "horizontal" ? "Direction: X (across)" : "Direction: Y (down)";
});

document.getElementById("random").addEventListener("click", () => {
  human.board.placeRandomly(remaining.map((size) => new Ship(size)));
  remaining = [];
  render();
  startBattle();
});

document
  .getElementById("restart")
  .addEventListener("click", () => location.reload());

// --- Battle phase: you fire, then the computer fires ---
enemyBoardEl.addEventListener("click", (event) => {
  const cell = event.target.closest("button.cell");
  if (!cell || phase !== "player") return;

  const before = countSunk(computer.board);
  const coords = [Number(cell.dataset.row), Number(cell.dataset.col)];
  const hit = human.attack(coords, computer.board);
  const outcome = result(hit, countSunk(computer.board) > before);

  if (computer.board.areAllSunk()) {
    endGame("Enemy fleet destroyed. Victory, General!", "win");
    return;
  }
  render();
  playSound(outcome);
  setStatus(MESSAGES.you[outcome]);
  phase = "computer";
  setTimeout(computerTurn, 800);
});

function computerTurn() {
  const before = countSunk(human.board);
  const hit = computer.randomAttack(human.board);
  const outcome = result(hit, countSunk(human.board) > before);

  if (human.board.areAllSunk()) {
    endGame("Your fleet is sunk. Defeat, General.", "lose");
    return;
  }
  render();
  playSound(outcome);
  setStatus(MESSAGES.enemy[outcome]);
  phase = "player";
}

// --- Start ---
computer.board.placeRandomly(FLEET.map((size) => new Ship(size)));
enemyBoardEl.classList.add("locked");
playerBoardEl.classList.add("placing");
initMute();
render();
showFleet();
setStatus("Place your ships, General. Pick a ship, choose a direction, click your waters.");
