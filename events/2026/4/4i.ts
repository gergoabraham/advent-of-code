const solver = (input: string): string | number => {
  const barcodes: string[] = input.split("\n");

  let totalCost = 0;
  for (const barcode of barcodes) {
    totalCost += findTheMinimumInstructionLength(barcode);
  }

  return totalCost;
};

export default solver;

export const findTheMinimumInstructionLength = (barcode: string) => {
  const barcodeColors = new Set(barcode);
  if (barcodeColors.size === 1) {
    return 1;
  }

  const lowerBoundary = barcodeColors.size - 1;

  for (let length = lowerBoundary; length < barcode.length; length++) {
    if (checkWithInstructionLength(length, barcode)) {
      return length;
    }
  }

  return barcode.length;
};

const checkWithInstructionLength = (cost: number, barcode: string) => {
  const instruction: Array<string | null> = new Array(cost).fill(null);

  for (let i = 0; i < barcode.length; i++) {
    const isColorUnreadable = barcode[i] === "?";
    if (isColorUnreadable) {
      continue;
    }

    const hasNoInstructionYet = !instruction[i % cost];
    const requiredInstruction = barcode[i];
    if (hasNoInstructionYet) {
      instruction[i % cost] = requiredInstruction;
      continue;
    }

    const existingInstruction = instruction[i % cost];
    if (requiredInstruction !== existingInstruction) {
      return false;
    }
  }

  return true;
};
