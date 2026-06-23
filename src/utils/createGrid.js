export default function createGrid(rows, cols) {
  const START_ROW = 10;
  const START_COL = 10;

  const END_ROW = 10;
  const END_COL = 40;

  const grid = [];

  for (let row = 0; row < rows; row++) {
    const currentRow = [];

    for (let col = 0; col < cols; col++) {
      currentRow.push({
        row,
        col,
        isStart: row === START_ROW && col === START_COL,
        isEnd: row === END_ROW && col === END_COL,
        isWall: false,
        visited: false,
        isPath: false,
        weight: 1,
        distance: Infinity,
        previousNode: null,
      });
    }

    grid.push(currentRow);
  }

  return grid;
}