class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

let root = null;

function createTree() {
  let values = document.getElementById("arrayInput").value.split(",").map(Number);
  if (values.some(isNaN) || values.length === 0) {
    alert("Please enter valid numbers.");
    return;
  }

  root = buildBST(values);
  document.getElementById("treeContainer").innerHTML = ""; // Clear previous
  displayTree(root, document.getElementById("treeContainer"), 0, window.innerWidth / 2, 50, window.innerWidth / 4);
}

function buildBST(values) {
  if (values.length === 0) return null;
  values.sort((a, b) => a - b);
  return sortedArrayToBST(values, 0, values.length - 1);
}

function sortedArrayToBST(arr, start, end) {
  if (start > end) return null;
  let mid = Math.floor((start + end) / 2);
  let node = new TreeNode(arr[mid]);
  node.left = sortedArrayToBST(arr, start, mid - 1);
  node.right = sortedArrayToBST(arr, mid + 1, end);
  return node;
}

function displayTree(node, parentElement, level, x, y, offset) {
  if (!node) return;

  // Create SVG container once
  let svgContainer = document.getElementById("svgContainer");
  if (!svgContainer) {
    svgContainer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgContainer.setAttribute("id", "svgContainer");
    svgContainer.style.position = "absolute";
    svgContainer.style.width = "100%";
    svgContainer.style.height = "100%";
    parentElement.appendChild(svgContainer);
  }

  // Create node element
  let nodeElement = document.createElement("div");
  nodeElement.classList.add("treeNode");
  nodeElement.textContent = node.value;
  nodeElement.style.position = "absolute";
  nodeElement.style.top = `${y}px`;
  nodeElement.style.left = `${x}px`;

  parentElement.appendChild(nodeElement);

  // Draw left child
  if (node.left) {
    let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x);
    line.setAttribute("y1", y + 20);
    line.setAttribute("x2", x);
    line.setAttribute("y2", y + 20);
    line.setAttribute("stroke", "black");
    line.setAttribute("stroke-width", "2");
    svgContainer.appendChild(line);

    setTimeout(() => {
      line.setAttribute("x2", x - offset);
      line.setAttribute("y2", y + 70);
    }, 100);

    displayTree(node.left, parentElement, level + 1, x - offset, y + 70, offset / 2);
  }

  // Draw right child
  if (node.right) {
    let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x);
    line.setAttribute("y1", y + 20);
    line.setAttribute("x2", x);
    line.setAttribute("y2", y + 20);
    line.setAttribute("stroke", "black");
    line.setAttribute("stroke-width", "2");
    svgContainer.appendChild(line);

    setTimeout(() => {
      line.setAttribute("x2", x + offset);
      line.setAttribute("y2", y + 70);
    }, 100);

    displayTree(node.right, parentElement, level + 1, x + offset, y + 70, offset / 2);
  }
}

async function bfsTraversal(root) {
  if (!root) return;

  let queue = [root];

  while (queue.length > 0) {
    let currentNode = queue.shift();

    let nodes = document.getElementsByClassName("treeNode");
    for (let n of nodes) {
      const valueText = n.textContent.replace(/[→✔\s]/g, ''); // Clean display
      if (parseInt(valueText) === currentNode.value) {
        // Show arrow while visiting
        n.textContent = `→ ${currentNode.value}`;
        n.style.backgroundColor = "red";
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // After visiting
        n.textContent = `✔ ${currentNode.value}`;
        n.style.backgroundColor = "green";
        n.style.color = "white";
        break;
      }
    }

    if (currentNode.left) queue.push(currentNode.left);
    if (currentNode.right) queue.push(currentNode.right);
  }
}

function startBFS() {
  if (!root) {
    alert("Please generate a tree first.");
    return;
  }
  bfsTraversal(root);
}
