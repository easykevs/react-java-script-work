import React, { useState } from 'react';

function Part2() {
  const [changed, setChanged] = useState(false);

  return (
    <div className="card">
      <span className="part-badge">Part 2</span>
      <h2>DOM Manipulation</h2>
      <p className="desc">
        In React, we update the DOM by changing <code>state</code> instead of
        using <code>document.getElementById()</code>. React re-renders
        the heading automatically.
      </p>

      {/* Heading changes based on state */}
      <h3
        className="dom-heading"
        style={{ color: changed ? '#7c6dfa' : '#e8e8f0' }}
      >
        {changed ? 'JavaScript is controlling this page!' : 'Welcome to my website'}
      </h3>

      <button onClick={() => setChanged(!changed)}>
        {changed ? 'Reset Heading' : 'Change Heading'}
      </button>
    </div>
  );
}

export default Part2;
