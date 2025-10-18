import React, { useState, useRef, useEffect } from "react";

const Trees = () => {
  const [values, setValues] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const canvasRef = useRef(null);

  class TreeNode {
    constructor(value) {
      this.value = value;
      this.left = null;
      this.right = null;
      this.x = 0;
      this.y = 0;
    }
  }

  // BST insertion
  const insertBST = (root, value) => {
    if (!root) return new TreeNode(value);
    if (value < root.value) root.left = insertBST(root.left, value);
    else root.right = insertBST(root.right, value);
    return root;
  };

  const buildBST = (arr) => {
    let root = null;
    for (let val of arr) root = insertBST(root, val);
    return root;
  };

  const getDepth = (node) => {
    if (!node) return 0;
    return 1 + Math.max(getDepth(node.left), getDepth(node.right));
  };

  // Traversal generators
  function* inorder(node) {
    if (!node) return;
    yield* inorder(node.left);
    yield node;
    yield* inorder(node.right);
  }
  function* preorder(node) {
    if (!node) return;
    yield node;
    yield* preorder(node.left);
    yield* preorder(node.right);
  }
  function* postorder(node) {
    if (!node) return;
    yield* postorder(node.left);
    yield* postorder(node.right);
    yield node;
  }
  function* levelOrder(node) {
    if (!node) return;
    let queue = [node];
    while (queue.length) {
      let n = queue.shift();
      yield n;
      if (n.left) queue.push(n.left);
      if (n.right) queue.push(n.right);
    }
  }

  // Calculate node positions dynamically to avoid overflow
  const calculateNodePositions = (root, canvasWidth, levelHeight = 90) => {
    if (!root) return null;
    let levels = [];
    let queue = [{ node: root, level: 0 }];
    while (queue.length) {
      let { node, level } = queue.shift();
      if (!levels[level]) levels[level] = [];
      levels[level].push(node);
      if (node.left) queue.push({ node: node.left, level: level + 1 });
      if (node.right) queue.push({ node: node.right, level: level + 1 });
    }

    // Assign x, y positions
    levels.forEach((nodes, lvl) => {
      const spacing = canvasWidth / (nodes.length + 1);
      nodes.forEach((n, i) => {
        n.x = spacing * (i + 1);
        n.y = 60 + lvl * levelHeight;
      });
    });
    return root;
  };

  // Draw tree
  const drawTree = (ctx, node, highlight = null) => {
    if (!node) return;
    const radius = 20;

    // Draw edges first
    if (node.left) {
      ctx.beginPath();
      ctx.moveTo(node.x, node.y + radius);
      ctx.lineTo(node.left.x, node.left.y - radius);
      ctx.strokeStyle = "#888";
      ctx.lineWidth = 2;
      ctx.stroke();
      drawTree(ctx, node.left, highlight);
    }
    if (node.right) {
      ctx.beginPath();
      ctx.moveTo(node.x, node.y + radius);
      ctx.lineTo(node.right.x, node.right.y - radius);
      ctx.strokeStyle = "#888";
      ctx.lineWidth = 2;
      ctx.stroke();
      drawTree(ctx, node.right, highlight);
    }

    // Draw node
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = node === highlight ? "#FF7043" : "#1E88E5";
    ctx.fill();
    ctx.strokeStyle = "#0D47A1";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw value
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.value, node.x, node.y);
  };

  // Animate BST insertion
  const animateBSTInsertion = async () => {
    if (isAnimating) return;

    const arr = values
      .split(",")
      .map((v) => parseInt(v.trim()))
      .filter((v) => !isNaN(v));
    if (arr.length === 0) return;

    setIsAnimating(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let root = null;
    for (let val of arr) {
      root = insertBST(root, val);
      calculateNodePositions(root, canvas.width);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawTree(ctx, root);
      await new Promise((r) => setTimeout(r, 600));
    }
    setIsAnimating(false);
  };

  // Animate traversal
  const animateTraversal = async (type) => {
    if (isAnimating) return;

    const arr = values
      .split(",")
      .map((v) => parseInt(v.trim()))
      .filter((v) => !isNaN(v));
    if (arr.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const root = buildBST(arr);
    calculateNodePositions(root, canvas.width);

    let generator;
    switch (type) {
      case "inorder":
        generator = inorder(root);
        break;
      case "preorder":
        generator = preorder(root);
        break;
      case "postorder":
        generator = postorder(root);
        break;
      case "level":
        generator = levelOrder(root);
        break;
      default:
        return;
    }

    setIsAnimating(true);

    for (let node of generator) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawTree(ctx, root, node); // highlight only the current node
      await new Promise((r) => setTimeout(r, 600));
    }

    setIsAnimating(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    canvas.width = 1200;
    canvas.height = 700;
  }, []);

  return (
    <div className="flex flex-col items-center p-6 space-y-4">
      <h1 className="text-3xl font-bold text-purple-700">Animated BST Visualization 🌳</h1>
      <input
        type="text"
        value={values}
        onChange={(e) => setValues(e.target.value)}
        placeholder="Enter values (e.g. 10,5,15,3,7,12,18)"
        className="p-2 border rounded w-96 text-center"
        disabled={isAnimating}
      />
      <div className="flex space-x-2">
        <button
          onClick={animateBSTInsertion}
          disabled={isAnimating}
          className={`px-4 py-2 rounded text-white ${
            isAnimating ? "bg-gray-500 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {isAnimating ? "Animating..." : "Insert BST"}
        </button>
        <button onClick={() => animateTraversal("inorder")} disabled={isAnimating} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded">
          Inorder
        </button>
        <button onClick={() => animateTraversal("preorder")} disabled={isAnimating} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded">
          Preorder
        </button>
        <button onClick={() => animateTraversal("postorder")} disabled={isAnimating} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded">
          Postorder
        </button>
        <button onClick={() => animateTraversal("level")} disabled={isAnimating} className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded">
          Level-order
        </button>
      </div>
      <canvas ref={canvasRef} className="border rounded shadow-lg bg-white" />
    </div>
  );
};

export default Trees;
