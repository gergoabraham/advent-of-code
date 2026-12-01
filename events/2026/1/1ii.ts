import { calculateFrequencyArray } from "./1i";

const solver = (input: string): string | number => {
  const frequencyArray = calculateFrequencyArray(input);
  const l = frequencyArray.length;

  return (
    frequencyArray[l - 1][0] *
    frequencyArray[l - 2][0] *
    frequencyArray[l - 3][0]
  );
};

export default solver;
