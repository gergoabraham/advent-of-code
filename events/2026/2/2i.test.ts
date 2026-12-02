import solver from "./2i";

describe("2i", () => {
  it("obbvb", () => {
    solver("obbvb").should.equal(16);
  });

    it("roygbv", () => {
    solver("roygbv").should.equal(11);
  });

    it("vbgyor", () => {
    solver("vbgyor").should.equal(30);
  });

    it("vvvvvv", () => {
    solver("vvvvvv").should.equal(35);
  });
});
