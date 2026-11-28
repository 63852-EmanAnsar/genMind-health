CREATE TABLE Exercise_Records (
    -- Unique exercise ID
    exercise_id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- Required user ID
    user_id INTEGER NOT NULL,

    -- Required exercise details
    exercise_date DATE NOT NULL,
    exercise_type TEXT NOT NULL,

    -- Duration must be greater than 0
    duration_min INTEGER NOT NULL CHECK (duration_min > 0),

    -- Calories cannot be negative
    calories_burned REAL CHECK (calories_burned >= 0),

    -- Automatic creation timestamp
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    -- Foreign key with cascading delete
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);