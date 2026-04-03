import React, { useState } from 'react';

function Part4() {
  const [num1, setNum1]   = useState('');
  const [num2, setNum2]   = useState('');
  const [result, setResult] = useState(null);
  const [error, setError]   = useState('');

  function calculate() {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setError('⚠️ Please enter two valid numbers.');
      setResult(null);
      return;
    }

    setError('');
    setResult({
      addition:       a + b,
      subtraction:    a - b,
      multiplication: a * b,
      division:       b !== 0 ? (a / b).toFixed(2) : 'Cannot divide by zero',
    });
  }

  const ops = result
    ? [
        { label: 'Addition',       symbol: '➕', value: result.addition },
        { label: 'Subtraction',    symbol: '➖', value: result.subtraction },
        { label: 'Multiplication', symbol: '✖️',  value: result.multiplication },
        { label: 'Division',       symbol: '➗', value: result.division },
      ]
    : [];

  return (
    <div className="card">
      <span className="part-badge">Part 4</span>
      <h2>Simple Calculator</h2>
      <p className="desc">
        Enter two numbers and click Calculate to see all four operations.
      </p>

      <div className="form-row">
        <input
          type="number"
          placeholder="Number 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Number 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>

      <button onClick={calculate}>Calculate</button>

      {error && (
        <div className="output-box" style={{ color: '#f05d6e' }}>{error}</div>
      )}

      {result && (
        <div className="calc-grid">
          {ops.map((op) => (
            <div className="calc-item" key={op.label}>
              <div className="value">{op.value}</div>
              <div className="op-label">{op.symbol} {op.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Part4;
