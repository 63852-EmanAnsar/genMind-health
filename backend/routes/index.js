
const express = require('express');
const router = express.Router();

// Import routes
const authRoutes = require('./authRoutes');
const wellnessRoutes = require('./wellnessRoutes');
const goalsRoutes = require('./goalsRoutes');
const dashboardRoutes = require('./dashboardRoutes');
const aiRoutes = require('./aiRoutes');

// API welcome route
router.get('/', (req, res) => {
    res.status(200).json({
        message: 'GenMind API v1'
    });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/wellness', wellnessRoutes);
router.use('/goals', goalsRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/ai', aiRoutes);

// Export router
module.exports = router;
