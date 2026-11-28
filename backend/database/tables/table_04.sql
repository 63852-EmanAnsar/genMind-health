CREATE TABLE Activity_Records (
    -- Unique activity ID
    activity_id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- Required user ID
    user_id INTEGER NOT NULL,

    -- Required activity details
    activity_date DATE NOT NULL,
    activity_type TEXT NOT NULL,

    -- Steps validation
    steps INTEGER NOT NULL CHECK (steps >= 0),

    -- Duration validation
    duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),

    -- Automatic timestamp
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Foreign key with cascading delete
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);