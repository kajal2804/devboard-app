import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const TECH_TAGS = ['React', 'Node.js', 'MongoDB', 'Express', 'HTML/CSS', 'JavaScript', 'Git', 'API', 'Bug', 'Other'];
const PRIORITIES = ['low', 'medium', 'high'];
const PRIORITY_COLOR = { low: '#68d391', medium: '#f6ad55', high: '#fc8181' };
const COLUMNS = ['todo', 'in-progress', 'done'];
const COLUMN_LABELS = { 'todo': '📋 To Do', 'in-progress': '⚡ In Progress', 'done': '✅ Done' };

const emptyForm = { title: '', description: '', priority: 'medium', techTags: [], dueDate: '' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [filterTag, setFilterTag] = useState('');

  useEffect(() => { fetchTasks(); }, [filterTag]);

  async function fetchTasks() {
    try {
      const params = filterTag ? { tag: filterTag } : {};
      const res = await axios.get('/api/tasks', { params });
      setTasks(res.data.data);
    } catch {
      setError('Could not load tasks. Is the server running?');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    try {
      await axios.post('/api/tasks', form);
      setForm(emptyForm);
      setShowForm(false);
      fetchTasks();
    } catch {
      setError('Failed to create task.');
    }
    setSubmitting(false);
  }

  async function updateStatus(id, status) {
    try {
      await axios.patch(`/api/tasks/${id}/status`, { status });
      fetchTasks();
    } catch {
      setError('Failed to update status.');
    }
  }

  async function deleteTask(id) {
    try {
      await axios.delete(`/api/tasks/${id}`);
      fetchTasks();
    } catch {
      setError('Failed to delete task.');
    }
  }

  function toggleTag(tag) {
    setForm(prev => ({
      ...prev,
      techTags: prev.techTags.includes(tag)
        ? prev.techTags.filter(t => t !== tag)
        : [...prev.techTags, tag]
    }));
  }

  const tasksByStatus = (status) => tasks.filter(t => t.status === status);

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>🛠 DevBoard</h1>
          <p>Your personal dev task tracker — built with MERN stack</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ New Task'}
        </button>
      </header>

      {error && <div className="error-banner" onClick={() => setError('')}>{error} ✕</div>}

      {showForm && (
        <form className="task-form" onSubmit={handleSubmit}>
          <h3>Create New Task</h3>
          <input
            className="input" placeholder="Task title *"
            value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            className="textarea" placeholder="Description (optional)"
            rows={3} value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <div className="tag-row">
                {PRIORITIES.map(p => (
                  <button type="button" key={p}
                    className={`tag-btn ${form.priority === p ? 'selected' : ''}`}
                    style={form.priority === p ? { background: PRIORITY_COLOR[p], color: '#fff', borderColor: PRIORITY_COLOR[p] } : {}}
                    onClick={() => setForm({ ...form, priority: p })}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input type="date" className="input"
                value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Tech Tags</label>
            <div className="tag-row">
              {TECH_TAGS.map(tag => (
                <button type="button" key={tag}
                  className={`tag-btn ${form.techTags.includes(tag) ? 'selected' : ''}`}
                  onClick={() => toggleTag(tag)}>{tag}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn-primary" disabled={submitting || !form.title.trim()}>
            {submitting ? 'Adding...' : 'Add Task'}
          </button>
        </form>
      )}

      {/* Filter bar */}
      <div className="filter-bar">
        <span>Filter by tech:</span>
        <button className={`tag-btn ${filterTag === '' ? 'selected' : ''}`} onClick={() => setFilterTag('')}>All</button>
        {TECH_TAGS.map(tag => (
          <button key={tag} className={`tag-btn ${filterTag === tag ? 'selected' : ''}`}
            onClick={() => setFilterTag(tag)}>{tag}</button>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="board">
        {COLUMNS.map(col => (
          <div key={col} className="column">
            <div className="col-header">
              <span>{COLUMN_LABELS[col]}</span>
              <span className="col-count">{tasksByStatus(col).length}</span>
            </div>
            {tasksByStatus(col).length === 0 && (
              <p className="col-empty">No tasks here</p>
            )}
            {tasksByStatus(col).map(task => (
              <div key={task._id} className="task-card">
                <div className="task-top">
                  <span className="priority-dot" style={{ background: PRIORITY_COLOR[task.priority] }} title={task.priority} />
                  <span className="task-title">{task.title}</span>
                  <button className="btn-delete" onClick={() => deleteTask(task._id)}>🗑</button>
                </div>
                {task.description && <p className="task-desc">{task.description}</p>}
                {task.techTags?.length > 0 && (
                  <div className="tag-row">
                    {task.techTags.map(t => <span key={t} className="tech-badge">{t}</span>)}
                  </div>
                )}
                {task.dueDate && (
                  <p className="due-date">📅 {new Date(task.dueDate).toLocaleDateString()}</p>
                )}
                <div className="status-btns">
                  {COLUMNS.filter(c => c !== col).map(c => (
                    <button key={c} className="btn-status" onClick={() => updateStatus(task._id, c)}>
                      → {c}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
