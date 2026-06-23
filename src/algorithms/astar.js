export function astar(grid, startNode, endNode) {
  const openSet = [];
  const closedSet = [];
  const visitedNodesInOrder = [];

  function heuristic(a, b) {
    return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
  }

  startNode.g = 0;
  startNode.f = heuristic(startNode, endNode);

  openSet.push(startNode);

  while (openSet.length > 0) {
    let lowestIndex = 0;

    for (let i = 0; i < openSet.length; i++) {
      if (openSet[i].f < openSet[lowestIndex].f) {
        lowestIndex = i;
      }
    }

    const current = openSet[lowestIndex];

    if (current.isWall) continue;

    visitedNodesInOrder.push(current);

    if (current.row === endNode.row && current.col === endNode.col) {
      return visitedNodesInOrder;
    }

    openSet.splice(lowestIndex, 1);
    closedSet.push(current);

    const neighbors = getNeighbors(current, grid);

    for (const neighbor of neighbors) {
      if (closedSet.includes(neighbor) || neighbor.isWall) continue;

      // ⭐ KEY CHANGE: weight added here
      const tentativeG = (current.g || 0) + neighbor.weight;

      let newPath = false;

      if (!openSet.includes(neighbor)) {
        openSet.push(neighbor);
        newPath = true;
      } else if (tentativeG < neighbor.g) {
        newPath = true;
      }

      if (newPath) {
        neighbor.previousNode = current;
        neighbor.g = tentativeG;
        neighbor.f = tentativeG + heuristic(neighbor, endNode);
      }
    }
  }

  return visitedNodesInOrder;
}

function getNeighbors(node, grid) {
  const neighbors = [];
  const { row, col } = node;

  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);

  return neighbors;
}