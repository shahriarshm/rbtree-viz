# Red-Black Tree Visualizer

An interactive step-by-step visualization tool for demonstrating Red-Black Tree insertion and deletion operations. Perfect for teaching advanced algorithms classes!

## Features

- **Step-by-Step Visualization**: Navigate through each step of insertion and deletion operations
- **Multiple Examples**: 5 insertion examples and 5 deletion examples covering different cases
- **Animated Transitions**: Smooth animations for node insertions, rotations, and recoloring
- **Interactive Controls**: Next/Previous buttons for both steps and examples
- **Red-Black Tree Rules**: Sidebar displaying all 5 RB-Tree properties
- **Beautiful UI**: Modern gradient design with smooth animations

## Getting Started

The application is currently running at: **http://localhost:5173/**

### Commands

- `npm run dev` - Start development server (already running!)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## How to Use

1. **Choose Operation Type**: Click "Insertion" or "Deletion" at the top
2. **Select Example**: Use "Prev Example" / "Next Example" buttons to browse examples
3. **Step Through**: Use "Previous Step" / "Next Step" to walk through each operation
4. **View Rules**: Toggle the sidebar to see Red-Black Tree properties and legend

## Red-Black Tree Operations Covered

### Insertion Examples
1. Insert into empty tree
2. Insert with recoloring (Case 1 - red uncle)
3. Insert with right rotation (Case 2 & 3)
4. Insert with left-right rotation
5. Complex insertion in larger tree

### Deletion Examples
1. Delete red leaf node (simple case)
2. Delete node with one child
3. Delete node with two children (successor replacement)
4. Delete with red-black fixup required
5. Complex deletion in larger tree

## Color Coding

- **Red Nodes**: Displayed with red/pink fill
- **Black Nodes**: Displayed with dark gray/black fill
- **Highlighted Nodes**: Pulsing animation on nodes involved in current step

## Technologies Used

- React 18
- Vite
- SVG for tree rendering
- CSS animations for smooth transitions

Enjoy teaching Red-Black Trees!
