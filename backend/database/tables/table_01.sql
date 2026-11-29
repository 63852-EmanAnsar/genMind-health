CREATE TABLE Users (
    -- PRIMARY KEY: Uniquely identifies each user.
    -- AUTOINCREMENT: Automatically generates a new user ID.
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,

    -- NOT NULL: Name is required.
    name TEXT NOT NULL,

    -- NOT NULL and UNIQUE: Email is required and must be unique.
    email TEXT NOT NULL UNIQUE,

    -- NOT NULL: Stores the hashed password, not the plain password.
    password_hash TEXT NOT NULL,

    -- CHECK: Ensures age is between 1 and 120.
    age INTEGER NOT NULL CHECK (age BETWEEN 1 AND 120),

    -- CHECK: Restricts gender to the specified values.
    gender TEXT NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),

    -- DEFAULT: Automatically stores the account creation date and time.
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);