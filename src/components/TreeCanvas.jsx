// TreeCanvas.jsx
import React from "react";

/*
  Expects `nodes` array of objects:
  [{ id, value, x, y, parentId }, ...]
*/
export default function TreeCanvas({ nodes = [], width = 900, height = 420 }) {
  if (!nodes || nodes.length === 0) {
    return (
      <div style={{ width: "100%", height, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #ddd", background: "#fff" }}>
        <span style={{ color: "#666" }}>Tree will appear here</span>
      </div>
    );
  }

  // map ids -> node for parent coordinate lookup
  const mapById = {};
  nodes.forEach((n) => (mapById[n.id] = n));

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ border: "1px solid #ddd", background: "#fff", borderRadius: 6 }}>
      {/* edges */}
      {nodes.map((n) => {
        if (!n.parentId) return null;
        const parent = mapById[n.parentId];
        if (!parent) return null;
        return (
          <line
            key={`edge-${n.id}`}
            x1={parent.x}
            y1={parent.y + 18}
            x2={n.x}
            y2={n.y - 18}
            stroke="#999"
            strokeWidth="2"
          />
        );
      })}

      {/* nodes */}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="18" fill="#2563eb" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontWeight="600">
            {n.value}
          </text>
        </g>
      ))}
    </svg>
  );
}
