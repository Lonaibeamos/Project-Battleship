import Player from "./player.js";
import GameBoard from "./gameboard.js";
import Ship from "./ship.js";
describe("player class", () => {
  test("creating player with a clear distinct playboard", () => {
    let player1 = new Player("human");
    let player2 = new Player("computer");
    expect(player1.board).toBeInstanceOf(GameBoard);
    expect(player2.board).not.toBe(player1.board);
  });
  test("has the enemy ship sunk yet", () => {
    let player1 = new Player("humanA");
    let player2 = new Player("humanB");
    let ship2 = new Ship(1);
    let gameboard2 = new GameBoard();
    gameboard2.placeShip(ship2, [0, 0], "horizontal");
    player1.attack([0, 0], player2.board);
    expect(ship2.isSunk()).toBe(false);
  });
  test("attacking an empty square records miss on enemy board only", () => {
    let player1 = new Player("playerA");
    let player2 = new Player("playerB");
    player1.attack([5, 5], player2.board);
    expect(player2.board.getMissedAttack()).toContain("5,5");
    expect(player1.board.getMissedAttack()).toEqual([]);
  });
});
