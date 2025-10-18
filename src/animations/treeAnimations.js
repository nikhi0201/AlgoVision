// treeAnimations.js
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// Insert into a BST (logical tree)
export function insertValue(root, value) {
  if (root == null) return { value, left: null, right: null };
  if (value < root.value) root.left = insertValue(root.left, value);
  else root.right = insertValue(root.right, value);
  return root;
}

// Count nodes
function countNodes(node) {
  if (!node) return 0;
  return 1 + countNodes(node.left) + countNodes(node.right);
}

// Compute (x,y,parentId,id,value) for each node using inorder ordering
export function computeNodePositions(root, width = 800, startY = 40, levelGap = 80) {
  const total = countNodes(root) || 1;
  const spacing = width / (total + 1);
  const nodes = [];
  let index = 0;

  function dfs(node, depth, parentId = null) {
    if (!node) return;
    dfs(node.left, depth + 1, node.value); // traverse left first

    index += 1;
    const x = Math.round(index * spacing);
    const y = startY + depth * levelGap;
    nodes.push({
      id: node.value + "-" + index, // make id unique (value-index)
      value: node.value,
      x,
      y,
      parentValue: parentId, // we store parent value to link later
    });

    dfs(node.right, depth + 1, node.value);
  }

  dfs(root, 0, null);

  // Convert parentValue to parentId by matching value+index (closest)
  // Because there may be duplicate values, parentValue lookup uses nearest ancestor by searching nodes array
  const valueToIds = {};
  for (const n of nodes) {
    if (!valueToIds[n.value]) valueToIds[n.value] = [];
    valueToIds[n.value].push(n.id);
  }
  // Build a map from value -> last occurrence id (since parentValue was the parent's value when visited)
  // A safer approach is to reconstruct parent links from the tree itself (next impl below).
  return nodes;
}

// Better: compute positions AND parentId properly by traversing tree and passing parent reference
export function computeNodePositionsWithParents(root, width = 800, startY = 40, levelGap = 80) {
  const total = countNodes(root) || 1;
  const spacing = width / (total + 1);
  const nodes = [];
  let index = 0;

  function dfs(node, depth, parentNode) {
    if (!node) return;
    dfs(node.left, depth + 1, node); // left subtree
    index += 1;
    const x = Math.round(index * spacing);
    const y = startY + depth * levelGap;
    nodes.push({
      id: `${node.value}-${index}`,
      value: node.value,
      x,
      y,
      parentId: parentNode ? parentNode.__posId : null, // parent will have __posId set before recursion returns up
    });
    // store the posId on the logical node temporarily so children can reference it
    node.__posId = `${node.value}-${index}`;
    dfs(node.right, depth + 1, node);
  }

  dfs(root, 0, null);

  // cleanup: remove temporary __posId from nodes in tree
  (function cleanup(node) {
    if (!node) return;
    delete node.__posId;
    cleanup(node.left);
    cleanup(node.right);
  })(root);

  return nodes;
}

// Animate insertion for an array of values
export async function animateBSTInsertion(values, setNodesState, speed = 500) {
  let root = null;
  for (const val of values) {
    root = insertValue(root, val);
    const positions = computeNodePositionsWithParents(root);
    setNodesState(positions);
    await sleep(speed);
  }
  return root;
}
