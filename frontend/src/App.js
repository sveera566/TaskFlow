import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:8080/api/tasks';
const AI_URL = 'http://localhost:8080/api/ai';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, priority })
      });
      const newTask = await response.json();
      setTasks([...tasks, newTask]);
      setTitle('');
      setDescription('');
      setPriority('medium');
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const toggleComplete = async (id) => {
    const task = tasks.find(t => t.id === id);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, completed: !task.completed })
      });
      const updatedTask = await response.json();
      setTasks(tasks.map(t => t.id === id ? updatedTask : t));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const getAISuggestion = async (taskTitle) => {
    setAiLoading(true);
    setAiSuggestion('');
    try {
      const response = await fetch(`${AI_URL}/suggest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: taskTitle })
      });
      const data = await response.json();
      setAiSuggestion(data.suggestion);
    } catch (error) {
      console.error('Error getting AI suggestion:', error);
      setAiSuggestion('Error connecting to AI service');
    }
    setAiLoading(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  const renderAISuggestion = (text) => {
    const lines = text.split('\\n').filter(line => line.trim());
    return lines.map((line, index) => (
      <p key={index} style={{ marginBottom: '6px' }}>{line}</p>
    ));
  };

  return (
    <div className="app">
      <header className="header">
        <h1>TaskFlow</h1>
        <p>AI-Powered Task Manager</p>
      </header>

      <form className="task-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      {aiSuggestion && (
        <div className="ai-box">
          <h3>AI Suggestion</h3>
          {renderAISuggestion(aiSuggestion)}
          <button className="close-btn" onClick={() => setAiSuggestion('')}>Close</button>
        </div>
      )}

      <div className="task-list">
        {tasks.length === 0 ? (
          <p className="empty">No tasks yet. Add one above!</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <div className="task-header">
                <div className="task-title-row">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                  />
                  <h3 className={task.completed ? 'done' : ''}>{task.title}</h3>
                </div>
                <span className="priority-badge" style={{ backgroundColor: getPriorityColor(task.priority) }}>
                  {task.priority}
                </span>
              </div>
              {task.description && <p className="task-desc">{task.description}</p>}
              <div className="task-footer">
                <span className="task-date">
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
                <div className="task-actions">
                  <button className="ai-btn" onClick={() => getAISuggestion(task.title)} disabled={aiLoading}>
                    {aiLoading ? 'Thinking...' : 'AI Suggest'}
                  </button>
                  <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
