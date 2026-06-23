function Cell({ node }) {
  let backgroundColor = "white";

  if (node.isStart) backgroundColor = "green";
  else if (node.isEnd) backgroundColor = "red";
  else if (node.isWall) backgroundColor = "black";
  else if (node.isPath) backgroundColor = "yellow";
  else if (node.visited) backgroundColor = "deepskyblue";
  else if (node.weight > 1) backgroundColor = "orange";

  return (
    <div
      style={{
        width: "25px",
        height: "25px",
        border: "1px solid #ddd",
        backgroundColor,
      }}
    />
  );
}

export default Cell;