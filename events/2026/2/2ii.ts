const solver = (program: string): string | number => {
  const L = 6;

  // ideal order of instructions is fixed in the object
  const availableInstructions: Record<string, number> = {
    r: 0,
    v: 0,
    b: 0,
    g: 0,
    y: 0,
    o: 0,
  };

  for (const c of program) {
    availableInstructions[c]++;
  }

  let position = 0;
  let stepsBetweenInstructions = L; // starting with 6 steps for 'r'

  for (const [, countOfInstruction] of Object.entries(availableInstructions)) {
    if (countOfInstruction) {
      position += stepsBetweenInstructions + L * (countOfInstruction - 1);

      // the next optimal instruction is L-1 steps at most
      stepsBetweenInstructions = L - 1;
    } else {
      // and if it's not available, the next one is even less steps
      stepsBetweenInstructions--;
    }
  }

  return position;
};

export default solver;
