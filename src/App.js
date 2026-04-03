import React, { useState } from 'react';
import './App.css';
import Part1 from './components/Part1';
import Part2 from './components/Part2';
import Part3 from './components/Part3';
import Part4 from './components/Part4';
import Part5 from './components/Part5';

const TABS = [
  { label: 'Part 1 – Basics',       component: <Part1 /> },
  { label: 'Part 2 – DOM',          component: <Part2 /> },
  { label: 'Part 3 – Events',       component: <Part3 /> },
  { label: 'Part 4 – Calculator',   component: <Part4 /> },
  { label: 'Part 5 – To-Do List',   component: <Part5 /> },
];

function App() {
  const [active, setActive] = useState(0);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>🧠 JavaScript Assignment</h1>
        <p>Built with React JS — All 5 Parts</p>
      </header>

      {/* Tab Navigation */}
      <nav className="tabs">
        {TABS.map((tab, i) => (
          <button
            key={i}
            className={`tab-btn ${active === i ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Active Part */}
      <main className="content">
        {TABS[active].component}
      </main>
    </div>
  );
}

export default App;
