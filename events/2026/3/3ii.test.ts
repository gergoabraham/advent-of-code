import solver from "./3ii.js";

describe("3ii", () => {
  it("one square 1", () => {
    const input = `#...#
.....
.....
.....
#...#`;

    solver(input).should.equal(1);
  });

  it("one square 2", () => {
    const input = `.#...
....#
.....
#....
...#.`;

    solver(input).should.equal(1);
  });

  it("one square 3", () => {
    const input = `..#..
.....
#...#
.....
..#..`;

    solver(input).should.equal(1);
  });

  it("six squares 1", () => {
    const input = `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`;

    solver(input).should.equal(6);
  });

  it("six squares 2", () => {
    const input = `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`;

    solver(input).should.equal(6);
  });

  it("196 squares", () => {
    const input = `#######
#######
#######
#######
#######
#######
#######
`;

    solver(input).should.equal(196);
  });
});
