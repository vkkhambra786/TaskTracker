import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { taskService } from '../../services/taskService';
import { userService } from '../../services/userService';
import CreateTaskModal from './CreateTaskModal';
import EditTaskModal from './EditTaskModal';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    assigned_to: ''
  });

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tasksRes, employeesRes, statsRes] = await Promise.all([
        taskService.getAllTasks(filters),
        userService.getAllEmployees(),
        taskService.getStatistics()
      ]);
      
      setTasks(tasksRes.data);
      setEmployees(employeesRes.data);
      setStatistics(statsRes.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await taskService.createTask(taskData);
      setShowCreateModal(false);
      fetchData();
    } catch (err) {
      throw err;
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      await taskService.updateTask(id, taskData);
      setEditingTask(null);
      fetchData();
    } catch (err) {
      throw err;
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id);
        fetchData();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete task');
      }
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

  if (loading && !tasks.length) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading dashboard...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
            + Create New Task
          </button>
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

        {/* Filters */}
        <div className="card">
          <h2>Filters</h2>
          <div className="filters-grid">
            <div className="form-group">
              <label>Status</label>
              <select
                className="form-control"
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Assigned To</label>
              <select
                className="form-control"
                value={filters.assigned_to}
                onChange={(e) => setFilters({ ...filters, assigned_to: e.target.value })}
              >
                <option value="">All Employees</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="card">
          <h2>All Tasks ({tasks.length})</h2>
          {tasks.length === 0 ? (
            <p className="no-data">No tasks found. Create your first task!</p>
          ) : (
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Assigned To</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td>
                        <strong>{task.title}</strong>
                        <br />
                        <small>{task.description}</small>
                      </td>
                      <td>{task.assigned_to.name}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(task.status)}`}>
                          {formatStatus(task.status)}
                        </span>
                      </td>
                      <td>{formatDate(task.due_date)}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => setEditingTask(task)}
                          style={{ marginRight: '5px' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteTask(task.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Employees List */}
        <div className="card">
          <h2>Employees ({employees.length})</h2>
          <div className="employees-grid">
            {employees.map((employee) => (
              <div key={employee.id} className="employee-card">
                <h3>{employee.name}</h3>
                <p>{employee.email}</p>
                <span className="badge badge-in-progress">{employee.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showCreateModal && (
        <CreateTaskModal
          employees={employees}
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateTask}
        />
      )}

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          employees={employees}
          onClose={() => setEditingTask(null)}
          onUpdate={handleUpdateTask}
        />
      )}
    </>
  );
};

export default AdminDashboard;
