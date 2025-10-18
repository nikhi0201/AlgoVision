export const animateBFS = async ({ nodes, edges }) => {
  if (!nodes.length) return;
  const canvas = document.querySelector("canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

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

  // adjacency list
  const adj = {};
  nodes.forEach((n) => (adj[n] = []));
  edges.forEach(({ from, to }) => {
    adj[from].push(to);
    adj[to].push(from); // undirected
  });

  const visited = {};
  const queue = [nodes[0]];

  while (queue.length) {
    const node = queue.shift();
    if (visited[node]) continue;
    visited[node] = true;

    drawGraph(ctx, nodes, edges, positions, visited, nodeRadius);

    adj[node].forEach((n) => {
      if (!visited[n]) queue.push(n);
    });

    await new Promise((r) => setTimeout(r, 600));
  }
};

export const animateDFS = async ({ nodes, edges }) => {
  if (!nodes.length) return;
  const canvas = document.querySelector("canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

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

  const adj = {};
  nodes.forEach((n) => (adj[n] = []));
  edges.forEach(({ from, to }) => {
    adj[from].push(to);
    adj[to].push(from);
  });

  const visited = {};
  const stack = [nodes[0]];

  while (stack.length) {
    const node = stack.pop();
    if (visited[node]) continue;
    visited[node] = true;

    drawGraph(ctx, nodes, edges, positions, visited, nodeRadius);

    adj[node].slice().reverse().forEach((n) => {
      if (!visited[n]) stack.push(n);
    });

    await new Promise((r) => setTimeout(r, 600));
  }
};

// helper to draw graph
const drawGraph = (ctx, nodes, edges, positions, visited, nodeRadius) => {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  edges.forEach(({ from, to }) => {
    ctx.beginPath();
    ctx.moveTo(positions[from].x, positions[from].y);
    ctx.lineTo(positions[to].x, positions[to].y);
    ctx.strokeStyle = "#888";
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  nodes.forEach((node) => {
    const pos = positions[node];
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, nodeRadius, 0, 2 * Math.PI);
    ctx.fillStyle = visited[node] ? "#FF7043" : "#1E88E5";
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
};
