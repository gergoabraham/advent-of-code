import { findTheMinimumInstructionLength } from "./4i.js";

const solver = (input: string): string | number => {
  const barcode = input.replaceAll("\n", "");

  return findTheMinimumInstructionLength(barcode);
};

export default solver;
