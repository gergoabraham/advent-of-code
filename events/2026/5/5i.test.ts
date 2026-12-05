import solver, { parseMicrowaveOperations } from "./5i.js";

describe("5i", () => {
  it("[3]", () => {
    parseMicrowaveOperations("[3]")[0](55).should.equal(553);
  });

  it("[bksp]", () => {
    parseMicrowaveOperations("[bksp]")[0](666).should.equal(66);
  });

  it("[oct]", () => {
    parseMicrowaveOperations("[oct]")[0](123).should.equal(173);
  });

  it("[*7]", () => {
    parseMicrowaveOperations("[*7]")[0](13).should.equal(91);
  });

  it("[/3]", () => {
    parseMicrowaveOperations("[/3]")[0](666).should.equal(222);
    parseMicrowaveOperations("[/3]")[0](10).should.equal(3);
  });

  it("[4->6]", () => {
    parseMicrowaveOperations("[4->6]")[0](54614).should.equal(56616);
  });

  it("first", () => {
    const input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

    solver(input).should.equal(4268);
  });
});
