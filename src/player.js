import GameBoard from "./gameboard.js";

class Player {
  constructor(type) {
    this.type = type;
    this.board = new GameBoard();
  }

  attack(coords, enemyBoard) {
    return enemyBoard.recieveAttack(coords);
  }

  // Computer move: pick a random square that hasn't been attacked yet.
  randomAttack(enemyBoard) {
    const free = [];
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        if (!enemyBoard.recieveCoordinates.includes(`${row},${col}`)) {
          free.push([row, col]);
        }
      }
    }
    const coords = free[Math.floor(Math.random() * free.length)];
    return this.attack(coords, enemyBoard);
  }
}

export default Player;
