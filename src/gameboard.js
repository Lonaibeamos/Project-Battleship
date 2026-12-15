class GameBoard {
  constructor() {
    this.missedArray = [];
    this.ships = [];
    this.recieveCoordinates = [];
  }

  getMissedAttack() {
    return this.missedArray;
  }

  // The "row,col" squares a ship would cover, e.g. length 3 at [0,1] vertical.
  squaresFor(length, [row, col], direction) {
    const squares = [];
    for (let i = 0; i < length; i++) {
      squares.push(
        direction === "vertical" ? `${row + i},${col}` : `${row},${col + i}`,
      );
    }
    return squares;
  }

  // True if every square is on the 10x10 board and not already taken.
  canPlace(length, start, direction) {
    const taken = this.ships.flatMap((entry) => entry.coordinates);
    return this.squaresFor(length, start, direction).every((square) => {
      const [row, col] = square.split(",").map(Number);
      const onBoard = row >= 0 && row < 10 && col >= 0 && col < 10;
      return onBoard && !taken.includes(square);
    });
  }

  placeShip(ship, start, direction = "vertical") {
    if (!this.canPlace(ship.length, start, direction)) return false;
    const entry = {
      coordinates: this.squaresFor(ship.length, start, direction),
      ship,
    };
    this.ships.push(entry);
    return entry;
  }

  // Keeps trying random spots until each ship fits.
  placeRandomly(ships) {
    for (const ship of ships) {
      let placed = false;
      while (!placed) {
        const start = [
          Math.floor(Math.random() * 10),
          Math.floor(Math.random() * 10),
        ];
        const direction = Math.random() < 0.5 ? "horizontal" : "vertical";
        placed = this.placeShip(ship, start, direction);
      }
    }
  }

  recieveAttack(coords) {
    const attack = coords.toString();
    if (this.recieveCoordinates.includes(attack)) return false;
    this.recieveCoordinates.push(attack);
    for (const entry of this.ships) {
      if (entry.coordinates.includes(attack)) {
        entry.ship.hit();
        return true;
      }
    }
    this.missedArray.push(attack);
    return false;
  }

  areAllSunk() {
    return (
      this.ships.length > 0 && this.ships.every((entry) => entry.ship.isSunk())
    );
  }
}

export default GameBoard;
