const KEYS = {
  USERS: 'users',
  CURRENT_USER: 'currentUser',
  TASKS: 'tasks',
};

export const getStoredUsers = () => {
  try {
    const users = localStorage.getItem(KEYS.USERS);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users from localStorage', error);
    return [];
  }
};

export const saveStoredUsers = (users) => {
  try {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage', error);
  }
};

export const getStoredCurrentUser = () => {
  try {
    const user = localStorage.getItem(KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error reading currentUser from localStorage', error);
    return null;
  }
};

export const setStoredCurrentUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.CURRENT_USER);
    }
  } catch (error) {
    console.error('Error saving currentUser to localStorage', error);
  }
};

export const removeStoredCurrentUser = () => {
  try {
    localStorage.removeItem(KEYS.CURRENT_USER);
  } catch (error) {
    console.error('Error removing currentUser from localStorage', error);
  }
};

export const getStoredTasks = () => {
  try {
    const tasks = localStorage.getItem(KEYS.TASKS);
    return tasks ? JSON.parse(tasks) : [];
  } catch (error) {
    console.error('Error reading tasks from localStorage', error);
    return [];
  }
};

export const saveStoredTasks = (tasks) => {
  try {
    localStorage.setItem(KEYS.TASKS, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to localStorage', error);
  }
};
