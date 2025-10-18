import React, { useRef, useEffect } from "react";

const GraphCanvas = ({ graphData }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 1200;
    canvas.height = 700;
    const ctx = canvas.getContext("2d");

    const { nodes, edges } = graphData;
    if (!nodes.length) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 80;
    const nodeRadius = 25;

    const positions = {};
    const angleStep = (2 * Math.PI) / nodes.length;
    nodes.forEach((node, i) => {
      const angle = i * angleStep;
      positions[node] = {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });

    // Draw edges
    edges.forEach(({ from, to }) => {
      if (!positions[from] || !positions[to]) return;
      ctx.beginPath();
      ctx.moveTo(positions[from].x, positions[from].y);
      ctx.lineTo(positions[to].x, positions[to].y);
      ctx.strokeStyle = "#888";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Draw nodes
    nodes.forEach((node) => {
      const pos = positions[node];
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, nodeRadius, 0, 2 * Math.PI);
      ctx.fillStyle = "#1E88E5";
      ctx.fill();
      ctx.strokeStyle = "#0D47A1";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "white";
      ctx.font = "16px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node, pos.x, pos.y);
    });
  }, [graphData]);

  return <canvas ref={canvasRef} className="border rounded shadow-lg bg-white" />;
};

export default GraphCanvas;
