import { RBTree } from './rbTree';

export const generateInsertionExamples = () => {
  const examples = [];

  // Example 1: Simple insertion into empty tree
  const tree1 = new RBTree();
  const steps1 = tree1.insert(10);
  examples.push({
    title: 'Example 1: Insert into Empty Tree',
    description: 'Inserting 10 into an empty tree',
    steps: steps1
  });

  // Example 2: Insert causing recoloring (Case 1)
  const tree2 = new RBTree();
  tree2.insert(10);
  tree2.insert(5);
  const steps2 = tree2.insert(15);
  examples.push({
    title: 'Example 2: Insert with Recoloring',
    description: 'Inserting 15, causing Case 1 (red uncle) recoloring',
    steps: steps2
  });

  // Example 3: Insert requiring rotation (Case 2 & 3)
  const tree3 = new RBTree();
  tree3.insert(10);
  tree3.insert(5);
  const steps3 = tree3.insert(3);
  examples.push({
    title: 'Example 3: Insert with Right Rotation',
    description: 'Inserting 3, requiring right rotation to fix tree',
    steps: steps3
  });

  // Example 4: Insert requiring left-right rotation
  const tree4 = new RBTree();
  tree4.insert(10);
  tree4.insert(5);
  const steps4 = tree4.insert(7);
  examples.push({
    title: 'Example 4: Insert with Left-Right Rotation',
    description: 'Inserting 7, requiring left then right rotation',
    steps: steps4
  });

  // Example 5: Complex insertion
  const tree5 = new RBTree();
  tree5.insert(20);
  tree5.insert(10);
  tree5.insert(30);
  tree5.insert(5);
  const steps5 = tree5.insert(15);
  examples.push({
    title: 'Example 5: Complex Insertion',
    description: 'Inserting 15 into a larger tree',
    steps: steps5
  });

  return examples;
};

export const generateDeletionExamples = () => {
  const examples = [];

  // Example 1: Delete leaf node (red)
  const tree1 = new RBTree();
  tree1.insert(10);
  tree1.insert(5);
  tree1.insert(15);
  const steps1 = tree1.delete(5);
  examples.push({
    title: 'Example 1: Delete Red Leaf',
    description: 'Deleting red leaf node 5 (simple case)',
    steps: steps1
  });

  // Example 2: Delete node with one child
  const tree2 = new RBTree();
  tree2.insert(10);
  tree2.insert(5);
  tree2.insert(15);
  tree2.insert(3);
  const steps2 = tree2.delete(5);
  examples.push({
    title: 'Example 2: Delete Node with One Child',
    description: 'Deleting node 5 which has one child',
    steps: steps2
  });

  // Example 3: Delete node with two children
  const tree3 = new RBTree();
  tree3.insert(10);
  tree3.insert(5);
  tree3.insert(15);
  tree3.insert(3);
  tree3.insert(7);
  tree3.insert(12);
  tree3.insert(20);
  const steps3 = tree3.delete(10);
  examples.push({
    title: 'Example 3: Delete Node with Two Children',
    description: 'Deleting root node 10 (replaced by successor)',
    steps: steps3
  });

  // Example 4: Delete causing fixup
  const tree4 = new RBTree();
  tree4.insert(20);
  tree4.insert(10);
  tree4.insert(30);
  tree4.insert(5);
  tree4.insert(15);
  const steps4 = tree4.delete(30);
  examples.push({
    title: 'Example 4: Delete with Fixup',
    description: 'Deleting 30 requiring red-black fixup',
    steps: steps4
  });

  // Example 5: Complex deletion
  const tree5 = new RBTree();
  tree5.insert(20);
  tree5.insert(10);
  tree5.insert(30);
  tree5.insert(5);
  tree5.insert(15);
  tree5.insert(25);
  tree5.insert(35);
  const steps5 = tree5.delete(10);
  examples.push({
    title: 'Example 5: Complex Deletion',
    description: 'Deleting node 10 from larger tree',
    steps: steps5
  });

  return examples;
};

export const RB_TREE_RULES = [
  {
    number: 1,
    title: 'Node Color',
    description: 'Every node is either RED or BLACK'
  },
  {
    number: 2,
    title: 'Root Property',
    description: 'The root node is always BLACK'
  },
  {
    number: 3,
    title: 'Leaf Property',
    description: 'All NULL leaves (NIL) are BLACK'
  },
  {
    number: 4,
    title: 'Red Property',
    description: 'If a node is RED, both its children must be BLACK (no two consecutive red nodes)'
  },
  {
    number: 5,
    title: 'Black Height',
    description: 'Every path from a node to its descendant NULL nodes has the same number of BLACK nodes'
  }
];

export const INSERTION_INSTRUCTIONS = [
  {
    number: 1,
    title: 'BST Insert',
    description: 'Insert new node using standard BST insertion. Color the new node RED.'
  },
  {
    number: 2,
    title: 'Check Parent',
    description: 'If parent is BLACK, we are done. If parent is RED, proceed to fix violations.'
  },
  {
    number: 3,
    title: 'Case 1: Red Uncle',
    description: 'If uncle is RED: Recolor parent and uncle to BLACK, grandparent to RED. Move up to grandparent and repeat.'
  },
  {
    number: 4,
    title: 'Case 2: Triangle',
    description: 'If node is right child and parent is left child (or vice versa): Rotate parent in opposite direction.'
  },
  {
    number: 5,
    title: 'Case 3: Line',
    description: 'If node and parent form a line: Recolor parent to BLACK, grandparent to RED. Rotate grandparent.'
  },
  {
    number: 6,
    title: 'Fix Root',
    description: 'Always color the root BLACK to maintain root property.'
  }
];

export const DELETION_INSTRUCTIONS = [
  {
    number: 1,
    title: 'Find Node',
    description: 'Locate the node to delete using BST search.'
  },
  {
    number: 2,
    title: 'Node with 0-1 Child',
    description: 'If node has at most one child, replace it with its child (or NULL).'
  },
  {
    number: 3,
    title: 'Node with 2 Children',
    description: 'Find successor (minimum in right subtree), replace node value with successor, then delete successor.'
  },
  {
    number: 4,
    title: 'Check Color',
    description: 'If deleted node was RED, we are done. If BLACK, proceed to fix double-black violation.'
  },
  {
    number: 5,
    title: 'Sibling Cases',
    description: 'Case 1: Red sibling - Rotate and recolor. Case 2: Black sibling with black children - Recolor sibling RED.'
  },
  {
    number: 6,
    title: 'Rotation Cases',
    description: 'Case 3: Black sibling with red far child - Rotate parent. Case 4: Black sibling with red near child - Double rotation.'
  }
];
