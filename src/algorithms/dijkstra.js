import { MinHeap } from "../datastructures/minHeap";

export function dijkstra(grid, startNode, endNode) {
  const visitedNodesInOrder = [];

  const heap = new MinHeap();
 

  heap.insert(startNode);

  while (!heap.isEmpty()) {
    const node = heap.extractMin();

    if (node.isWall) continue;

    if (node.visited) continue;
    node.visited = true;

    visitedNodesInOrder.push(node);

    if (node.row === endNode.row && node.col === endNode.col) {
      return visitedNodesInOrder;
    }

    const neighbors = getNeighbors(node, grid);

    for (const neighbor of neighbors) {
      const newDist = node.distance + neighbor.weight;

      if (newDist < neighbor.distance) {
        neighbor.distance = newDist;
        neighbor.previousNode = node;
        heap.insert(neighbor);
      }
    }
  }

  return visitedNodesInOrder;
}

function getNeighbors(node, grid) {
  const { row, col } = node;
  const neighbors = [];

  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);

  return neighbors;
}