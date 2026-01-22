const express = require('express');
const { getUserTasks } = require('../controllers/taskController');
const auth = require('../middleware/auth');

const router = express.Router();

// Get tasks for a specific user
router.get('/:id/tasks', auth, getUserTasks);

module.exports = router;
