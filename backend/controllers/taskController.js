const { validationResult } = require('express-validator');
const Task = require('../models/Task');
const User = require('../models/User');

// Create a new task (admin only)
const createTask = async (req, res, next) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, description, assigned_to, status, due_date } = req.body;

    // Check if assigned user exists
    const assignedUser = await User.findById(assigned_to);
    if (!assignedUser) {
      return res.status(404).json({
        success: false,
        message: 'Assigned user not found'
      });
    }

    // Create task
    const taskId = await Task.create({
      title,
      description,
      assigned_to,
      status: status || 'pending',
      due_date
    });

    // Get created task with user details
    const task = await Task.findById(taskId);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// Get all tasks
const getAllTasks = async (req, res, next) => {
  try {
    const { status, assigned_to } = req.query;
    
    // Build filters
    const filters = {};
    if (status) filters.status = status;
    if (assigned_to) filters.assigned_to = assigned_to;

    // If user is employee, only show their tasks
    if (req.user.role === 'employee') {
      filters.assigned_to = req.user.id;
    }

    const tasks = await Task.findAll(filters);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// Get single task by ID
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // If user is employee, check if task is assigned to them
    if (req.user.role === 'employee' && task.assigned_to.id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only view your own tasks.'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// Update task
const updateTask = async (req, res, next) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const { title, description, status, due_date, assigned_to } = req.body;

    // Check if task exists
    const existingTask = await Task.findById(id);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // If user is employee, they can only update status and only for their own tasks
    if (req.user.role === 'employee') {
      if (existingTask.assigned_to.id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. You can only update your own tasks.'
        });
      }
      
      // Employees can only update status
      if (title || description || due_date || assigned_to) {
        return res.status(403).json({
          success: false,
          message: 'Employees can only update task status.'
        });
      }
    }

    // Prepare update data
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;
    if (due_date !== undefined) updateData.due_date = due_date;
    if (assigned_to !== undefined) {
      // Check if new assigned user exists
      const newAssignedUser = await User.findById(assigned_to);
      if (!newAssignedUser) {
        return res.status(404).json({
          success: false,
          message: 'Assigned user not found'
        });
      }
      updateData.assigned_to = assigned_to;
    }

    // Update task
    await Task.update(id, updateData);

    // Get updated task
    const updatedTask = await Task.findById(id);

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });
  } catch (error) {
    next(error);
  }
};

// Delete task (admin only)
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if task exists
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Delete task
    await Task.delete(id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get tasks for a specific user
const getUserTasks = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.query;

    // If user is employee, they can only view their own tasks
    if (req.user.role === 'employee' && parseInt(id) !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only view your own tasks.'
      });
    }

    // Check if user exists
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const filters = {};
    if (status) filters.status = status;

    const tasks = await Task.findByUserId(id, filters);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// Get task statistics
const getTaskStatistics = async (req, res, next) => {
  try {
    let userId = null;
    
    // If employee, get stats for their tasks only
    if (req.user.role === 'employee') {
      userId = req.user.id;
    }

    const stats = await Task.getStatistics(userId);

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getUserTasks,
  getTaskStatistics
};
