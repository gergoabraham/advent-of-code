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

  for (let xTop = 0; xTop < treeYCoordsPerRow.length; xTop++) {
    for (let iLeft = 0; iLeft < treeYCoordsPerRow[xTop].length; iLeft++) {
      const yLeft = treeYCoordsPerRow[xTop][iLeft];

      for (
        let iRight = iLeft + 1;
        iRight < treeYCoordsPerRow[xTop].length;
        iRight++
      ) {
        const yRight = treeYCoordsPerRow[xTop][iRight];

        const squareSize = yRight - yLeft;
        const xBottom = xTop + squareSize;

        const isSquare =
          map[xBottom]?.[yLeft] === "#" && map[xBottom]?.[yRight] === "#";

        if (isSquare) {
          numberOfSquares++;
        }
      }
    }
  }

  return numberOfSquares;
};

export default solver;
