const express = require('express');
const { getAllUsers, getAllEmployees, getUserById } = require('../controllers/userController');
const auth = require('../middleware/auth');
const { isAdmin } = require('../middleware/roleCheck');

const router = express.Router();

// All routes require authentication and admin role
router.use(auth);
router.use(isAdmin);

// Routes
router.get('/', getAllUsers);
router.get('/employees', getAllEmployees);
router.get('/:id', getUserById);

module.exports = router;
