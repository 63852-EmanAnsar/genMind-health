CREATE TABLE AI_Summaries (
    -- Unique summary ID
    summary_id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- Required user ID
    user_id INTEGER NOT NULL,

    -- Summary date and text
    summary_date DATE NOT NULL,
    summary_text TEXT NOT NULL,

    -- Automatic creation timestamp
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- One summary per user per date
    UNIQUE (user_id, summary_date),

    -- Foreign key with cascading delete
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);