
const db = require('../database/db');

// Allowed goal types and statuses
const allowedGoalTypes = ['Sleep', 'Water', 'Activity', 'Exercise'];
const allowedStatuses = ['Active', 'Completed', 'Cancelled'];

// Check date format and validity
const isValidDate = (date) => {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`);

    return !Number.isNaN(parsedDate.getTime()) &&
        parsedDate.toISOString().slice(0, 10) === date;
};

// 1. Create a new goal
const createGoal = async (req, res) => {
    const userId = req.user.user_id;

    try {
        const { goal_type, target_value, start_date, end_date } = req.body;

        if (!goal_type || !allowedGoalTypes.includes(goal_type)) {
            return res.status(400).json({
                success: false,
                message: 'Goal type must be Sleep, Water, Activity, or Exercise.'
            });
        }

        if (
            target_value === undefined ||
            target_value === null ||
            !Number.isFinite(Number(target_value)) ||
            Number(target_value) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Target value must be greater than zero.'
            });
        }

        if (!isValidDate(start_date) || !isValidDate(end_date)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid start and end dates in YYYY-MM-DD format.'
            });
        }

        if (end_date < start_date) {
            return res.status(400).json({
                success: false,
                message: 'End date cannot be before start date.'
            });
        }

        const result = await db.run(
            `INSERT INTO Goals
             (user_id, goal_type, target_value, start_date, end_date)
             VALUES (?, ?, ?, ?, ?)`,
            [userId, goal_type, Number(target_value), start_date, end_date]
        );

        return res.status(201).json({
            success: true,
            message: 'Goal created successfully.',
            goal_id: result.lastID
        });

    } catch (error) {
        console.error('Create goal error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

// 2. Get all goals for the logged-in user
const getGoals = async (req, res) => {
    const userId = req.user.user_id;

    try {
        const goals = await db.all(
            `SELECT * FROM Goals
             WHERE user_id = ?
             ORDER BY created_at DESC, goal_id DESC`,
            [userId]
        );

        return res.status(200).json({
            success: true,
            goals
        });

    } catch (error) {
        console.error('Get goals error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

// 3. Update the status of a goal
const updateGoalStatus = async (req, res) => {
    const userId = req.user.user_id;

    try {
        const goal_id = req.params.id;
        const { status } = req.body;

        if (!goal_id || !Number.isInteger(Number(goal_id)) || Number(goal_id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'A valid goal ID is required.'
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Status must be Active, Completed, or Cancelled.'
            });
        }

        const goal = await db.get(
            'SELECT goal_id FROM Goals WHERE goal_id = ? AND user_id = ?',
            [Number(goal_id), userId]
        );

        if (!goal) {
            return res.status(404).json({
                success: false,
                message: 'Goal not found.'
            });
        }

        await db.run(
            'UPDATE Goals SET status = ? WHERE goal_id = ? AND user_id = ?',
            [status, Number(goal_id), userId]
        );

        return res.status(200).json({
            success: true,
            message: 'Goal status updated successfully.'
        });

    } catch (error) {
        console.error('Update goal status error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

// 4. Delete a goal belonging to the logged-in user
const deleteGoal = async (req, res) => {
    const userId = req.user.user_id;

    try {
       const goal_id = req.params.id;

        if (!goal_id || !Number.isInteger(Number(goal_id)) || Number(goal_id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'A valid goal ID is required.'
            });
        }

        const result = await db.run(
            'DELETE FROM Goals WHERE goal_id = ? AND user_id = ?',
            [Number(goal_id), userId]
        );

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                message: 'Goal not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Goal deleted successfully.'
        });

    } catch (error) {
        console.error('Delete goal error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

module.exports = {
    createGoal,
    getGoals,
    updateGoalStatus,
    deleteGoal
};
