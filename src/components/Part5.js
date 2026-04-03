import React, { useState } from 'react';

function Part5() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Study JavaScript', done: false },
    { id: 2, text: 'Finish assignment', done: false },
    { id: 3, text: 'Practice coding',  done: false },
  ]);

  function addTask() {
    if (!input.trim()) return;
    const newTask = {
      id:   Date.now(),
      text: input.trim(),
      done: false,
    };
    setTasks([...tasks, newTask]);
    setInput('');
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  }

  function removeTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') addTask();
  }

  const completed = tasks.filter((t) => t.done).length;

  return (
    <div className="card">
      <span className="part-badge">Part 5 — Mini Project</span>
      <h2>To-Do List</h2>
      <p className="desc">
        Add tasks, mark them as completed ✅, or remove them 🗑.
        Press <code>Enter</code> to add quickly.
      </p>

      {/* Input */}
      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task list */}
      {tasks.length === 0 ? (
        <p className="empty-msg">No tasks yet. Add one above!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span
                className={`task-text ${task.done ? 'done' : ''}`}
                onClick={() => toggleTask(task.id)}
              >
                {task.text}
              </span>
              <button className="btn-done"   onClick={() => toggleTask(task.id)}>
                {task.done ? 'Undo' : '✅ Done'}
              </button>
              <button className="btn-remove" onClick={() => removeTask(task.id)}>
                🗑 Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <p className="task-counter">{completed} / {tasks.length} completed</p>
      )}
    </div>
  );
}

export default Part5;
