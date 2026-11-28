
const jwt = require('jsonwebtoken');

// Middleware to verify JWT authentication token
const authMiddleware = (req, res, next) => {
    // Read Authorization header
    const authHeader = req.headers.authorization;

    // Check if token is provided
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'No token provided'
        });
    }

    // Extract token from Bearer header
    const token = authHeader.split(' ')[1];

    // Verify JWT token
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach decoded user information to request
        req.user = decoded;

        // Continue to the next middleware or route
        next();

    } catch (error) {
        return res.status(401).json({
            error: 'Invalid or expired token'
        });
    }
};

// Export middleware using CommonJS
module.exports = authMiddleware;
