import React, { useState } from "react";
import GraphCanvas from "../components/GraphCanvas.jsx";
import { animateBFS, animateDFS } from "../animations/graphAnimations.mjs";

const Graphs = () => {
  const [nodes, setNodes] = useState("");
  const [edges, setEdges] = useState("");
  const [graphData, setGraphData] = useState({ nodes: [], edges: [] });
  const [isAnimating, setIsAnimating] = useState(false);

  const handleGraphCreate = () => {
    const nodeArr = nodes
      .split(",")
      .map((v) => v.trim())
      .filter((v) => v !== "");

    const edgeArr = edges
      .split(",")
      .map((e) => e.trim())
      .map((e) => {
        const [from, to] = e.split("-").map((v) => v.trim());
        return { from, to };
      });

    setGraphData({ nodes: nodeArr, edges: edgeArr });
  };

  const handleBFS = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    await animateBFS(graphData);
    setIsAnimating(false);
  };

  const handleDFS = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    await animateDFS(graphData);
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col items-center p-6 space-y-4">
      <h1 className="text-3xl font-bold text-purple-700">Graph Visualization</h1>

      <input
        type="text"
        placeholder="Nodes (e.g. 0,1,2,3)"
        value={nodes}
        onChange={(e) => setNodes(e.target.value)}
        className="p-2 border rounded w-96 text-center"
        disabled={isAnimating}
      />

      <input
        type="text"
        placeholder="Edges (e.g. 0-1,0-2,1-3)"
        value={edges}
        onChange={(e) => setEdges(e.target.value)}
        className="p-2 border rounded w-96 text-center"
        disabled={isAnimating}
      />

      <div className="flex space-x-2">
        <button
          onClick={handleGraphCreate}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded"
          disabled={isAnimating}
        >
          Create Graph
        </button>
        <button
          onClick={handleBFS}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
          disabled={isAnimating}
        >
          BFS
        </button>
        <button
          onClick={handleDFS}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
          disabled={isAnimating}
        >
          DFS
        </button>
      </div>

      <GraphCanvas graphData={graphData} isAnimating={isAnimating} />
    </div>
  );
};

export default Graphs;
