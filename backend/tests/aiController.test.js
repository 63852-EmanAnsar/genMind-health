const test = require('node:test');
const assert = require('node:assert/strict');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Module = require('module');

// Mock database
const dbPath = require.resolve('../database/db');

const mockDb = {
    get: async () => undefined,
    all: async () => [],
    run: async () => ({ lastID: 1, changes: 1 }),
    close: async () => {}
};

const dbModule = new Module(dbPath);
dbModule.filename = dbPath;
dbModule.loaded = true;
dbModule.exports = mockDb;
require.cache[dbPath] = dbModule;

// Import controllers
const authController = require('../controllers/authController');
const aiController = require('../controllers/aiController');
const dashboardController = require('../controllers/dashboardController');
const goalsController = require('../controllers/goalsController');
const wellnessController = require('../controllers/wellnessController');
const authMiddleware = require('../middleware/authMiddleware');

process.env.JWT_SECRET = 'genmind-test-secret';

// Mock response
function makeResponse() {
    return {
        statusCode: 200,
        body: undefined,

        status(code) {
            this.statusCode = code;
            return this;
        },

        json(payload) {
            this.body = payload;
            return this;
        }
    };
}

// Mock request
function makeRequest(overrides = {}) {
    return {
        user: {
            user_id: 7,
            email: 'test@example.com'
        },
        body: {},
        query: {},
        params: {},
        headers: {},
        ...overrides
    };
}

// Reset database mock
function resetDb() {
    mockDb.get = async () => undefined;
    mockDb.all = async () => [];
    mockDb.run = async () => ({
        lastID: 1,
        changes: 1
    });
}

test.beforeEach(() => {
    resetDb();
});

// =====================================================
// AUTHENTICATION TESTS
// =====================================================

test('AUTH-01: Registration rejects missing required fields', async () => {
    const req = makeRequest({
        body: { name: 'Test' }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /required/i);
});

test('AUTH-02: Registration rejects whitespace-only name', async () => {
    const req = makeRequest({
        body: {
            name: '   ',
            email: 'test@example.com',
            password: 'secret123',
            age: 22,
            gender: 'Other'
        }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /name/i);
});

test('AUTH-03: Registration rejects invalid email', async () => {
    const req = makeRequest({
        body: {
            name: 'Test User',
            email: 'invalid-email',
            password: 'secret123',
            age: 22,
            gender: 'Other'
        }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /email/i);
});

test('AUTH-04: Registration rejects short password', async () => {
    const req = makeRequest({
        body: {
            name: 'Test User',
            email: 'test@example.com',
            password: '123',
            age: 22,
            gender: 'Other'
        }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /password/i);
});

test('AUTH-05: Registration rejects invalid age', async () => {
    const req = makeRequest({
        body: {
            name: 'Test User',
            email: 'test@example.com',
            password: 'secret123',
            age: 0,
            gender: 'Other'
        }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /age/i);
});

test('AUTH-06: Registration rejects unsupported gender', async () => {
    const req = makeRequest({
        body: {
            name: 'Test User',
            email: 'test@example.com',
            password: 'secret123',
            age: 22,
            gender: 'Unknown'
        }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /gender/i);
});

test('AUTH-07: Registration rejects existing email', async () => {
    mockDb.get = async () => ({
        user_id: 3
    });

    const req = makeRequest({
        body: {
            name: 'Test User',
            email: 'TEST@example.com',
            password: 'secret123',
            age: 22,
            gender: 'Other'
        }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 409);
    assert.match(res.body.error, /already registered/i);
});

test('AUTH-08: Registration stores normalized email and hashed password', async () => {
    let insertParams;

    mockDb.get = async () => undefined;

    mockDb.run = async (_sql, params) => {
        insertParams = params;

        return {
            lastID: 12,
            changes: 1
        };
    };

    const req = makeRequest({
        body: {
            name: ' Test User ',
            email: ' TEST@Example.COM ',
            password: 'secret123',
            age: '22',
            gender: 'Other'
        }
    });

    const res = makeResponse();

    await authController.registerUser(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.user_id, 12);
    assert.equal(insertParams[0], 'Test User');
    assert.equal(insertParams[1], 'test@example.com');
    assert.notEqual(insertParams[2], 'secret123');

    assert.equal(
        await bcrypt.compare('secret123', insertParams[2]),
        true
    );
});

test('AUTH-09: Login rejects missing credentials', async () => {
    const req = makeRequest({
        body: {
            email: 'test@example.com'
        }
    });

    const res = makeResponse();

    await authController.loginUser(req, res);

    assert.equal(res.statusCode, 400);
});

test('AUTH-10: Login rejects whitespace-only password', async () => {
    const req = makeRequest({
        body: {
            email: 'test@example.com',
            password: '   '
        }
    });

    const res = makeResponse();

    await authController.loginUser(req, res);

    assert.equal(res.statusCode, 400);
});

test('AUTH-11: Login rejects unknown email', async () => {
    mockDb.get = async () => undefined;

    const req = makeRequest({
        body: {
            email: 'missing@example.com',
            password: 'secret123'
        }
    });

    const res = makeResponse();

    await authController.loginUser(req, res);

    assert.equal(res.statusCode, 401);
});

test('AUTH-12: Login rejects incorrect password', async () => {
    const passwordHash = await bcrypt.hash(
        'correct-password',
        4
    );

    mockDb.get = async () => ({
        user_id: 7,
        name: 'Test User',
        email: 'test@example.com',
        password_hash: passwordHash
    });

    const req = makeRequest({
        body: {
            email: 'test@example.com',
            password: 'wrong-password'
        }
    });

    const res = makeResponse();

    await authController.loginUser(req, res);

    assert.equal(res.statusCode, 401);
});

test('AUTH-13: Login returns valid JWT and user details', async () => {
    const passwordHash = await bcrypt.hash(
        'secret123',
        4
    );

    mockDb.get = async () => ({
        user_id: 7,
        name: 'Test User',
        email: 'test@example.com',
        password_hash: passwordHash
    });

    const req = makeRequest({
        body: {
            email: ' TEST@Example.com ',
            password: 'secret123'
        }
    });

    const res = makeResponse();

    await authController.loginUser(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.user.email, 'test@example.com');

    const decoded = jwt.verify(
        res.body.token,
        process.env.JWT_SECRET
    );

    assert.equal(decoded.user_id, 7);
});

// =====================================================
// AUTHENTICATION MIDDLEWARE TESTS
// =====================================================

test('MIDDLEWARE-01: Rejects request without Bearer token', () => {
    const req = makeRequest({
        headers: {}
    });

    const res = makeResponse();

    let nextCalled = false;

    authMiddleware(req, res, () => {
        nextCalled = true;
    });

    assert.equal(res.statusCode, 401);
    assert.equal(res.body.error, 'No token provided');
    assert.equal(nextCalled, false);
});

test('MIDDLEWARE-02: Rejects invalid token', () => {
    const req = makeRequest({
        headers: {
            authorization: 'Bearer invalid-token'
        }
    });

    const res = makeResponse();

    authMiddleware(req, res, () => {
        assert.fail('next should not be called');
    });

    assert.equal(res.statusCode, 401);
    assert.equal(
        res.body.error,
        'Invalid or expired token'
    );
});

test('MIDDLEWARE-03: Accepts valid token', () => {
    const token = jwt.sign(
        {
            user_id: 7,
            email: 'test@example.com'
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1h'
        }
    );

    const req = makeRequest({
        headers: {
            authorization: `Bearer ${token}`
        }
    });

    const res = makeResponse();

    let nextCalled = false;

    authMiddleware(req, res, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, true);
    assert.equal(req.user.user_id, 7);
});

// =====================================================
// WELLNESS TESTS
// =====================================================

test('WELLNESS-01: Sleep creation rejects missing fields', async () => {
    const res = makeResponse();

    await wellnessController.addSleep(
        makeRequest(),
        res
    );

    assert.equal(res.statusCode, 400);
});

test('WELLNESS-02: Sleep creation rejects invalid hours', async () => {
    const req = makeRequest({
        body: {
            sleep_date: '2026-12-01',
            sleep_time: '22:00',
            wake_time: '06:00',
            hours_slept: 0
        }
    });

    const res = makeResponse();

    await wellnessController.addSleep(req, res);

    assert.equal(res.statusCode, 400);
});

test('WELLNESS-03: Sleep creation accepts valid data', async () => {
    mockDb.run = async () => ({
        lastID: 21,
        changes: 1
    });

    const req = makeRequest({
        body: {
            sleep_date: '2026-12-01',
            sleep_time: '22:00',
            wake_time: '06:00',
            hours_slept: 8
        }
    });

    const res = makeResponse();

    await wellnessController.addSleep(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.sleep_id, 21);
});

test('WELLNESS-04: Water creation rejects non-positive amount', async () => {
    const req = makeRequest({
        body: {
            record_date: '2026-12-01',
            amount_ml: 0
        }
    });

    const res = makeResponse();

    await wellnessController.addWater(req, res);

    assert.equal(res.statusCode, 400);
});

test('WELLNESS-05: Water creation accepts valid input', async () => {
    mockDb.run = async () => ({
        lastID: 22,
        changes: 1
    });

    const req = makeRequest({
        body: {
            record_date: '2026-12-01',
            amount_ml: 500
        }
    });

    const res = makeResponse();

    await wellnessController.addWater(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.water_id, 22);
});

test('WELLNESS-06: Activity rejects blank activity type', async () => {
    const req = makeRequest({
        body: {
            activity_date: '2026-12-01',
            activity_type: '   ',
            steps: 1000,
            duration_minutes: 20
        }
    });

    const res = makeResponse();

    await wellnessController.addActivity(req, res);

    assert.equal(res.statusCode, 400);
});

test('WELLNESS-07: Activity creation accepts valid data', async () => {
    mockDb.run = async () => ({
        lastID: 23,
        changes: 1
    });

    const req = makeRequest({
        body: {
            activity_date: '2026-12-01',
            activity_type: 'Walking',
            steps: 1000,
            duration_minutes: 20
        }
    });

    const res = makeResponse();

    await wellnessController.addActivity(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.activity_id, 23);
});

test('WELLNESS-08: Exercise rejects negative calories', async () => {
    const req = makeRequest({
        body: {
            exercise_date: '2026-12-01',
            exercise_type: 'Cycling',
            duration_minutes: 30,
            calories_burned: -5
        }
    });

    const res = makeResponse();

    await wellnessController.addExercise(req, res);

    assert.equal(res.statusCode, 400);
});

test('WELLNESS-09: Exercise creation accepts valid data', async () => {
    mockDb.run = async () => ({
        lastID: 24,
        changes: 1
    });

    const req = makeRequest({
        body: {
            exercise_date: '2026-12-01',
            exercise_type: 'Cycling',
            duration_minutes: 30,
            calories_burned: 150
        }
    });

    const res = makeResponse();

    await wellnessController.addExercise(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.exercise_id, 24);
});

test('WELLNESS-10: Sleep endpoint returns records', async () => {
    mockDb.all = async () => [
        {
            sleep_id: 1,
            hours_slept: 8
        }
    ];

    const res = makeResponse();

    await wellnessController.getSleep(
        makeRequest(),
        res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.records.length, 1);
});

// =====================================================
// GOALS TESTS
// =====================================================

test('GOALS-01: Goal creation rejects unsupported goal type', async () => {
    const req = makeRequest({
        body: {
            goal_type: 'Reading',
            target_value: 5,
            start_date: '2026-12-01',
            end_date: '2026-12-10'
        }
    });

    const res = makeResponse();

    await goalsController.createGoal(req, res);

    assert.equal(res.statusCode, 400);
});

test('GOALS-02: Goal creation rejects non-positive target', async () => {
    const req = makeRequest({
        body: {
            goal_type: 'Water',
            target_value: 0,
            start_date: '2026-12-01',
            end_date: '2026-12-10'
        }
    });

    const res = makeResponse();

    await goalsController.createGoal(req, res);

    assert.equal(res.statusCode, 400);
});

test('GOALS-03: Goal creation rejects invalid date range', async () => {
    const req = makeRequest({
        body: {
            goal_type: 'Water',
            target_value: 2000,
            start_date: '2026-12-10',
            end_date: '2026-12-01'
        }
    });

    const res = makeResponse();

    await goalsController.createGoal(req, res);

    assert.equal(res.statusCode, 400);
});

test('GOALS-04: Goal creation accepts valid data', async () => {
    mockDb.run = async () => ({
        lastID: 31,
        changes: 1
    });

    const req = makeRequest({
        body: {
            goal_type: 'Water',
            target_value: 2000,
            start_date: '2026-12-01',
            end_date: '2026-12-10'
        }
    });

    const res = makeResponse();

    await goalsController.createGoal(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.goal_id, 31);
});

test('GOALS-05: Get goals returns user goals', async () => {
    mockDb.all = async () => [
        {
            goal_id: 31,
            goal_type: 'Water'
        }
    ];

    const res = makeResponse();

    await goalsController.getGoals(
        makeRequest(),
        res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.goals.length, 1);
});

test('GOALS-06: Goal status update rejects invalid status', async () => {
    const req = makeRequest({
        params: {
            id: '31'
        },
        body: {
            status: 'Paused'
        }
    });

    const res = makeResponse();

    await goalsController.updateGoalStatus(req, res);

    assert.equal(res.statusCode, 400);
});

test('GOALS-07: Goal status update returns 404 when goal is missing', async () => {
    mockDb.get = async () => undefined;

    const req = makeRequest({
        params: {
            id: '31'
        },
        body: {
            status: 'Completed'
        }
    });

    const res = makeResponse();

    await goalsController.updateGoalStatus(req, res);

    assert.equal(res.statusCode, 404);
});

test('GOALS-08: Goal status update succeeds', async () => {
    mockDb.get = async () => ({
        goal_id: 31
    });

    const req = makeRequest({
        params: {
            id: '31'
        },
        body: {
            status: 'Completed'
        }
    });

    const res = makeResponse();

    await goalsController.updateGoalStatus(req, res);

    assert.equal(res.statusCode, 200);
});

test('GOALS-09: Goal deletion returns 404 when no row is deleted', async () => {
    mockDb.run = async () => ({
        lastID: 0,
        changes: 0
    });

    const req = makeRequest({
        params: {
            id: '31'
        }
    });

    const res = makeResponse();

    await goalsController.deleteGoal(req, res);

    assert.equal(res.statusCode, 404);
});

test('GOALS-10: Goal deletion succeeds', async () => {
    mockDb.run = async () => ({
        lastID: 31,
        changes: 1
    });

    const req = makeRequest({
        params: {
            id: '31'
        }
    });

    const res = makeResponse();

    await goalsController.deleteGoal(req, res);

    assert.equal(res.statusCode, 200);
});

// =====================================================
// DASHBOARD TESTS
// =====================================================

test('DASHBOARD-01: Dashboard rejects invalid date', async () => {
    const req = makeRequest({
        query: {
            date: '2026-02-30'
        }
    });

    const res = makeResponse();

    await dashboardController.getDashboard(req, res);

    assert.equal(res.statusCode, 400);
});

test('DASHBOARD-02: Dashboard returns aggregated wellness values', async () => {
    let call = 0;

    const rows = [
        { total_sleep_hours: 8 },
        { total_water_ml: 1800 },
        { total_steps: 6000 },
        {
            total_exercise_min: 35,
            total_calories: 200
        }
    ];

    mockDb.get = async () => rows[call++];

    const req = makeRequest({
        query: {
            date: '2026-12-01'
        }
    });

    const res = makeResponse();

    await dashboardController.getDashboard(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.summary.total_sleep_hours, 8);
    assert.equal(res.body.summary.total_water_ml, 1800);
    assert.equal(res.body.summary.total_steps, 6000);
    assert.equal(res.body.summary.total_exercise_min, 35);
});

// =====================================================
// AI SUMMARY TESTS
// =====================================================

test('AI-01: Generate summary rejects invalid date', async () => {
    const req = makeRequest({
        query: {
            date: 'not-a-date'
        }
    });

    const res = makeResponse();

    await aiController.generateSummary(req, res);

    assert.equal(res.statusCode, 400);
});

test('AI-02: Generate summary creates a new summary', async () => {
    let getCall = 0;

    const aggregateRows = [
        { total_sleep: 8 },
        { total_water: 2000 },
        { total_steps: 6000 },
        { total_exercise: 30 }
    ];

    let inserted = false;

    mockDb.get = async () => {
        if (getCall < 4) {
            return aggregateRows[getCall++];
        }

        return undefined;
    };

    mockDb.run = async () => {
        inserted = true;

        return {
            lastID: 41,
            changes: 1
        };
    };

    const req = makeRequest({
        query: {
            date: '2026-12-01'
        }
    });

    const res = makeResponse();

    await aiController.generateSummary(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.action, 'created');
    assert.match(res.body.summary_text, /slept 8 hours/i);
    assert.equal(inserted, true);
});

test('AI-03: Generate summary updates an existing summary', async () => {
    let getCall = 0;

    const aggregateRows = [
        { total_sleep: 7 },
        { total_water: 1500 },
        { total_steps: 4000 },
        { total_exercise: 10 }
    ];

    mockDb.get = async () => {
        if (getCall < 4) {
            return aggregateRows[getCall++];
        }

        return {
            summary_id: 41
        };
    };

    let updateCalled = false;

    mockDb.run = async (sql) => {
        if (sql.includes('UPDATE AI_Summaries')) {
            updateCalled = true;
        }

        return {
            lastID: 41,
            changes: 1
        };
    };

    const req = makeRequest({
        query: {
            date: '2026-12-01'
        }
    });

    const res = makeResponse();

    await aiController.generateSummary(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.action, 'updated');
    assert.equal(updateCalled, true);
});

test('AI-04: Get summary returns 404 when no summary exists', async () => {
    mockDb.get = async () => undefined;

    const req = makeRequest({
        query: {
            date: '2026-12-01'
        }
    });

    const res = makeResponse();

    await aiController.getSummary(req, res);

    assert.equal(res.statusCode, 404);
});

test('AI-05: Get summary returns saved summary', async () => {
    mockDb.get = async () => ({
        summary_id: 41,
        summary_date: '2026-12-01',
        summary_text: 'Daily summary'
    });

    const req = makeRequest({
        query: {
            date: '2026-12-01'
        }
    });

    const res = makeResponse();

    await aiController.getSummary(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.summary.summary_id, 41);
});

test('AI-06: Get all summaries returns user summaries', async () => {
    mockDb.all = async () => [
        {
            summary_id: 41,
            summary_date: '2026-12-01'
        },
        {
            summary_id: 40,
            summary_date: '2026-11-30'
        }
    ];

    const res = makeResponse();

    await aiController.getAllSummaries(
        makeRequest(),
        res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.summaries.length, 2);
});