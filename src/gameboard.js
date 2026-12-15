class GameBoard {
  constructor() {
    this.missedArray = new Array();
    this.ships = [];
    this.recieveCoordinates = [];
  }
  getMissedAttack() {
    return this.missedArray;
  }

  placeShip(obj, arr, direction = "vertical") {
    let [row, col] = arr;
    let coords = [];
    for (let i = 0; i < obj.length; i++) {
      if (direction === "vertical") {
        coords.push(`${row + i},${col}`);
      } else if (direction === "horizontal") {
        coords.push(`${row},${col + i}`);
      } else {
        return "only put 'horizontal' or 'vertical'";
      }
    }
    let storage = {
      coordinates: coords,
      ship: obj,
    };
    this.ships.push(storage);

    return storage;
  }
  recieveAttack(arr) {
    let attack = arr.toString();
    if (this.recieveCoordinates.includes(attack)) return false;
    this.recieveCoordinates.push(attack);
    for (let shipEntry of this.ships) {
      if (shipEntry.coordinates.includes(attack)) {
        shipEntry.ship.hit();
        return true;
      }
    }
    this.missedArray.push(attack);
    return false;
  }
  areAllSunk() {
    if (this.ships.length === 0) return false;
    for (let sinkShips of this.ships) {
      if (!sinkShips.ship.isSunk()) {
        return false;
      }
    }
    return true;
  }
}

export default GameBoard;
