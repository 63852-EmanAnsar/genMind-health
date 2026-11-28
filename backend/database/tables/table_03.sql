CREATE TABLE Water_Records (
    -- PRIMARY KEY: Uniquely identifies each water record.
    -- AUTOINCREMENT: Automatically generates a new water ID.
    water_id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- NOT NULL: User ID is required.
    -- FOREIGN KEY: References the User table.
    -- ON DELETE CASCADE: Deletes water records when the associated user is deleted.
    user_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES User(user_id) ON DELETE CASCADE,

    -- NOT NULL: Record date is required.
    record_date DATE NOT NULL,

    -- NOT NULL: Water amount is required.
    -- CHECK: Ensures water amount is greater than 0.
    water_amount_ml INTEGER NOT NULL CHECK (water_amount_ml > 0),

    -- DEFAULT: Automatically stores the record creation timestamp.
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- UNIQUE: Prevents duplicate water records for the same user on the same date.
    UNIQUE (user_id, record_date)
);