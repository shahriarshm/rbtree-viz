// Red-Black Tree Node
export class RBNode {
  constructor(value, color = 'RED') {
    this.value = value;
    this.color = color;
    this.left = null;
    this.right = null;
    this.parent = null;
  }
}

// Clone a tree for step tracking
export function cloneTree(node, parent = null) {
  if (!node) return null;

  const newNode = new RBNode(node.value, node.color);
  newNode.parent = parent;
  newNode.left = cloneTree(node.left, newNode);
  newNode.right = cloneTree(node.right, newNode);

  return newNode;
}

// Red-Black Tree with step tracking
export class RBTree {
  constructor() {
    this.root = null;
    this.steps = [];
  }

  addStep(description, highlightNodes = [], action = '') {
    this.steps.push({
      tree: cloneTree(this.root),
      description,
      highlightNodes: [...highlightNodes],
      action
    });
  }

  rotateLeft(node) {
    const rightChild = node.right;
    node.right = rightChild.left;

    if (rightChild.left) {
      rightChild.left.parent = node;
    }

    rightChild.parent = node.parent;

    if (!node.parent) {
      this.root = rightChild;
    } else if (node === node.parent.left) {
      node.parent.left = rightChild;
    } else {
      node.parent.right = rightChild;
    }

    rightChild.left = node;
    node.parent = rightChild;
  }

  rotateRight(node) {
    const leftChild = node.left;
    node.left = leftChild.right;

    if (leftChild.right) {
      leftChild.right.parent = node;
    }

    leftChild.parent = node.parent;

    if (!node.parent) {
      this.root = leftChild;
    } else if (node === node.parent.right) {
      node.parent.right = leftChild;
    } else {
      node.parent.left = leftChild;
    }

    leftChild.right = node;
    node.parent = leftChild;
  }

  insert(value) {
    this.steps = [];
    this.addStep(`Starting insertion of ${value}`, [], 'start');

    const newNode = new RBNode(value, 'RED');

    if (!this.root) {
      this.root = newNode;
      this.addStep(`Tree is empty, insert ${value} as root`, [value], 'insert');
      this.root.color = 'BLACK';
      this.addStep(`Color root node ${value} BLACK (Rule: Root must be black)`, [value], 'recolor');
      return this.steps;
    }

    // BST insertion
    let current = this.root;
    let parent = null;

    while (current) {
      parent = current;
      if (value < current.value) {
        this.addStep(`${value} < ${current.value}, go left`, [current.value], 'traverse');
        current = current.left;
      } else {
        this.addStep(`${value} >= ${current.value}, go right`, [current.value], 'traverse');
        current = current.right;
      }
    }

    newNode.parent = parent;

    if (value < parent.value) {
      parent.left = newNode;
      this.addStep(`Insert ${value} as left child of ${parent.value}`, [value, parent.value], 'insert');
    } else {
      parent.right = newNode;
      this.addStep(`Insert ${value} as right child of ${parent.value}`, [value, parent.value], 'insert');
    }

    this.fixInsert(newNode);

    this.addStep(`Insertion complete!`, [], 'complete');
    return this.steps;
  }

  fixInsert(node) {
    while (node.parent && node.parent.color === 'RED') {
      if (node.parent === node.parent.parent.left) {
        const uncle = node.parent.parent.right;

        if (uncle && uncle.color === 'RED') {
          // Case 1: Uncle is red
          this.addStep(
            `Case 1: Uncle ${uncle.value} is RED - Recolor parent, uncle, and grandparent`,
            [node.value, node.parent.value, uncle.value, node.parent.parent.value],
            'recolor'
          );
          node.parent.color = 'BLACK';
          uncle.color = 'BLACK';
          node.parent.parent.color = 'RED';
          this.addStep(
            `Recolored: parent ${node.parent.value} and uncle ${uncle.value} to BLACK, grandparent ${node.parent.parent.value} to RED`,
            [node.parent.value, uncle.value, node.parent.parent.value],
            'recolor'
          );
          node = node.parent.parent;
        } else {
          if (node === node.parent.right) {
            // Case 2: Node is right child
            this.addStep(
              `Case 2: Node ${node.value} is right child - Left rotate on parent ${node.parent.value}`,
              [node.value, node.parent.value],
              'rotate'
            );
            node = node.parent;
            this.rotateLeft(node);
            this.addStep(
              `Left rotation complete`,
              [node.value],
              'rotate'
            );
          }
          // Case 3: Node is left child
          this.addStep(
            `Case 3: Recolor and right rotate on grandparent ${node.parent.parent.value}`,
            [node.value, node.parent.value, node.parent.parent.value],
            'rotate'
          );
          node.parent.color = 'BLACK';
          node.parent.parent.color = 'RED';
          this.rotateRight(node.parent.parent);
          this.addStep(
            `Right rotation complete, recoloring done`,
            [node.value, node.parent.value],
            'recolor'
          );
        }
      } else {
        const uncle = node.parent.parent.left;

        if (uncle && uncle.color === 'RED') {
          // Case 1: Uncle is red
          this.addStep(
            `Case 1: Uncle ${uncle.value} is RED - Recolor parent, uncle, and grandparent`,
            [node.value, node.parent.value, uncle.value, node.parent.parent.value],
            'recolor'
          );
          node.parent.color = 'BLACK';
          uncle.color = 'BLACK';
          node.parent.parent.color = 'RED';
          this.addStep(
            `Recolored: parent ${node.parent.value} and uncle ${uncle.value} to BLACK, grandparent ${node.parent.parent.value} to RED`,
            [node.parent.value, uncle.value, node.parent.parent.value],
            'recolor'
          );
          node = node.parent.parent;
        } else {
          if (node === node.parent.left) {
            // Case 2: Node is left child
            this.addStep(
              `Case 2: Node ${node.value} is left child - Right rotate on parent ${node.parent.value}`,
              [node.value, node.parent.value],
              'rotate'
            );
            node = node.parent;
            this.rotateRight(node);
            this.addStep(
              `Right rotation complete`,
              [node.value],
              'rotate'
            );
          }
          // Case 3: Node is right child
          this.addStep(
            `Case 3: Recolor and left rotate on grandparent ${node.parent.parent.value}`,
            [node.value, node.parent.value, node.parent.parent.value],
            'rotate'
          );
          node.parent.color = 'BLACK';
          node.parent.parent.color = 'RED';
          this.rotateLeft(node.parent.parent);
          this.addStep(
            `Left rotation complete, recoloring done`,
            [node.value, node.parent.value],
            'recolor'
          );
        }
      }
    }

    if (this.root.color === 'RED') {
      this.root.color = 'BLACK';
      this.addStep(`Ensure root is BLACK`, [this.root.value], 'recolor');
    }
  }

  findNode(node, value) {
    if (!node || node.value === value) return node;
    if (value < node.value) return this.findNode(node.left, value);
    return this.findNode(node.right, value);
  }

  findMin(node) {
    while (node.left) {
      node = node.left;
    }
    return node;
  }

  delete(value) {
    this.steps = [];
    this.addStep(`Starting deletion of ${value}`, [], 'start');

    const nodeToDelete = this.findNode(this.root, value);

    if (!nodeToDelete) {
      this.addStep(`Node ${value} not found in tree`, [], 'error');
      return this.steps;
    }

    this.addStep(`Found node ${value} to delete`, [value], 'highlight');
    this.deleteNode(nodeToDelete);
    this.addStep(`Deletion complete!`, [], 'complete');

    return this.steps;
  }

  deleteNode(node) {
    let replacement;
    let replacementOriginalColor;
    let fixNode;

    replacementOriginalColor = node.color;

    if (!node.left) {
      this.addStep(`Node ${node.value} has no left child, replace with right child`, [node.value], 'delete');
      fixNode = node.right;
      this.transplant(node, node.right);
    } else if (!node.right) {
      this.addStep(`Node ${node.value} has no right child, replace with left child`, [node.value], 'delete');
      fixNode = node.left;
      this.transplant(node, node.left);
    } else {
      replacement = this.findMin(node.right);
      this.addStep(`Node ${node.value} has two children, find successor ${replacement.value}`, [node.value, replacement.value], 'highlight');
      replacementOriginalColor = replacement.color;
      fixNode = replacement.right;

      if (replacement.parent === node) {
        if (fixNode) fixNode.parent = replacement;
      } else {
        this.addStep(`Replace successor ${replacement.value} with its right child`, [replacement.value], 'delete');
        this.transplant(replacement, replacement.right);
        replacement.right = node.right;
        replacement.right.parent = replacement;
      }

      this.addStep(`Replace ${node.value} with successor ${replacement.value}`, [node.value, replacement.value], 'delete');
      this.transplant(node, replacement);
      replacement.left = node.left;
      replacement.left.parent = replacement;
      replacement.color = node.color;
    }

    if (replacementOriginalColor === 'BLACK') {
      this.addStep(`Deleted node was BLACK, need to fix violations`, fixNode ? [fixNode.value] : [], 'fix');
      this.fixDelete(fixNode);
    }
  }

  transplant(u, v) {
    if (!u.parent) {
      this.root = v;
    } else if (u === u.parent.left) {
      u.parent.left = v;
    } else {
      u.parent.right = v;
    }

    if (v) {
      v.parent = u.parent;
    }
  }

  fixDelete(node) {
    while (node !== this.root && (!node || node.color === 'BLACK')) {
      if (!node) break;

      if (node === node.parent.left) {
        let sibling = node.parent.right;

        if (sibling && sibling.color === 'RED') {
          this.addStep(`Case 1: Sibling ${sibling.value} is RED - Recolor and rotate`, [node.value, sibling.value], 'rotate');
          sibling.color = 'BLACK';
          node.parent.color = 'RED';
          this.rotateLeft(node.parent);
          sibling = node.parent.right;
        }

        if (sibling && (!sibling.left || sibling.left.color === 'BLACK') &&
            (!sibling.right || sibling.right.color === 'BLACK')) {
          this.addStep(`Case 2: Sibling's children are BLACK - Recolor sibling`, [node.value, sibling.value], 'recolor');
          sibling.color = 'RED';
          node = node.parent;
        } else if (sibling) {
          if (!sibling.right || sibling.right.color === 'BLACK') {
            this.addStep(`Case 3: Sibling's right child is BLACK - Rotate and recolor`, [node.value, sibling.value], 'rotate');
            if (sibling.left) sibling.left.color = 'BLACK';
            sibling.color = 'RED';
            this.rotateRight(sibling);
            sibling = node.parent.right;
          }

          this.addStep(`Case 4: Final rotation and recoloring`, [node.value, sibling.value], 'rotate');
          sibling.color = node.parent.color;
          node.parent.color = 'BLACK';
          if (sibling.right) sibling.right.color = 'BLACK';
          this.rotateLeft(node.parent);
          node = this.root;
        } else {
          break;
        }
      } else {
        let sibling = node.parent.left;

        if (sibling && sibling.color === 'RED') {
          this.addStep(`Case 1: Sibling ${sibling.value} is RED - Recolor and rotate`, [node.value, sibling.value], 'rotate');
          sibling.color = 'BLACK';
          node.parent.color = 'RED';
          this.rotateRight(node.parent);
          sibling = node.parent.left;
        }

        if (sibling && (!sibling.right || sibling.right.color === 'BLACK') &&
            (!sibling.left || sibling.left.color === 'BLACK')) {
          this.addStep(`Case 2: Sibling's children are BLACK - Recolor sibling`, [node.value, sibling.value], 'recolor');
          sibling.color = 'RED';
          node = node.parent;
        } else if (sibling) {
          if (!sibling.left || sibling.left.color === 'BLACK') {
            this.addStep(`Case 3: Sibling's left child is BLACK - Rotate and recolor`, [node.value, sibling.value], 'rotate');
            if (sibling.right) sibling.right.color = 'BLACK';
            sibling.color = 'RED';
            this.rotateLeft(sibling);
            sibling = node.parent.left;
          }

          this.addStep(`Case 4: Final rotation and recoloring`, [node.value, sibling.value], 'rotate');
          sibling.color = node.parent.color;
          node.parent.color = 'BLACK';
          if (sibling.left) sibling.left.color = 'BLACK';
          this.rotateRight(node.parent);
          node = this.root;
        } else {
          break;
        }
      }
    }

    if (node) {
      node.color = 'BLACK';
      this.addStep(`Ensure node is BLACK`, [node.value], 'recolor');
    }
  }
}
