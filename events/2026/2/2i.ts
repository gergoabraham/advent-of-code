const WAYPOINTS_INDICES: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};
const L = 6;

const solver = (program: string): string | number => {
  let position = 0;

  for (const c of program) {
    const currentIndex = position % L;
    const targetIndex = WAYPOINTS_INDICES[c];

    if (targetIndex <= currentIndex) {
      position += L;
    }

    position += targetIndex - currentIndex;
  }

  return position;
};

export default solver;
