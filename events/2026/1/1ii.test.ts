import solver from "./1ii.js";

const input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

it("1ii", () => {
  solver(input).should.equal(193050);
});
