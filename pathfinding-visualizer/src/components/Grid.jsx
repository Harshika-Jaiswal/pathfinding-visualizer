import Cell from "./Cell";

function Grid({ grid, setGrid, mode }) {
  const handleClick = (row, col) => {
    console.log("CLICK:", mode, row, col);
  const newGrid = grid.map(r =>
    r.map(node => ({ ...node }))
  );

  const node = newGrid[row][col];

  if (mode === "start") {
    for (let r of newGrid) {
      for (let n of r) n.isStart = false;
    }
    node.isStart = true;
  }

  else if (mode === "end") {
    for (let r of newGrid) {
      for (let n of r) n.isEnd = false;
    }
    node.isEnd = true;
  }

  else if (mode === "wall") {
    if (!node.isStart && !node.isEnd) {
      node.isWall = !node.isWall;
    }
  }

  // ⭐ FIXED WEIGHT MODE
  else if (mode === "weight") {
    if (!node.isStart && !node.isEnd && !node.isWall) {
      node.weight = node.weight === 5 ? 1 : 5;
    }
  }

  setGrid(newGrid);
};

  return (
    <div>
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} style={{ display: "flex" }}>
          {row.map((node) => (
            <div
              key={`${node.row}-${node.col}`}
              onClick={() => handleClick(node.row, node.col)}
              style={{
                width: "25px",
                height: "25px",
                border: "1px solid #ccc",
                backgroundColor: node.isStart
                    ? "green"
                    : node.isEnd
                    ? "red"
                    : node.isWall
                    ? "black"
                    : node.isPath
                    ? (node.weight > 1 ? "goldenrod" : "yellow")
                    : node.visited
                     ? (node.weight > 1 ? "orange" : "deepskyblue")
                    : node.weight > 1
                    ? "orange"
                    : "white",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Grid;