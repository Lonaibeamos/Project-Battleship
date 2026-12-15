import GameBoard from "./gameboard.js";
import Ship from "./ship.js";
describe("does the gameboard have miss attacks", () => {
  test("have no miss attacks", () => {
    let gameboard = new GameBoard();
    expect(gameboard.getMissedAttack()).toEqual([]);
  });
  test("sink a ship after recieving enough attacks", () => {
    let board1 = new GameBoard();
    let smallShip = new Ship(1);
    board1.placeShip(smallShip, [0, 0]);
    expect(smallShip.isSunk()).toBe(false);
    board1.recieveAttack([0, 0]);
    expect(smallShip.isSunk()).toBe(true);
  });
  test("records missed attacks when target coordinates hit empty spaces", () => {
    let board1 = new GameBoard();
    let ship = new Ship(1);
    board1.placeShip(ship, [3, 4]);
    board1.recieveAttack([0, 0]);
    expect(board1.getMissedAttack()).toEqual(["0,0"]);
  });
  test("Are All ships sunk?", () => {
    let gameboard = new GameBoard();
    let ship1 = new Ship(1);
    let ship2 = new Ship(1);

    gameboard.placeShip(ship1, [0, 0]);
    gameboard.placeShip(ship2, [3, 4]);

    expect(gameboard.areAllSunk()).toBe(false);

    gameboard.recieveAttack([0, 0]);
    expect(ship1.isSunk()).toBe(true);
    expect(gameboard.areAllSunk()).toBe(false);

    gameboard.recieveAttack([3, 4]);
    expect(ship2.isSunk()).toBe(true);
    expect(gameboard.areAllSunk()).toBe(true);
  });
  test("brand-new board with no ships reports areAllSunk as false", () => {
    let gameboard = new GameBoard();
    expect(gameboard.areAllSunk()).toBe(false);
  });
  test("testing a length-3 ship placed vertically", () => {
    let gameboard = new GameBoard();
    let verticalShip = new Ship(3);
    gameboard.placeShip(verticalShip, [0, 1], "vertical");

    gameboard.recieveAttack([0, 1]);
    expect(verticalShip.isSunk()).toBe(false);
    gameboard.recieveAttack([1, 1]);
    expect(verticalShip.isSunk()).toBe(false);
    gameboard.recieveAttack([2, 1]);
    expect(verticalShip.isSunk()).toBe(true);
  });
  test("testing a length-3 ship placed horizontally", () => {
    let gameboard = new GameBoard();
    let HorizontalShip = new Ship(3);
    gameboard.placeShip(HorizontalShip, [0, 1], "horizontal");

    gameboard.recieveAttack([0, 1]);
    expect(HorizontalShip.isSunk()).toBe(false);
    gameboard.recieveAttack([0, 2]);
    expect(HorizontalShip.isSunk()).toBe(false);
    gameboard.recieveAttack([0, 3]);
    expect(HorizontalShip.isSunk()).toBe(true);
  });
  test("Attacking length-n ship on the same place n amount of times", () => {
    let gameboard = new GameBoard();
    let ship = new Ship(3);
    gameboard.placeShip(ship, [0, 1], "horizontal");
    gameboard.recieveAttack([0, 1]);
    gameboard.recieveAttack([0, 1]);
    gameboard.recieveAttack([0, 1]);
    expect(ship.isSunk()).toBe(false);
  });
});
