export function dfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];

  function getNeighbors(node) {
    const neighbors = [];
    const { row, col } = node;

    if (row > 0) neighbors.push(grid[row - 1][col]);
    if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
    if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
    if (col > 0) neighbors.push(grid[row][col - 1]);

    return neighbors;
  }

  function dfsVisit(node) {
    if (!node || node.visited || node.isWall) return false;

    node.visited = true;
    visitedNodesInOrder.push(node);

    if (node.row === endNode.row && node.col === endNode.col) {
      return true; // STOP SEARCH HERE
    }

    const neighbors = getNeighbors(node);

    for (const neighbor of neighbors) {
      if (!neighbor.visited && !neighbor.isWall) {
        neighbor.previousNode = node;

        const found = dfsVisit(neighbor);
        if (found) return true;
      }
    }

    return false;
  }

  dfsVisit(startNode);

  return visitedNodesInOrder;
}