import api from './api';

export const userService = {
  // Get all users
  getAllUsers: async () => {
    const response = await api.get('/users');
    return response.data;
  },

  // Get all employees
  getAllEmployees: async () => {
    const response = await api.get('/users/employees');
    return response.data;
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  // Get tasks for a user
  getUserTasks: async (id, status = '') => {
    const params = status ? `?status=${status}` : '';
    const response = await api.get(`/users/${id}/tasks${params}`);
    return response.data;
  }
};
