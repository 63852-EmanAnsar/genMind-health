CREATE TABLE Water_Records (
    water_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    record_date DATE NOT NULL,
    amount_ml INTEGER NOT NULL CHECK (amount_ml > 0),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, record_date),
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);
