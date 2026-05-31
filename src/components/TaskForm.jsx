import React, { useState, useEffect } from 'react';
import '../styles/components.css';
import '../styles/auth.css'; // sharing form layout/error classes

const TaskForm = ({ isOpen, onClose, onSubmit, task = null }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [stage, setStage] = useState('Todo');
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setStage(task.stage || 'Todo');
    } else {
      setTitle('');
      setDescription('');
      setStage('Todo');
    }
    setError('');
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Task title is required');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      stage,
    });
    
    // Clear inputs and close
    setTitle('');
    setDescription('');
    setStage('Todo');
    setError('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} id="task-form-modal">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">{task ? 'Edit Task' : 'Add Task'}</h3>
          <button onClick={onClose} className="close-btn" title="Close" id="close-modal-btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-body">
            <div className="auth-form">
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (e.target.value.trim()) setError('');
                  }}
                  placeholder="Enter task title"
                  className={`form-input ${error ? 'has-error' : ''}`}
                  id="task-title-input"
                />
                {error && <span className="form-error" id="task-title-error">{error}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter task description (optional)"
                  className="form-input form-textarea"
                  id="task-desc-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stage</label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="form-input"
                  id="task-stage-input"
                >
                  <option value="Todo">Todo</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary" id="cancel-task-btn">
              Cancel
            </button>
            <button type="submit" className="btn-primary" id="submit-task-btn">
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
