import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { taskService } from '../../services/taskService';
import './EmployeeDashboard.css';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('');
  const [updatingTask, setUpdatingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
    fetchStatistics();
  }, [filter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const filters = {};
      if (filter) filters.status = filter;
      
      const response = await taskService.getAllTasks(filters);
      setTasks(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const response = await taskService.getStatistics();
      setStatistics(response.data);
    } catch (err) {
      console.error('Failed to fetch statistics', err);
    }
  };

  const handleStatusUpdate = async (taskId, newStatus) => {
    try {
      setUpdatingTask(taskId);
      await taskService.updateTask(taskId, { status: newStatus });
      await fetchTasks();
      await fetchStatistics();
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task status');
    } finally {
      setUpdatingTask(null);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending':
        return 'badge-pending';
      case 'in_progress':
        return 'badge-in-progress';
      case 'completed':
        return 'badge-completed';
      default:
        return '';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const formatStatus = (status) => {
    return status.replace('_', ' ').toUpperCase();
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'pending':
        return 'in_progress';
      case 'in_progress':
        return 'completed';
      default:
        return null;
    }
  };

  const getStatusActionLabel = (currentStatus) => {
    switch (currentStatus) {
      case 'pending':
        return 'Start Task';
      case 'in_progress':
        return 'Mark Complete';
      default:
        return null;
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();
  };

  if (loading && !tasks.length) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading your tasks...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>My Tasks</h1>
            <p className="welcome-text">Welcome back, {user?.name}!</p>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Statistics Cards */}
        {statistics && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{statistics.total}</h3>
              <p>Total Tasks</p>
            </div>
            <div className="stat-card pending">
              <h3>{statistics.pending}</h3>
              <p>Pending</p>
            </div>
            <div className="stat-card in-progress">
              <h3>{statistics.in_progress}</h3>
              <p>In Progress</p>
            </div>
            <div className="stat-card completed">
              <h3>{statistics.completed}</h3>
              <p>Completed</p>
            </div>
          </div>
        )}

        {/* Filter */}
        <div className="card">
          <div className="filter-section">
            <label>Filter by Status:</label>
            <select
              className="form-control filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Tasks List */}
        <div className="tasks-container">
          {tasks.length === 0 ? (
            <div className="card">
              <p className="no-data">No tasks assigned yet.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <h3>{task.title}</h3>
                  <span className={`badge ${getStatusBadgeClass(task.status)}`}>
                    {formatStatus(task.status)}
                  </span>
                </div>
                
                <p className="task-description">{task.description}</p>
                
                <div className="task-meta">
                  <div className="meta-item">
                    <strong>Due Date:</strong>
                    <span className={isOverdue(task.due_date) && task.status !== 'completed' ? 'overdue' : ''}>
                      {formatDate(task.due_date)}
                      {isOverdue(task.due_date) && task.status !== 'completed' && ' (Overdue)'}
                    </span>
                  </div>
                  <div className="meta-item">
                    <strong>Created:</strong> {formatDate(task.created_at)}
                  </div>
                </div>

                {task.status !== 'completed' && getNextStatus(task.status) && (
                  <div className="task-actions">
                    <button
                      className={`btn ${task.status === 'pending' ? 'btn-primary' : 'btn-success'}`}
                      onClick={() => handleStatusUpdate(task.id, getNextStatus(task.status))}
                      disabled={updatingTask === task.id}
                    >
                      {updatingTask === task.id ? 'Updating...' : getStatusActionLabel(task.status)}
                    </button>
                  </div>
                )}

                {task.status === 'completed' && (
                  <div className="task-completed-badge">
                    ✓ Task Completed
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default EmployeeDashboard;
