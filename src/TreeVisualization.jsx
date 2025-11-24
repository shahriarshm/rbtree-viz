import React, { useEffect, useState } from 'react';
import './TreeVisualization.css';

const TreeVisualization = ({ tree, highlightNodes = [], action = '' }) => {
  const [nodePositions, setNodePositions] = useState({});
  const nodeRadius = 30;
  const levelHeight = 100;
  const minHorizontalSpacing = 80;

  useEffect(() => {
    if (tree) {
      const positions = calculatePositions(tree);
      setNodePositions(positions);
    }
  }, [tree]);

  const calculatePositions = (root) => {
    if (!root) return {};

    const positions = {};
    const getTreeWidth = (node) => {
      if (!node) return 0;
      const leftWidth = getTreeWidth(node.left);
      const rightWidth = getTreeWidth(node.right);
      return Math.max(1, leftWidth + rightWidth);
    };

    const assignPositions = (node, x, y, horizontalSpace) => {
      if (!node) return;

      positions[node.value] = { x, y };

      const leftWidth = getTreeWidth(node.left);
      const rightWidth = getTreeWidth(node.right);
      const leftSpace = (leftWidth / (leftWidth + rightWidth || 1)) * horizontalSpace;
      const rightSpace = horizontalSpace - leftSpace;

      if (node.left) {
        assignPositions(
          node.left,
          x - leftSpace / 2,
          y + levelHeight,
          leftSpace
        );
      }

      if (node.right) {
        assignPositions(
          node.right,
          x + rightSpace / 2,
          y + levelHeight,
          rightSpace
        );
      }
    };

    const treeWidth = getTreeWidth(root);
    const totalWidth = treeWidth * minHorizontalSpacing;
    assignPositions(root, 0, 50, totalWidth);

    return positions;
  };

  const renderEdges = (node) => {
    if (!node) return null;

    const edges = [];
    const parentPos = nodePositions[node.value];

    if (node.left && parentPos) {
      const childPos = nodePositions[node.left.value];
      if (childPos) {
        edges.push(
          <line
            key={`edge-${node.value}-${node.left.value}`}
            x1={parentPos.x}
            y1={parentPos.y}
            x2={childPos.x}
            y2={childPos.y}
            className="tree-edge"
          />
        );
      }
      edges.push(...renderEdges(node.left));
    }

    if (node.right && parentPos) {
      const childPos = nodePositions[node.right.value];
      if (childPos) {
        edges.push(
          <line
            key={`edge-${node.value}-${node.right.value}`}
            x1={parentPos.x}
            y1={parentPos.y}
            x2={childPos.x}
            y2={childPos.y}
            className="tree-edge"
          />
        );
      }
      edges.push(...renderEdges(node.right));
    }

    return edges;
  };

  const renderNodes = (node) => {
    if (!node) return null;

    const nodes = [];
    const pos = nodePositions[node.value];

    if (pos) {
      const isHighlighted = highlightNodes.includes(node.value);
      const nodeClass = `tree-node ${node.color.toLowerCase()} ${isHighlighted ? 'highlighted' : ''} ${action}`;

      nodes.push(
        <g key={`node-${node.value}`} className={nodeClass}>
          <circle
            cx={pos.x}
            cy={pos.y}
            r={nodeRadius}
            className="node-circle"
          />
          <text
            x={pos.x}
            y={pos.y}
            className="node-text"
            dominantBaseline="middle"
            textAnchor="middle"
          >
            {node.value}
          </text>
        </g>
      );
    }

    if (node.left) nodes.push(...renderNodes(node.left));
    if (node.right) nodes.push(...renderNodes(node.right));

    return nodes;
  };

  if (!tree) {
    return (
      <div className="tree-container">
        <div className="empty-tree">Empty Tree</div>
      </div>
    );
  }

  const allPositions = Object.values(nodePositions);
  const minX = Math.min(...allPositions.map(p => p.x)) - nodeRadius - 20;
  const maxX = Math.max(...allPositions.map(p => p.x)) + nodeRadius + 20;
  const minY = 0;
  const maxY = Math.max(...allPositions.map(p => p.y)) + nodeRadius + 20;

  const width = maxX - minX;
  const height = maxY - minY;
  const viewBox = `${minX} ${minY} ${width} ${height}`;

  return (
    <div className="tree-container">
      <svg
        className="tree-svg"
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
      >
        <g className="edges">
          {renderEdges(tree)}
        </g>
        <g className="nodes">
          {renderNodes(tree)}
        </g>
      </svg>
    </div>
  );
};

export default TreeVisualization;
