import React from 'react';
import '../styles/components.css';

const TaskCard = ({ task, onMoveTask, onEditTask, onDeleteTask }) => {
  const { id, title, description, stage, createdAt } = task;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStageClass = (currentStage) => {
    switch (currentStage) {
      case 'Todo':
        return 'todo';
      case 'In Progress':
        return 'in-progress';
      case 'Done':
        return 'done';
      default:
        return '';
    }
  };

  return (
    <div className="task-card" id={`task-card-${id}`}>
      <div className="task-card-header">
        <h4 className="task-title">{title}</h4>
        <div className="task-actions">
          <button
            onClick={() => onEditTask(task)}
            className="action-btn edit"
            title="Edit Task"
            id={`edit-task-btn-${id}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          
          <button
            onClick={() => onDeleteTask(id)}
            className="action-btn delete"
            title="Delete Task"
            id={`delete-task-btn-${id}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
          </button>
        </div>
      </div>

      {description && <p className="task-desc">{description}</p>}

      <div className="task-card-footer">
        <span className="task-date">{formatDate(createdAt)}</span>
        
        <select
          value={stage}
          onChange={(e) => onMoveTask(id, e.target.value)}
          className={`stage-select ${getStageClass(stage)}`}
          id={`stage-select-${id}`}
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
