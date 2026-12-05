const solver = (input: string): string | number => {
  const operations: MicrowaveOperations = parseMicrowaveOperations(input);

  const exitCondition: MicrowaveExitCondition = (state) =>
    state.pressesCount === 4;

  const visitedNumbers = microwaveRecurse(operations, exitCondition);

  return visitedNumbers.keys().reduce((sum, num) => sum + num);
};

type MicrowaveOperations = Array<(input: number) => number>;
type MicrowaveState = {
  pressesCount: number;
  currentNumber: number;
  visited: Set<number>;
};
export type MicrowaveExitCondition = (state: MicrowaveState) => boolean;

export const microwaveRecurse = (
  operations: MicrowaveOperations,
  exitCondition: MicrowaveExitCondition,
  state: MicrowaveState = {
    pressesCount: 0,
    currentNumber: 0,
    visited: new Set<number>(),
  },
) => {
  if (exitCondition(state)) {
    return state.visited;
  }

  state.visited.add(state.currentNumber);

  for (const operation of operations) {
    const nextState = {
      pressesCount: state.pressesCount + 1,
      currentNumber: operation(state.currentNumber),
      visited: state.visited,
    };
    microwaveRecurse(operations, exitCondition, nextState);
  }

  return state.visited;
};

export const parseMicrowaveOperations = (input: string): MicrowaveOperations =>
  input
    .split(" ")
    .map((str) => str.replaceAll(/[\[\]]/g, ""))
    .map((operation) => {
      if (operation === "bksp") {
        return (input) => +input.toString().slice(0, -1);
      } else if (operation === "oct") {
        return (input) => +input.toString(8);
      } else if (operation.match(/^\d+$/)) {
        return (input) => +`${input.toString()}${operation}`;
      } else if (operation.match(/^\*\d+$/)) {
        const multiplier = +operation.match(/\d+$/)!;
        return (input) => input * multiplier;
      } else if (operation.match(/^\/\d+$/)) {
        const divider = +operation.match(/\d+$/)!;
        return (input) => Math.floor(input / divider);
      } else if (operation.match(/^\d+->\d+$/)) {
        const A = operation.match(/^\d+/)!.toString();
        const B = operation.match(/\d+$/)!.toString();

        return (input) => +input.toString().replaceAll(A, B);
      }

      return () => 0;
    });

export default solver;
