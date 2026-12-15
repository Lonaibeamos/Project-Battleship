import { toggleMute } from "./sound.js";

export function setStatus(text) {
  document.getElementById("status").textContent = text;
}

export function initMute() {
  const button = document.getElementById("mute");
  button.addEventListener("click", () => {
    button.textContent = toggleMute() ? "Sound off" : "Sound on";
  });
}

// Draws one board. showShips = true for your own board, false for the enemy's.
// Enemy ships stay hidden until they are sunk.
export function renderBoard(board, container, showShips) {
  container.innerHTML = "";
  const attacked = board.recieveCoordinates;
  const shipSquares = board.ships.flatMap((entry) => entry.coordinates);

  const layer = document.createElement("div");
  layer.className = "ships";
  for (const entry of board.ships) {
    if (!showShips && !entry.ship.isSunk()) continue;
    const squares = entry.coordinates;
    const [row, col] = squares[0].split(",").map(Number);
    const lastRow = Number(squares[squares.length - 1].split(",")[0]);
    const vertical = lastRow > row;
    const ship = document.createElement("div");
    ship.className = vertical ? "ship v" : "ship";
    ship.style.setProperty("--r", row);
    ship.style.setProperty("--c", col);
    ship.style.setProperty("--w", vertical ? 1 : squares.length);
    ship.style.setProperty("--h", vertical ? squares.length : 1);
    layer.appendChild(ship);
  }
  container.appendChild(layer);

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const key = `${row},${col}`;
      const cell = document.createElement(showShips ? "div" : "button");
      cell.className = "cell";
      cell.dataset.row = row;
      cell.dataset.col = col;
      if (attacked.includes(key)) {
        cell.classList.add(shipSquares.includes(key) ? "hit" : "miss");
        if (!showShips) cell.disabled = true;
      }
      container.appendChild(cell);
    }
  }
}

// One button per ship still to place, e.g. "■■■■■" for the size-5 ship.
export function renderFleet(sizes, selected, onPick) {
  const box = document.getElementById("fleet");
  box.innerHTML = "";
  sizes.forEach((size, i) => {
    const button = document.createElement("button");
    button.textContent = "■".repeat(size);
    button.className = i === selected ? "pick on" : "pick";
    button.addEventListener("click", () => onPick(i));
    box.appendChild(button);
  });
}

export function clearPreview(container) {
  container
    .querySelectorAll(".preview, .bad")
    .forEach((cell) => cell.classList.remove("preview", "bad"));
}

// Highlights the squares a ship would cover: blue if it fits, red if not.
export function showPreview(container, squares, fits) {
  clearPreview(container);
  for (const square of squares) {
    const [row, col] = square.split(",");
    container
      .querySelector(`[data-row="${row}"][data-col="${col}"]`)
      ?.classList.add(fits ? "preview" : "bad");
  }
}
