
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database/db');

// Validate email format
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Register a new user
const registerUser = async (req, res) => {
    try {
        const { name, email, password, age, gender } = req.body;

        if (!name || !email || !password || age === undefined || !gender) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({ error: 'Please enter a valid name.' });
        }

        if (typeof email !== 'string' || !validateEmail(email.trim())) {
            return res.status(400).json({ error: 'Please enter a valid email address.' });
        }

        if (typeof password !== 'string' || password.length < 6 || !password.trim()) {
            return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
        }

        const userAge = Number(age);

        if (!Number.isInteger(userAge) || userAge < 1 || userAge > 120) {
            return res.status(400).json({ error: 'Age must be between 1 and 120.' });
        }

        if (!['Male', 'Female', 'Other'].includes(gender)) {
            return res.status(400).json({ error: 'Gender must be Male, Female, or Other.' });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await db.get(
            'SELECT user_id FROM Users WHERE email = ?',
            [normalizedEmail]
        );

        if (existingUser) {
            return res.status(409).json({ error: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await db.run(
            `INSERT INTO Users (name, email, password_hash, age, gender)
             VALUES (?, ?, ?, ?, ?)`,
            [name.trim(), normalizedEmail, hashedPassword, userAge, gender]
        );

        return res.status(201).json({
            message: 'User registered successfully',
            user_id: result.lastID
        });

    } catch (error) {
        console.error('Registration Error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

// Login existing user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password || (typeof password === 'string' && !password.trim())) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        if (typeof email !== 'string' || !validateEmail(email.trim())) {
            return res.status(400).json({ error: 'Please enter a valid email address' });
        }

        if (typeof password !== 'string') {
            return res.status(400).json({ error: 'Invalid password' });
        }

        const user = await db.get(
            `SELECT user_id, name, email, password_hash
             FROM Users WHERE email = ?`,
            [email.trim().toLowerCase()]
        );

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not configured');
        }

        const token = jwt.sign(
            {
                user_id: user.user_id,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                user_id: user.user_id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Login Error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

// Export all controller functions
module.exports = {
    registerUser,
    loginUser,
    validateEmail
};
