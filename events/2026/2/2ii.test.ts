import solver from "./2ii.js";

describe("2ii", () => {
  it("rybryb", () => {
    solver("rybryb").should.equal(32);
  });

  it("vrvbvg", () => {
    solver("vrvbvg").should.equal(33);
  });

  it("groovyyoyo", () => {
    solver("groovyyoyo").should.equal(55);
  });

  it("roygbvroygbvroygbv", () => {
    solver("roygbvroygbvroygbv").should.equal(103);
  });
});
