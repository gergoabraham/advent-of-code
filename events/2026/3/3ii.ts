const solver = (input: string): string | number => {
  const map = input.split("\n");
  const treeYCoordsPerRow: number[][] = [];

  for (let x = 0; x < map.length; x++) {
    treeYCoordsPerRow.push([]);

    for (let y = 0; y < map[x].length; y++) {
      if (map[x][y] === "#") {
        treeYCoordsPerRow[x].push(y);
      }
    }
  }

  let numberOfSquares = 0;

  // .1...
  // ...2.
  // .....
  // 4....
  // ..3..
  for (let x1 = 0; x1 < treeYCoordsPerRow.length; x1++) {
    for (let i1 = 0; i1 < treeYCoordsPerRow[x1].length; i1++) {
      const y1 = treeYCoordsPerRow[x1][i1];

      for (let x2 = x1; x2 < treeYCoordsPerRow.length; x2++) {
        for (let i2 = 0; i2 < treeYCoordsPerRow[x2].length; i2++) {
          const y2 = treeYCoordsPerRow[x2][i2];

          if (y2 <= y1) {
            continue;
          }

          const xDiff = x2 - x1;
          const yDiff = y2 - y1;

          const corner3 = map[x2 + yDiff]?.[y2 - xDiff];
          const corner4 = map[x1 + yDiff]?.[y1 - xDiff];

          const isSquare = corner3 === "#" && corner4 === "#";

          if (isSquare) {
            numberOfSquares++;
          }
        }
      }
    }
  }

  return numberOfSquares;
};

export default solver;
