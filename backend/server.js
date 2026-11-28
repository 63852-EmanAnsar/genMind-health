
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

// Middleware
app.use(cors());
app.use(express.json());

// Check JWT configuration
if (!JWT_SECRET) {
    console.warn('Warning: JWT_SECRET is missing from .env file.');
}

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'GenMind API running'
    });
});

// API routes
app.use('/api', apiRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found.'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err.message);

    res.status(err.status || 500).json({
        success: false,
        message: 'Internal server error.'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`GenMind server running on http://localhost:${PORT}`);
});
