import Ship from "./ship.js";
describe("a ship remembers its length", () => {
  test("length of ship is 5", () => {
    let myShip = new Ship(5);
    expect(myShip.length).toBe(5);
  });
  test("length of ship is 3", () => {
    let myShip = new Ship(3);
    expect(myShip.length).toBe(3);
  });
});

describe("hit tracking", () => {
  let myShip = new Ship(3);
  test("hit the ship", () => {
    myShip.hit();
    expect(myShip.hits).toBe(1);
    myShip.hit();
    expect(myShip.hits).toBe(2);
  });
});

describe("did the ship sunk", () => {
  test("returns true if ship sunks", () => {
    let myShip = new Ship(3);
    myShip.hit();
    expect(myShip.isSunk()).toBe(false);
    myShip.hit();
    expect(myShip.isSunk()).toBe(false);
    myShip.hit();
    expect(myShip.isSunk()).toBe(true);
    myShip.hit();
    expect(myShip.isSunk()).toBe(true);
  });
});
