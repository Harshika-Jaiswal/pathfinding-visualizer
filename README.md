# Pathfinding Visualizer

An interactive Pathfinding Visualizer built using React and Vite that demonstrates graph traversal and shortest-path algorithms through real-time visual animations.

## Live Demo

🔗 https://pathfinding-visualizer-9ug0h9g4l-harshika-jaiswal-s-projects.vercel.app

## GitHub Repository

🔗 https://github.com/Harshika-Jaiswal/pathfinding-visualizer

## Screenshots

### BFS Visualization

![BFS](./screenshots/bfs.png)

### DFS Visualization

![DFS](./screenshots/dfs.png)

### Dijkstra Visualization

![Dijkstra](./screenshots/dijkstra.png)

### A* Visualization

![A*](./screenshots/Astar.png)

## Features

- Interactive grid visualization
- Start and End node selection
- Wall and obstacle creation
- Real-time algorithm animations
- Multiple pathfinding algorithms
- Weighted node visualization
- Responsive user interface

## Algorithms Implemented

### Breadth First Search (BFS)

- Explores nodes level by level
- Guarantees the shortest path in unweighted graphs
- Time Complexity: **O(V + E)**

### Depth First Search (DFS)

- Explores as deep as possible before backtracking
- Does not guarantee the shortest path
- Time Complexity: **O(V + E)**

### Dijkstra's Algorithm

- Finds the shortest path in weighted graphs
- Uses a Min Heap (Priority Queue)
- Time Complexity: **O((V + E) log V)**

### A* Search Algorithm

- Uses heuristic-based search
- Often explores fewer nodes than Dijkstra
- Time Complexity: **O((V + E) log V)**

## Tech Stack

- React
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3

## Data Structures Used

- Graph
- Queue
- Stack
- Priority Queue (Min Heap)

## Project Structure

```text
src/
├── algorithms/
│   ├── bfs.js
│   ├── dfs.js
│   ├── dijkstra.js
│   └── astar.js
│
├── dataStructures/
│   └── MinHeap.js
│
├── components/
│   ├── Grid.jsx
│   └── Cell.jsx
│
├── utils/
│   ├── createGrid.js
│   └── getShortestPath.js
│
└── App.jsx
```

## Running Locally

```bash
git clone https://github.com/Harshika-Jaiswal/pathfinding-visualizer.git

cd pathfinding-visualizer

npm install

npm run dev
```

## Key Learnings

- Graph traversal algorithms
- Shortest path algorithms
- Priority Queue implementation using Min Heap
- React component architecture
- State management in React
- Git and GitHub workflow
- Deployment using Vercel

## Future Enhancements

- Maze generation algorithms
- Drag-and-drop start/end nodes
- Algorithm comparison mode
- Performance statistics dashboard
- Mobile responsiveness

## Author

**Harshika Jaiswal**

GitHub: https://github.com/Harshika-Jaiswal