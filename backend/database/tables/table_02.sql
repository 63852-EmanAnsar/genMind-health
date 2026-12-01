CREATE TABLE Sleep_Records (
    sleep_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    sleep_date DATE NOT NULL,
    sleep_time TEXT NOT NULL,
    wake_time TEXT NOT NULL,
    hours_slept REAL NOT NULL CHECK (hours_slept > 0 AND hours_slept <= 24),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, sleep_date),
    CHECK (sleep_time GLOB '[0-2][0-9]:[0-5][0-9]'),
    CHECK (wake_time GLOB '[0-2][0-9]:[0-5][0-9]'),
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);
