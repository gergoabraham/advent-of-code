import {
  MicrowaveExitCondition,
  microwaveRecurse,
  parseMicrowaveOperations,
} from "./5i.js";

const solver = (input: string): string | number => {
  const operations = parseMicrowaveOperations(input);

  const exitCondition: MicrowaveExitCondition = (state) =>
    state.visited.has(state.currentNumber) || state.currentNumber > 9999;

  const visitedNumbers = microwaveRecurse(operations, exitCondition);

  return visitedNumbers.keys().reduce((sum, num) => sum + num);
};

export default solver;
