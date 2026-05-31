import React from 'react';
import TaskCard from './TaskCard';
import '../styles/components.css';

const TaskColumn = ({ title, stage, tasks, onMoveTask, onEditTask, onDeleteTask }) => {
  const getDotClass = (currentStage) => {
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
    <div className="task-column" id={`column-${stage.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="column-header">
        <div className="column-title-wrapper">
          <span className={`column-dot ${getDotClass(stage)}`}></span>
          <h3 className="column-title">{title}</h3>
        </div>
        <span className="column-badge" id={`badge-${stage.toLowerCase().replace(/\s+/g, '-')}`}>
          {tasks.length}
        </span>
      </div>

      <div className="column-tasks">
        {tasks.length === 0 ? (
          <div className="empty-state" id={`empty-state-${stage.toLowerCase().replace(/\s+/g, '-')}`}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
            <span className="empty-state-text">No tasks in this column</span>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onMoveTask={onMoveTask}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
