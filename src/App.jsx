import React, { useState, useEffect } from 'react';
import TreeVisualization from './TreeVisualization';
import { generateInsertionExamples, generateDeletionExamples, RB_TREE_RULES, INSERTION_INSTRUCTIONS, DELETION_INSTRUCTIONS } from './examples';
import './App.css';

function App() {
  const [operationType, setOperationType] = useState('insertion');
  const [examples, setExamples] = useState([]);
  const [currentExampleIndex, setCurrentExampleIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showRules, setShowRules] = useState(true);
  const [activeTab, setActiveTab] = useState('rules');

  const currentExample = examples[currentExampleIndex];
  const currentStep = currentExample?.steps[currentStepIndex];

  const getHighlightedInstruction = () => {
    if (!currentStep || !currentStep.description) return null;

    const desc = currentStep.description.toLowerCase();

    if (operationType === 'insertion') {
      if (desc.includes('starting insertion') || desc.includes('tree is empty') || (desc.includes('insert') && desc.includes('as'))) {
        return 1; // BST Insert
      }
      if (desc.includes('case 1') && desc.includes('uncle') && desc.includes('red')) {
        return 3; // Case 1: Red Uncle
      }
      if (desc.includes('case 2') && (desc.includes('right child') || desc.includes('left child'))) {
        return 4; // Case 2: Triangle
      }
      if (desc.includes('case 3') || (desc.includes('recolor') && desc.includes('rotate'))) {
        return 5; // Case 3: Line
      }
      if (desc.includes('root') && desc.includes('black')) {
        return 6; // Fix Root
      }
      if (desc.includes('recolor')) {
        return 3; // Likely recoloring case
      }
      if (desc.includes('rotate')) {
        return 5; // Likely rotation case
      }
    } else {
      // Deletion
      if (desc.includes('starting deletion') || desc.includes('found node')) {
        return 1; // Find Node
      }
      if (desc.includes('no left child') || desc.includes('no right child') || desc.includes('replace with')) {
        return 2; // Node with 0-1 Child
      }
      if (desc.includes('two children') || desc.includes('successor')) {
        return 3; // Node with 2 Children
      }
      if (desc.includes('was black') || desc.includes('fix violations')) {
        return 4; // Check Color
      }
      if (desc.includes('sibling') && desc.includes('red')) {
        return 5; // Sibling Cases
      }
      if (desc.includes('case') && desc.includes('rotation')) {
        return 6; // Rotation Cases
      }
    }

    return null;
  };

  const highlightedInstruction = getHighlightedInstruction();

  useEffect(() => {
    loadExamples(operationType);
  }, [operationType]);

  useEffect(() => {
    // Auto-switch to Operations tab when there's a highlighted instruction
    if (highlightedInstruction !== null && currentStepIndex > 0) {
      setActiveTab('operations');
    }
  }, [highlightedInstruction, currentStepIndex]);

  const loadExamples = (type) => {
    const newExamples = type === 'insertion'
      ? generateInsertionExamples()
      : generateDeletionExamples();
    setExamples(newExamples);
    setCurrentExampleIndex(0);
    setCurrentStepIndex(0);
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleNextStep = () => {
    if (currentExample && currentStepIndex < currentExample.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrevExample = () => {
    if (currentExampleIndex > 0) {
      setCurrentExampleIndex(currentExampleIndex - 1);
      setCurrentStepIndex(0);
    }
  };

  const handleNextExample = () => {
    if (currentExampleIndex < examples.length - 1) {
      setCurrentExampleIndex(currentExampleIndex + 1);
      setCurrentStepIndex(0);
    }
  };

  const handleOperationChange = (type) => {
    setOperationType(type);
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Red-Black Tree Visualizer</h1>
        <p className="subtitle">Interactive Step-by-Step Demonstration</p>
      </header>

      <div className="main-container">
        <div className="content-area">
          <div className="controls-section">
            <div className="operation-selector">
              <button
                className={`operation-btn ${operationType === 'insertion' ? 'active' : ''}`}
                onClick={() => handleOperationChange('insertion')}
              >
                Insertion
              </button>
              <button
                className={`operation-btn ${operationType === 'deletion' ? 'active' : ''}`}
                onClick={() => handleOperationChange('deletion')}
              >
                Deletion
              </button>
            </div>

            <div className="example-info">
              <h3 className="example-title">{currentExample?.title}</h3>
              <p className="example-description">{currentExample?.description}</p>
            </div>
          </div>

          <div className="visualization-section">
            <TreeVisualization
              tree={currentStep?.tree}
              highlightNodes={currentStep?.highlightNodes}
              action={currentStep?.action}
            />
          </div>

          <div className="step-info">
            <div className="step-description">
              {currentStep?.description}
            </div>
            <div className="step-counter">
              Step {currentStepIndex + 1} of {currentExample?.steps.length}
            </div>
          </div>

          <div className="navigation-controls">
            <div className="example-navigation">
              <button
                className="nav-btn"
                onClick={handlePrevExample}
                disabled={currentExampleIndex === 0}
              >
                ← Prev Example
              </button>
              <span className="example-counter">
                Example {currentExampleIndex + 1} of {examples.length}
              </span>
              <button
                className="nav-btn"
                onClick={handleNextExample}
                disabled={currentExampleIndex === examples.length - 1}
              >
                Next Example →
              </button>
            </div>

            <div className="step-navigation">
              <button
                className="nav-btn primary"
                onClick={handlePrevStep}
                disabled={currentStepIndex === 0}
              >
                ← Previous Step
              </button>
              <button
                className="nav-btn primary"
                onClick={handleNextStep}
                disabled={!currentExample || currentStepIndex === currentExample.steps.length - 1}
              >
                Next Step →
              </button>
            </div>
          </div>
        </div>

        <aside className={`sidebar ${showRules ? 'open' : 'closed'}`}>
          <button
            className="toggle-sidebar"
            onClick={() => setShowRules(!showRules)}
          >
            {showRules ? '→' : '←'}
          </button>

          {showRules && (
            <div className="rules-section">
              <div className="tabs">
                <button
                  className={`tab ${activeTab === 'rules' ? 'active' : ''}`}
                  onClick={() => setActiveTab('rules')}
                >
                  RB-Tree Rules
                </button>
                <button
                  className={`tab ${activeTab === 'operations' ? 'active' : ''}`}
                  onClick={() => setActiveTab('operations')}
                >
                  Operations
                </button>
              </div>

              {activeTab === 'rules' && (
                <div className="tab-content">
                  <div className="rules-list">
                    {RB_TREE_RULES.map((rule) => (
                      <div key={rule.number} className="rule-item">
                        <div className="rule-number">{rule.number}</div>
                        <div className="rule-content">
                          <h4 className="rule-title-text">{rule.title}</h4>
                          <p className="rule-description">{rule.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="legend">
                    <h3 className="legend-title">Legend</h3>
                    <div className="legend-items">
                      <div className="legend-item">
                        <div className="legend-color red"></div>
                        <span>Red Node</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-color black"></div>
                        <span>Black Node</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-color highlighted"></div>
                        <span>Highlighted</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'operations' && (
                <div className="operations-content">
                  <h3 className="operations-title">
                    {operationType === 'insertion' ? 'Insertion' : 'Deletion'} Instructions
                  </h3>
                  <div className="rules-list">
                    {(operationType === 'insertion' ? INSERTION_INSTRUCTIONS : DELETION_INSTRUCTIONS).map((instruction) => (
                      <div
                        key={instruction.number}
                        className={`rule-item ${highlightedInstruction === instruction.number ? 'active-instruction' : ''}`}
                      >
                        <div className="rule-number">{instruction.number}</div>
                        <div className="rule-content">
                          <h4 className="rule-title-text">{instruction.title}</h4>
                          <p className="rule-description">{instruction.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;
