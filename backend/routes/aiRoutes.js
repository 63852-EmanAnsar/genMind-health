
const express = require('express');
const router = express.Router();

const verifyToken = require('../middleware/authMiddleware');
const aiController = require('../controllers/aiController');

// Protect all AI routes
router.use(verifyToken);

// Generate and save daily health summary
router.post('/generate', aiController.generateSummary);

// Get summary for a selected date
router.get('/summary', aiController.getSummary);

// Get latest 30 summaries
router.get('/summaries', aiController.getAllSummaries);

module.exports = router;
