CREATE TABLE Goals (
    -- Unique goal ID
    goal_id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- Required user ID
    user_id INTEGER NOT NULL,

    -- Allowed goal types
    goal_type TEXT NOT NULL
        CHECK (goal_type IN ('Sleep', 'Water', 'Activity', 'Exercise')),

    -- Target value must be positive
    target_value REAL NOT NULL CHECK (target_value > 0),

    -- Goal dates
    start_date DATE NOT NULL,
    end_date DATE NOT NULL CHECK (end_date >= start_date),

    -- Default status and validation
    status TEXT NOT NULL DEFAULT 'Active'
        CHECK (status IN ('Active', 'Completed', 'Cancelled')),

    -- Automatic creation timestamp
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Foreign key with cascading delete
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);