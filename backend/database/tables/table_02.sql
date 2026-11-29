CREATE TABLE Sleep_Records (
    -- PRIMARY KEY: Uniquely identifies each sleep record.
    -- AUTOINCREMENT: Automatically generates a new sleep ID.
    sleep_id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- NOT NULL: Links the sleep record to a user.
    -- FOREIGN KEY: References the User table.
    -- ON DELETE CASCADE: Deletes sleep records when the user is deleted.
    user_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,

    -- NOT NULL: Sleep date is required.
    sleep_date DATE NOT NULL,

    -- NOT NULL: Stores the time the user went to sleep.
    sleep_time TEXT NOT NULL,

    -- NOT NULL: Stores the time the user woke up.
    wake_time TEXT NOT NULL,

    -- CHECK: Ensures hours slept is greater than 0 and at most 24.
    hours_slept REAL NOT NULL CHECK (hours_slept > 0 AND hours_slept <= 24),

    -- DEFAULT: Automatically records the creation date and time.
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- UNIQUE: Prevents duplicate sleep records for the same user on the same date.
    UNIQUE (user_id, sleep_date),

    -- CHECK: Validates time format (HH:MM).
    CHECK (sleep_time GLOB '[0-2][0-9]:[0-5][0-9]'),
    CHECK (wake_time GLOB '[0-2][0-9]:[0-5][0-9]')
);