
const express = require('express');
const router = express.Router();

// Import authentication middleware
const verifyToken = require('../middleware/authMiddleware');

// Import wellness controller
const wellnessController = require('../controllers/wellnessController');

// Apply authentication middleware to all wellness routes
router.use(verifyToken);

// ===============================
// SLEEP ROUTES
// ===============================
router.post('/sleep', wellnessController.addSleep);
router.get('/sleep', wellnessController.getSleep);

// ===============================
// WATER ROUTES
// ===============================
router.post('/water', wellnessController.addWater);
router.get('/water', wellnessController.getWater);

// ===============================
// ACTIVITY ROUTES
// ===============================
router.post('/activity', wellnessController.addActivity);
router.get('/activity', wellnessController.getActivity);

// ===============================
// EXERCISE ROUTES
// ===============================
router.post('/exercise', wellnessController.addExercise);
router.get('/exercise', wellnessController.getExercise);

// Export router
module.exports = router;
