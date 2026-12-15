import GameBoard from "./gameboard.js";
import Player from "./player.js";
import Ship from "./ship.js";

describe("placing ships", () => {
  test("refuses a ship that runs off the board", () => {
    const board = new GameBoard();
    expect(board.placeShip(new Ship(3), [0, 8], "horizontal")).toBe(false);
    expect(board.ships).toEqual([]);
  });

  test("refuses a ship that overlaps another", () => {
    const board = new GameBoard();
    board.placeShip(new Ship(3), [0, 0], "horizontal");
    expect(board.placeShip(new Ship(2), [0, 2], "vertical")).toBe(false);
    expect(board.ships.length).toBe(1);
  });

  test("accepts a ship that fits exactly in the last row", () => {
    const board = new GameBoard();
    expect(board.placeShip(new Ship(2), [9, 8], "horizontal")).toBeTruthy();
  });

  test("placeRandomly places every ship without overlap", () => {
    const board = new GameBoard();
    board.placeRandomly([5, 4, 3, 3, 2].map((size) => new Ship(size)));
    const squares = board.ships.flatMap((entry) => entry.coordinates);
    expect(squares.length).toBe(17);
    expect(new Set(squares).size).toBe(17);
  });
});

describe("computer attacks", () => {
  test("never attacks the same square twice", () => {
    const computer = new Player("computer");
    const enemy = new Player("human");
    for (let i = 0; i < 100; i++) computer.randomAttack(enemy.board);
    expect(new Set(enemy.board.recieveCoordinates).size).toBe(100);
  });
});
