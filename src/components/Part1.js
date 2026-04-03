import React, { useState } from 'react';

function Part1() {
  const [studentName, setStudentName] = useState('');
  const [courseName, setCourseName]   = useState('');
  const [year, setYear]               = useState('');
  const [message, setMessage]         = useState('');
  const [error, setError]             = useState('');

  function handleSubmit() {
    if (!studentName || !courseName || !year) {
      setError('Please fill in all three fields!');
      setMessage('');
      return;
    }

    const msg = `Welcome ${studentName} to the ${courseName} course. (Year: ${year})`;

    
    console.log(msg);

    setMessage(msg);
    setError('');
  }

  return (
    <div className="card">
      <span className="part-badge">Part 1</span>
      <h2>JavaScript Basics</h2>
      <p className="desc">
        Declares variables for student name, course name, and year, then
        displays a welcome message. Check your browser console too!
      </p>

      <div className="form-row">
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course Name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={{ maxWidth: '100px' }}
        />
      </div>

      <button onClick={handleSubmit}>Show Welcome Message</button>

      {error   && <div className="output-box" style={{ color: '#f05d6e' }}>{error}</div>}
      {message && <div className="output-box">✅ {message}</div>}
    </div>
  );
}

export default Part1;
