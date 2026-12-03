import solver from "./3i.js";

describe("3i", () => {
  it("one square", () => {
    const input = `#.###
.##.#
##.##
.#.#.
.##.#`;

    solver(input).should.equal(1);
  });

  it("two squares", () => {
    const input = `#..#
.##.
.##.
#..#`;

    solver(input).should.equal(2);
  });

  it("two squares 2", () => {
    const input = `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`;

    solver(input).should.equal(2);
  });

  it("five squares", () => {
    const input = `#.#.#
.....
#.#.#
.....
#.#.#`;

    solver(input).should.equal(5);
  });

  it("thirty squares", () => {
    const input = `#####
#####
#####
#####
#####`;

    solver(input).should.equal(30);
  });
});
