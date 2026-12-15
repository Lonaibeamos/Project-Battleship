import GameBoard from "./gameboard.js";
class Player {
  constructor(type) {
    this.type = type;
    this.board = new GameBoard();
  }
  attack(coords, enemyBoard) {
    return enemyBoard.recieveAttack(coords);
  }
}

export default Player;
