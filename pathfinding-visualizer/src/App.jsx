import { useState } from "react";
import Grid from "./components/Grid";
import createGrid from "./utils/createGrid";
import { bfs } from "./algorithms/bfs";
import { getShortestPath } from "./algorithms/getShortestPath";
import { dfs } from "./algorithms/dfs";
import { astar } from "./algorithms/astar";
import { dijkstra } from "./algorithms/dijkstra";
function App() {
  const [grid, setGrid] = useState(createGrid(20, 50));
  const [mode, setMode] = useState("wall");

  function resetGrid(grid) {
    for (const row of grid) {
      for (const node of row) {
        node.visited = false;
        node.isPath = false;
        node.previousNode = null;
        node.distance = Infinity;
      }
    }
  }

  const animatePath = (shortestPath, workingGrid) => {
    for (let i = 0; i < shortestPath.length; i++) {
      setTimeout(() => {
        const node = shortestPath[i];

        if (!node.isStart && !node.isEnd) {
          node.isPath = true;
        }

        setGrid(workingGrid.map((row) => row.map((n) => ({ ...n }))));
      }, 40 * i);
    }
  };

  const animateBFS = (visitedNodes, shortestPath, workingGrid) => {
    for (let i = 0; i <= visitedNodes.length; i++) {
      if (i === visitedNodes.length) {
        setTimeout(() => {
          animatePath(shortestPath, workingGrid);
        }, 2 * i);
        return;
      }

      setTimeout(() => {
        const node = visitedNodes[i];

        if (!node.isStart && !node.isEnd) {
          node.visited = true;
        }

        setGrid(workingGrid.map((row) => row.map((n) => ({ ...n }))));
      }, 2 * i);
    }
  };
  function clearPath(grid) {
  for (const row of grid) {
    for (const node of row) {
      node.visited = false;
      node.isPath = false;
      node.previousNode = null;
    }
  }
}

  const runBFS = () => {
  const newGrid = grid.map((row) =>
    row.map((node) => ({ ...node }))
  );

  // 🧹 IMPORTANT: clear previous BFS state
  clearPath(newGrid);

  let startNode = null;
  let endNode = null;

  for (const row of newGrid) {
    for (const node of row) {
      if (node.isStart) startNode = node;
      if (node.isEnd) endNode = node;
    }
  }

  if (!startNode || !endNode) {
    alert("Please set both start and end nodes");
    return;
  }

  const visitedNodes = bfs(newGrid, startNode, endNode);
  const shortestPath = getShortestPath(endNode);

  animateBFS(visitedNodes, shortestPath, newGrid);
};
const resetAll = () => {
  setGrid([]);
  setTimeout(() => {
    setGrid(createGrid(20, 50));
  }, 50);
};
const runDFS = () => {
  const newGrid = grid.map(row =>
    row.map(node => ({ ...node }))
  );

  clearPath(newGrid);

  let startNode = null;
  let endNode = null;

  for (const row of newGrid) {
    for (const node of row) {
      if (node.isStart) startNode = node;
      if (node.isEnd) endNode = node;
    }
  }

  if (!startNode || !endNode) {
    alert("Set start and end nodes");
    return;
  }

  const visitedNodes = dfs(newGrid, startNode, endNode);
  const shortestPath = getShortestPath(endNode);

  animateBFS(visitedNodes, shortestPath, newGrid);
};
const runAStar = () => {
  const newGrid = grid.map(row =>
    row.map(node => ({ ...node }))
  );

  clearPath(newGrid);

  let startNode = null;
  let endNode = null;

  for (const row of newGrid) {
    for (const node of row) {
      if (node.isStart) startNode = node;
      if (node.isEnd) endNode = node;
    }
  }

  if (!startNode || !endNode) {
    alert("Set start and end nodes");
    return;
  }

  const visitedNodes = astar(newGrid, startNode, endNode);
  const shortestPath = getShortestPath(endNode);

  animateBFS(visitedNodes, shortestPath, newGrid);
};
const runDijkstra = () => {
  const newGrid = grid.map(row =>
    row.map(node => ({
      ...node,
      distance: Infinity,
      visited: false,
      previousNode: null,
    }))
  );

  clearPath(newGrid);

  let startNode = null;
  let endNode = null;

  for (const row of newGrid) {
    for (const node of row) {
      if (node.isStart) startNode = node;
      if (node.isEnd) endNode = node;
    }
  }

  if (!startNode || !endNode) {
    alert("Set start and end nodes");
    return;
  }

  startNode.distance = 0;

  const visitedNodes = dijkstra(newGrid, startNode, endNode);
  const shortestPath = getShortestPath(endNode);

  animateBFS(visitedNodes, shortestPath, newGrid);
};
  return (
    <div>
      <h1>Pathfinding Visualizer</h1>

      <button onClick={() => setMode("start")}>Set Start</button>
      <button onClick={() => setMode("end")}>Set End</button>
      <button onClick={() => setMode("wall")}>Draw Walls</button>
      <button onClick={() => setMode("weight")}>Weight</button>

      <p>Current Mode: {mode}</p>

      <Grid grid={grid} setGrid={setGrid} mode={mode} />

      <button onClick={runBFS}>Run BFS</button>
      <button onClick={resetAll}>
        Reset Grid
      </button>
      <button onClick={runDFS}>
        Run DFS
      </button>
      <button onClick={runAStar}>
        Run A*
      </button>
      <button onClick={runDijkstra}>
  Run Dijkstra
</button>
    </div>
  );
}

export default App;