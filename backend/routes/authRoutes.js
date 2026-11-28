
const express = require('express');
const router = express.Router();

// Import authentication controller
const authController = require('../controllers/authController');

// User registration route
router.post('/register', authController.registerUser);

// User login route
router.post('/login', authController.loginUser);

// Export router
module.exports = router;
