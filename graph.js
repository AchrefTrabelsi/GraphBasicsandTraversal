// ═══════════════════════════════════════════════════════════════
//  Graph Implementation — JavaScript
//  Representation : Adjacency List (Map of Sets)
//  Supports       : directed & undirected graphs
//  Algorithms     : DFS (recursive), BFS (queue-based)
// ═══════════════════════════════════════════════════════════════


// ───────────────────────────────────────────────────────────────
// Graph class
// ───────────────────────────────────────────────────────────────
class Graph {

  /**
   * @param {boolean} directed - true = directed, false = undirected
   */
  constructor(directed = false) {
    this.directed      = directed;
    this.adjacencyList = new Map();   // { vertex → Set of neighbors }
  }


  // ── Vertex operations ────────────────────────────────────────

  /**
   * Add a vertex (node) to the graph.
   * Does nothing if the vertex already exists.
   */
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, new Set());
      console.log(`Vertex "${vertex}" added.`);
    }
  }

  /**
   * Remove a vertex and all edges connected to it.
   */
  removeVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      console.log(`Vertex "${vertex}" not found.`);
      return;
    }

    // Remove this vertex from every neighbor's adjacency set
    this.adjacencyList.forEach((neighbors, v) => {
      neighbors.delete(vertex);
    });

    // Delete the vertex entry itself
    this.adjacencyList.delete(vertex);
    console.log(`Vertex "${vertex}" removed.`);
  }


  // ── Edge operations ──────────────────────────────────────────

  /**
   * Add an edge from u → v.
   * If undirected, also adds v → u.
   * Auto-creates vertices if they don't exist.
   */
  addEdge(u, v) {
    // Auto-create vertices if missing
    if (!this.adjacencyList.has(u)) this.addVertex(u);
    if (!this.adjacencyList.has(v)) this.addVertex(v);

    this.adjacencyList.get(u).add(v);   // u → v

    // Undirected: mirror edge v → u
    if (!this.directed) {
      this.adjacencyList.get(v).add(u);
    }

    console.log(`Edge added: ${u} → ${v}` + (!this.directed ? ` (and ${v} → ${u})` : ""));
  }

  /**
   * Remove an edge from u → v.
   * If undirected, also removes v → u.
   */
  removeEdge(u, v) {
    if (!this.hasEdge(u, v)) {
      console.log(`Edge ${u} → ${v} does not exist.`);
      return;
    }

    this.adjacencyList.get(u).delete(v);

    if (!this.directed) {
      this.adjacencyList.get(v).delete(u);
    }

    console.log(`Edge removed: ${u} → ${v}`);
  }

  /**
   * Check if an edge exists from u → v.
   * @returns {boolean}
   */
  hasEdge(u, v) {
    return (
      this.adjacencyList.has(u) &&
      this.adjacencyList.get(u).has(v)
    );
  }


  // ── Display ──────────────────────────────────────────────────

  /**
   * Print the full adjacency list to the console.
   */
  printGraph() {
    console.log("\n── Adjacency List ──────────────────");
    this.adjacencyList.forEach((neighbors, vertex) => {
      const list = [...neighbors].join(" → ") || "(no edges)";
      console.log(`  ${vertex} : ${list}`);
    });
    console.log("────────────────────────────────────\n");
  }


  // ── Traversal: DFS (Depth-First Search) ──────────────────────
  /**
   * DFS explores as deep as possible along each branch
   * before backtracking.
   * Uses RECURSION (implicit call stack).
   *
   * Time  : O(V + E)
   * Space : O(V) for the visited set + recursion stack
   *
   * @param {*}   start   - starting vertex
   * @param {Set} visited - tracks visited vertices (internal)
   * @returns {Array}     - vertices in DFS visit order
   */
  dfs(start, visited = new Set()) {
    // Guard: vertex must exist
    if (!this.adjacencyList.has(start)) {
      console.log(`DFS: vertex "${start}" not found.`);
      return [];
    }

    // Mark current vertex as visited
    visited.add(start);
    const order = [start];

    // Recurse into each unvisited neighbor
    for (const neighbor of this.adjacencyList.get(start)) {
      if (!visited.has(neighbor)) {
        const subOrder = this.dfs(neighbor, visited);
        order.push(...subOrder);
      }
    }

    return order;
  }

  /**
   * Convenience wrapper that prints the DFS result.
   */
  dfsTraversal(start) {
    console.log(`\nDFS from "${start}":`);
    const result = this.dfs(start);
    console.log("  Visit order: " + result.join(" → "));
    return result;
  }


  // ── Traversal: BFS (Breadth-First Search) ────────────────────
  /**
   * BFS explores all neighbors at the current depth
   * before moving to the next level.
   * Uses a QUEUE (array used as FIFO).
   *
   * Time  : O(V + E)
   * Space : O(V) for the visited set + queue
   *
   * @param {*} start - starting vertex
   * @returns {Array} - vertices in BFS visit order
   */
  bfs(start) {
    // Guard: vertex must exist
    if (!this.adjacencyList.has(start)) {
      console.log(`BFS: vertex "${start}" not found.`);
      return [];
    }

    const visited = new Set();   // tracks visited vertices
    const queue   = [start];     // FIFO queue
    const order   = [];          // result order

    visited.add(start);

    // Process until queue is empty
    while (queue.length > 0) {
      const vertex = queue.shift();   // dequeue front
      order.push(vertex);

      // Enqueue all unvisited neighbors
      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return order;
  }

  /**
   * Convenience wrapper that prints the BFS result.
   */
  bfsTraversal(start) {
    console.log(`\nBFS from "${start}":`);
    const result = this.bfs(start);
    console.log("  Visit order: " + result.join(" → "));
    return result;
  }


  // ── Utility ──────────────────────────────────────────────────

  /** Return number of vertices */
  get vertexCount() { return this.adjacencyList.size; }

  /** Return number of edges */
  get edgeCount() {
    let count = 0;
    this.adjacencyList.forEach(neighbors => count += neighbors.size);
    return this.directed ? count : count / 2;
  }
}


// ═══════════════════════════════════════════════════════════════
//  TESTING — undirected graph with 6 vertices
// ═══════════════════════════════════════════════════════════════

console.log("════════════════════════════════════");
console.log("  Test 1 — Undirected Graph");
console.log("════════════════════════════════════");

const g = new Graph(false);   // undirected

// Add edges (vertices auto-created)
g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("B", "D");
g.addEdge("B", "E");
g.addEdge("C", "F");
g.addEdge("D", "E");

g.printGraph();

// Traversals
g.dfsTraversal("A");
g.bfsTraversal("A");

// Edge checks
console.log("\n── Edge checks ─────────────────────");
console.log("hasEdge(A, B):", g.hasEdge("A", "B"));   // true
console.log("hasEdge(A, D):", g.hasEdge("A", "D"));   // false
console.log("hasEdge(B, A):", g.hasEdge("B", "A"));   // true (undirected)

// Remove an edge
g.removeEdge("B", "D");
console.log("\nAfter removing B-D:");
g.printGraph();
g.dfsTraversal("A");

// ─────────────────────────────────────────────
console.log("\n════════════════════════════════════");
console.log("  Test 2 — Directed Graph");
console.log("════════════════════════════════════");

const dg = new Graph(true);   // directed

dg.addEdge("1", "2");
dg.addEdge("1", "3");
dg.addEdge("2", "4");
dg.addEdge("3", "4");
dg.addEdge("4", "5");

dg.printGraph();
dg.dfsTraversal("1");
dg.bfsTraversal("1");

console.log("\n── Directed edge checks ────────────");
console.log("hasEdge(1→2):", dg.hasEdge("1", "2"));   // true
console.log("hasEdge(2→1):", dg.hasEdge("2", "1"));   // false (directed!)

console.log(`\nVertices: ${dg.vertexCount}  |  Edges: ${dg.edgeCount}`);