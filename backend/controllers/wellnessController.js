
const db = require('../database/db');

// Validate date format (YYYY-MM-DD)
const validateDate = (date) => {
    return typeof date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        !Number.isNaN(Date.parse(date)) &&
        new Date(date).toISOString().startsWith(date);
};

// Validate time format (HH:MM)
const validateTime = (time) => {
    return typeof time === 'string' &&
        /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
};

// Handle database errors
const handleError = (res, error, message) => {
    console.error(message, error.message);

    if (error.code === 'SQLITE_CONSTRAINT' ||
        error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
        return res.status(409).json({
            success: false,
            message: 'A record for this date already exists.'
        });
    }

    return res.status(500).json({
        success: false,
        message: 'Internal server error.'
    });
};

// ===============================
// SLEEP RECORDS
// ===============================

// Add sleep record
const addSleep = async (req, res) => {
    try {
        const { sleep_date, sleep_time, wake_time, hours_slept } = req.body;
        const user_id = req.user.user_id;

        if (!sleep_date || !sleep_time || !wake_time ||
            hours_slept === undefined || hours_slept === null) {
            return res.status(400).json({
                success: false,
                message: 'All sleep fields are required.'
            });
        }

        if (!validateDate(sleep_date) ||
            !validateTime(sleep_time) ||
            !validateTime(wake_time) ||
            !Number.isFinite(hours_slept) ||
            hours_slept <= 0 || hours_slept > 24) {
            return res.status(400).json({
                success: false,
                message: 'Invalid sleep record values.'
            });
        }

        const result = await db.run(
            `INSERT INTO Sleep_Records
            (user_id, sleep_date, sleep_time, wake_time, hours_slept)
            VALUES (?, ?, ?, ?, ?)`,
            [user_id, sleep_date, sleep_time, wake_time, hours_slept]
        );

        return res.status(201).json({
            success: true,
            message: 'Sleep record added successfully.',
            sleep_id: result.lastID
        });

    } catch (error) {
        return handleError(res, error, 'Add Sleep Error:');
    }
};

// Fetch sleep records
const getSleep = async (req, res) => {
    try {
        const records = await db.all(
            `SELECT * FROM Sleep_Records
             WHERE user_id = ?
             ORDER BY sleep_date DESC`,
            [req.user.user_id]
        );

        return res.status(200).json({ records });

    } catch (error) {
        return handleError(res, error, 'Get Sleep Error:');
    }
};

// ===============================
// WATER RECORDS
// ===============================

// Add water record
const addWater = async (req, res) => {
    try {
        const { record_date, amount_ml } = req.body;
        const user_id = req.user.user_id;

        if (!record_date || amount_ml === undefined ||
            amount_ml === null) {
            return res.status(400).json({
                success: false,
                message: 'Record date and water amount are required.'
            });
        }

        if (!validateDate(record_date) ||
            !Number.isInteger(amount_ml) ||
            amount_ml <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid water record values.'
            });
        }

        const result = await db.run(
            `INSERT INTO Water_Records
            (user_id, record_date, amount_ml)
            VALUES (?, ?, ?)`,
            [user_id, record_date, amount_ml]
        );

        return res.status(201).json({
            success: true,
            message: 'Water record added successfully.',
            water_id: result.lastID
        });

    } catch (error) {
        return handleError(res, error, 'Add Water Error:');
    }
};

// Fetch water records
const getWater = async (req, res) => {
    try {
        const records = await db.all(
            `SELECT * FROM Water_Records
             WHERE user_id = ?
             ORDER BY record_date DESC`,
            [req.user.user_id]
        );

        return res.status(200).json({ records });

    } catch (error) {
        return handleError(res, error, 'Get Water Error:');
    }
};

// ===============================
// ACTIVITY RECORDS
// ===============================

// Add activity record
const addActivity = async (req, res) => {
    try {
        const {
            activity_date,
            activity_type,
            steps,
            duration_minutes
        } = req.body;

        const user_id = req.user.user_id;

        if (!activity_date || !activity_type ||
            steps === undefined || steps === null ||
            duration_minutes === undefined || duration_minutes === null) {
            return res.status(400).json({
                success: false,
                message: 'All activity fields are required.'
            });
        }

        if (!validateDate(activity_date) ||
            typeof activity_type !== 'string' ||
            !activity_type.trim() ||
            !Number.isInteger(steps) || steps < 0 ||
            !Number.isInteger(duration_minutes) ||
            duration_minutes <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid activity record values.'
            });
        }

        const result = await db.run(
            `INSERT INTO Activity_Records
            (user_id, activity_date, activity_type, steps, duration_minutes)
            VALUES (?, ?, ?, ?, ?)`,
            [
                user_id,
                activity_date,
                activity_type.trim(),
                steps,
                duration_minutes
            ]
        );

        return res.status(201).json({
            success: true,
            message: 'Activity record added successfully.',
            activity_id: result.lastID
        });

    } catch (error) {
        return handleError(res, error, 'Add Activity Error:');
    }
};

// Fetch activity records
const getActivity = async (req, res) => {
    try {
        const records = await db.all(
            `SELECT * FROM Activity_Records
             WHERE user_id = ?
             ORDER BY activity_date DESC`,
            [req.user.user_id]
        );

        return res.status(200).json({ records });

    } catch (error) {
        return handleError(res, error, 'Get Activity Error:');
    }
};

// ===============================
// EXERCISE RECORDS
// ===============================

// Add exercise record
const addExercise = async (req, res) => {
    try {
        const {
            exercise_date,
            exercise_type,
            duration_minutes,
            calories_burned
        } = req.body;

        const user_id = req.user.user_id;

        if (!exercise_date || !exercise_type ||
            duration_minutes === undefined || duration_minutes === null ||
            calories_burned === undefined || calories_burned === null) {
            return res.status(400).json({
                success: false,
                message: 'All exercise fields are required.'
            });
        }

        if (!validateDate(exercise_date) ||
            typeof exercise_type !== 'string' ||
            !exercise_type.trim() ||
            !Number.isInteger(duration_minutes) ||
            duration_minutes <= 0 ||
            typeof calories_burned !== 'number' ||
            !Number.isFinite(calories_burned) ||
            calories_burned < 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid exercise record values.'
            });
        }

        const result = await db.run(
            `INSERT INTO Exercise_Records
            (user_id, exercise_date, exercise_type, duration_min, calories_burned)
            VALUES (?, ?, ?, ?, ?)`,
            [
                user_id,
                exercise_date,
                exercise_type.trim(),
                duration_minutes,
                calories_burned
            ]
        );

        return res.status(201).json({
            success: true,
            message: 'Exercise record added successfully.',
            exercise_id: result.lastID
        });

    } catch (error) {
        return handleError(res, error, 'Add Exercise Error:');
    }
};

// Fetch exercise records
const getExercise = async (req, res) => {
    try {
        const records = await db.all(
            `SELECT * FROM Exercise_Records
             WHERE user_id = ?
             ORDER BY exercise_date DESC`,
            [req.user.user_id]
        );

        return res.status(200).json({ records });

    } catch (error) {
        return handleError(res, error, 'Get Exercise Error:');
    }
};

// Export all controller functions
module.exports = {
    addSleep,
    getSleep,
    addWater,
    getWater,
    addActivity,
    getActivity,
    addExercise,
    getExercise
};
