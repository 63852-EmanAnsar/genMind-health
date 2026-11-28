
const express = require('express');
const router = express.Router();

const verifyToken = require('../middleware/authMiddleware');
const dashboardController = require('../controllers/dashboardController');

// Protect dashboard route
router.use(verifyToken);

router.get('/', dashboardController.getDashboard);

module.exports = router;
