const solver = (input: string): string | number => {
  const frequencyArray = calculateFrequencyArray(input);

  return frequencyArray[0][0] * frequencyArray[1][0] * frequencyArray[2][0];
};

export default solver;

export const calculateFrequencyArray = (input: string): Array<[number, number]> => {
  const ids = input.split("\n").map((x) => +x);

  const frequencyMap = ids.reduce(
    (acc, id) => acc.set(id, (acc.get(id) ?? 0) + 1),
    new Map<number, number>(),
  );

  const frequencyArray = [...frequencyMap.entries()];
  frequencyArray.sort((a, b) => b[1] - a[1]);

  return frequencyArray;
};
