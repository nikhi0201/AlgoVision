import React from "react";

const VisualizationCanvas = ({ array, highlighted = [] }) => {
  const maxValue = Math.max(...array);
  const scaleFactor = maxValue > 0 ? 250 / maxValue : 1; // Max bar height 250px
  const barWidth = Math.min(40, Math.floor(800 / array.length)); // Dynamic width

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        height: "300px",
        gap: "5px",
        border: "1px solid #ccc",
        padding: "10px",
        backgroundColor: "#f9fafb",
        overflowX: array.length > 20 ? "auto" : "hidden", // scroll if too many bars
      }}
    >
      {array.map((value, idx) => (
        <div
          key={idx}
          style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          {/* Number on top */}
          <span style={{ marginBottom: "5px", fontWeight: "bold", color: "#111" }}>
            {value}
          </span>

          {/* Bar */}
          <div
            style={{
              height: `${value * scaleFactor}px`,
              width: `${barWidth}px`,
              backgroundColor: highlighted.includes(idx) ? "#ef4444" : "#4f46e5",
              transition: "all 0.3s ease",
              borderRadius: "4px",
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default VisualizationCanvas;
