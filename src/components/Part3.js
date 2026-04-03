import React, { useState, useEffect, useRef } from 'react';

function Part3() {
  const [message, setMessage] = useState('');
  const buttonRef = useRef(null);

  useEffect(() => {
    const btn = buttonRef.current;

    function handleClick() {
      setMessage('🖱️ You clicked the button!');
    }

    btn.addEventListener('click', handleClick);
    return () => {
      btn.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div className="card">
      <span className="part-badge">Part 3</span>
      <h2>Event Handling</h2>
      <p className="desc">
        This uses <code>useEffect</code> + <code>addEventListener()</code> —
        exactly like the plain JS version. The ref gives us a direct
        reference to the DOM button element.
      </p>

      <button ref={buttonRef}>Click Me!</button>

      {message && <p className="event-msg">{message}</p>}
    </div>
  );
}

export default Part3;
