import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getStoredTasks, saveStoredTasks } from '../utils/localStorage';
import TaskColumn from '../components/TaskColumn';
import TaskForm from '../components/TaskForm';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Load all tasks on mount
  useEffect(() => {
    const loadedTasks = getStoredTasks();
    setTasks(loadedTasks);
  }, []);

  // Filter tasks to show only those belonging to the current user
  const userTasks = tasks.filter((task) => task.userId === user?.id);

  const handleCreateOrUpdateTask = (formData) => {
    let updatedTasks;
    
    if (editingTask) {
      // Edit mode
      updatedTasks = tasks.map((t) =>
        t.id === editingTask.id ? { ...t, ...formData } : t
      );
      setEditingTask(null);
    } else {
      // Create mode
      const newTask = {
        id: Date.now().toString(),
        userId: user.id, // associate task with the logged-in user
        title: formData.title,
        description: formData.description,
        stage: formData.stage,
        createdAt: new Date().toISOString(),
      };
      updatedTasks = [...tasks, newTask];
    }

    setTasks(updatedTasks);
    saveStoredTasks(updatedTasks);
  };

  const handleMoveTask = (taskId, newStage) => {
    const updatedTasks = tasks.map((t) =>
      t.id === taskId ? { ...t, stage: newStage } : t
    );
    setTasks(updatedTasks);
    saveStoredTasks(updatedTasks);
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const updatedTasks = tasks.filter((t) => t.id !== taskId);
      setTasks(updatedTasks);
      saveStoredTasks(updatedTasks);
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  // Group user tasks by column stage
  const todoTasks = userTasks.filter((t) => t.stage === 'Todo');
  const inProgressTasks = userTasks.filter((t) => t.stage === 'In Progress');
  const doneTasks = userTasks.filter((t) => t.stage === 'Done');

  return (
    <div className="dashboard-container" id="dashboard-page">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h2 className="welcome-title">Welcome, {user?.name || 'User'}!</h2>
          <p className="welcome-subtitle">Here is a quick look at your tasks board.</p>
        </div>

        <div className="dashboard-actions">
          <button onClick={openCreateModal} className="add-task-btn" id="add-task-btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Add Task</span>
          </button>
        </div>
      </div>

      <div className="board-container" id="task-board">
        <TaskColumn
          title="To Do"
          stage="Todo"
          tasks={todoTasks}
          onMoveTask={handleMoveTask}
          onEditTask={handleEditClick}
          onDeleteTask={handleDeleteTask}
        />
        
        <TaskColumn
          title="In Progress"
          stage="In Progress"
          tasks={inProgressTasks}
          onMoveTask={handleMoveTask}
          onEditTask={handleEditClick}
          onDeleteTask={handleDeleteTask}
        />
        
        <TaskColumn
          title="Done"
          stage="Done"
          tasks={doneTasks}
          onMoveTask={handleMoveTask}
          onEditTask={handleEditClick}
          onDeleteTask={handleDeleteTask}
        />
      </div>

      <TaskForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleCreateOrUpdateTask}
        task={editingTask}
      />
    </div>
  );
};

export default Dashboard;
