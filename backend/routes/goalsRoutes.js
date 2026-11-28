
const express = require('express');
const router = express.Router();

const verifyToken = require('../middleware/authMiddleware');
const goalsController = require('../controllers/goalsController');

// Protect all goal routes
router.use(verifyToken);

router.post('/', goalsController.createGoal);
router.get('/', goalsController.getGoals);
router.put('/:id/status', goalsController.updateGoalStatus);
router.delete('/:id', goalsController.deleteGoal);

module.exports = router;
