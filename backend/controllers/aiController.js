
const db = require('../database/db');

// Validate date format
const isValidDate = (date) => {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`);

    return !Number.isNaN(parsedDate.getTime()) &&
        parsedDate.toISOString().slice(0, 10) === date;
};

// 1. Generate and save daily health summary
const generateSummary = async (req, res) => {
    const userId = req.user.user_id;

    try {
        const summaryDate = req.query.date ||
            new Date().toISOString().slice(0, 10);

        if (!isValidDate(summaryDate)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid date in YYYY-MM-DD format.'
            });
        }

        // Get sleep hours
        const sleep = await db.get(
            `SELECT COALESCE(SUM(hours_slept), 0) AS total_sleep
             FROM Sleep_Records
             WHERE user_id = ? AND sleep_date = ?`,
            [userId, summaryDate]
        );

        // Get water intake
        const water = await db.get(
            `SELECT COALESCE(SUM(amount_ml), 0) AS total_water
             FROM Water_Records
             WHERE user_id = ? AND record_date = ?`,
            [userId, summaryDate]
        );

        // Get steps
        const activity = await db.get(
            `SELECT COALESCE(SUM(steps), 0) AS total_steps
             FROM Activity_Records
             WHERE user_id = ? AND activity_date = ?`,
            [userId, summaryDate]
        );

        // Get exercise minutes
        const exercise = await db.get(
            `SELECT COALESCE(SUM(duration_min), 0) AS total_exercise
             FROM Exercise_Records
             WHERE user_id = ? AND exercise_date = ?`,
            [userId, summaryDate]
        );

        const sleepHours = sleep.total_sleep;
        const waterMl = water.total_water;
        const steps = activity.total_steps;
        const exerciseMinutes = exercise.total_exercise;

        // Generate health summary
        const summaryText = [
            `On ${summaryDate}, you slept ${sleepHours} hours, drank ${waterMl} ml water, walked ${steps} steps, and exercised for ${exerciseMinutes} minutes.`,
            sleepHours < 7
                ? 'Your sleep was below the recommended 7-8 hours.'
                : 'Your sleep was within the healthy range.',
            waterMl < 2000
                ? 'You should drink more water (target: 2000 ml).'
                : 'Great hydration!',
            steps < 5000
                ? 'Try to walk more; aim for 5000+ steps.'
                : 'Good activity level.',
            exerciseMinutes < 30
                ? 'Consider 30 minutes of exercise daily.'
                : 'Great job staying active!'
        ].join(' ');

        // Check if summary already exists
        const existingSummary = await db.get(
            `SELECT summary_id FROM AI_Summaries
             WHERE user_id = ? AND summary_date = ?`,
            [userId, summaryDate]
        );

        let action;

        if (existingSummary) {
            await db.run(
                `UPDATE AI_Summaries
                 SET summary_text = ?
                 WHERE user_id = ? AND summary_date = ?`,
                [summaryText, userId, summaryDate]
            );

            action = 'updated';
        } else {
            await db.run(
                `INSERT INTO AI_Summaries
                 (user_id, summary_date, summary_text)
                 VALUES (?, ?, ?)`,
                [userId, summaryDate, summaryText]
            );

            action = 'created';
        }

        return res.status(200).json({
            date: summaryDate,
            summary_text: summaryText,
            action
        });

    } catch (error) {
        console.error('Generate summary error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

// 2. Get summary for a selected date
const getSummary = async (req, res) => {
    const userId = req.user.user_id;

    try {
        const summaryDate = req.query.date ||
            new Date().toISOString().slice(0, 10);

        if (!isValidDate(summaryDate)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid date in YYYY-MM-DD format.'
            });
        }

        const summary = await db.get(
            `SELECT * FROM AI_Summaries
             WHERE user_id = ? AND summary_date = ?`,
            [userId, summaryDate]
        );

        if (!summary) {
            return res.status(404).json({
                error: 'No summary for this date'
            });
        }

        return res.status(200).json({
            summary
        });

    } catch (error) {
        console.error('Get summary error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

// 3. Get latest 30 summaries
const getAllSummaries = async (req, res) => {
    const userId = req.user.user_id;

    try {
        const summaries = await db.all(
            `SELECT * FROM AI_Summaries
             WHERE user_id = ?
             ORDER BY summary_date DESC
             LIMIT 30`,
            [userId]
        );

        return res.status(200).json({
            summaries
        });

    } catch (error) {
        console.error('Get all summaries error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

module.exports = {
    generateSummary,
    getSummary,
    getAllSummaries
};
