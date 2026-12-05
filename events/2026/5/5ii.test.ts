import solver from "./5ii.js";

describe("5ii", () => {
  it("first", () => {
    const input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

    solver(input).should.equal(35332647);
  });
});
