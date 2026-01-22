const express = require('express');
const { body } = require('express-validator');
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getUserTasks,
  getTaskStatistics
} = require('../controllers/taskController');
const auth = require('../middleware/auth');
const { isAdmin } = require('../middleware/roleCheck');

const router = express.Router();

// Validation rules
const createTaskValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('assigned_to').isInt().withMessage('Assigned user ID must be a valid integer'),
  body('due_date').isDate().withMessage('Due date must be a valid date'),
  body('status')
    .optional()
    .isIn(['pending', 'in_progress', 'completed'])
    .withMessage('Status must be pending, in_progress, or completed')
];

const updateTaskValidation = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description').optional().trim().notEmpty().withMessage('Description cannot be empty'),
  body('assigned_to').optional().isInt().withMessage('Assigned user ID must be a valid integer'),
  body('due_date').optional().isDate().withMessage('Due date must be a valid date'),
  body('status')
    .optional()
    .isIn(['pending', 'in_progress', 'completed'])
    .withMessage('Status must be pending, in_progress, or completed')
];

// Routes
router.post('/', auth, isAdmin, createTaskValidation, createTask);
router.get('/', auth, getAllTasks);
router.get('/statistics', auth, getTaskStatistics);
router.get('/:id', auth, getTaskById);
router.put('/:id', auth, updateTaskValidation, updateTask);
router.delete('/:id', auth, isAdmin, deleteTask);

module.exports = router;
