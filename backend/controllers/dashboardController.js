
const db = require('../database/db');

// Get dashboard summary for the selected date
const getDashboard = async (req, res) => {
    const userId = req.user.user_id;

    try {
        // Use provided date or today's date
        const selectedDate = req.query.date ||
            new Date().toISOString().slice(0, 10);

        // Validate date format
        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate) ||
            Number.isNaN(Date.parse(`${selectedDate}T00:00:00Z`)) ||
            new Date(`${selectedDate}T00:00:00Z`).toISOString().slice(0, 10) !== selectedDate
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid date in YYYY-MM-DD format.'
            });
        }

        // Get total sleep hours
        const sleep = await db.get(
            `SELECT COALESCE(SUM(hours_slept), 0) AS total_sleep_hours
             FROM Sleep_Records
             WHERE user_id = ? AND sleep_date = ?`,
            [userId, selectedDate]
        );

        // Get total water intake
        const water = await db.get(
            `SELECT COALESCE(SUM(amount_ml), 0) AS total_water_ml
             FROM Water_Records
             WHERE user_id = ? AND record_date = ?`,
            [userId, selectedDate]
        );

        // Get total steps
        const activity = await db.get(
            `SELECT COALESCE(SUM(steps), 0) AS total_steps
             FROM Activity_Records
             WHERE user_id = ? AND activity_date = ?`,
            [userId, selectedDate]
        );

        // Get exercise minutes and calories burned
        const exercise = await db.get(
            `SELECT
                COALESCE(SUM(duration_min), 0) AS total_exercise_min,
                COALESCE(SUM(calories_burned), 0) AS total_calories
             FROM Exercise_Records
             WHERE user_id = ? AND exercise_date = ?`,
            [userId, selectedDate]
        );

        return res.status(200).json({
            success: true,
            date: selectedDate,
            summary: {
                total_sleep_hours: sleep.total_sleep_hours,
                total_water_ml: water.total_water_ml,
                total_steps: activity.total_steps,
                total_exercise_min: exercise.total_exercise_min,
                total_calories: exercise.total_calories
            }
        });

    } catch (error) {
        console.error('Get dashboard error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

module.exports = {
    getDashboard
};
