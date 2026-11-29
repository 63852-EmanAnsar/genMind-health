// Import sqlite3 package
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database file path (Fixed)
// db.js khud database folder ke andar hai, isliye seedha file ka naam likhna hai
const dbPath = path.join(__dirname, 'genmind.db');

// Create SQLite database connection
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to GenMind SQLite Database.');

        // Enable foreign key constraints
        db.run('PRAGMA foreign_keys = ON;', (err) => {
            if (err) {
                console.error('Failed to enable foreign keys:', err.message);
            } else {
                console.log('Foreign keys enabled.');
            }
        });
    }
});

// Promise-based database query methods
const database = {
    // Execute INSERT, UPDATE, and DELETE queries
    run(sql, params = []) {
        return new Promise((resolve, reject) => {
            db.run(sql, params, function (err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({
                        lastID: this.lastID,
                        changes: this.changes
                    });
                }
            });
        });
    },

    // Retrieve a single record
    get(sql, params = []) {
        return new Promise((resolve, reject) => {
            db.get(sql, params, (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    },

    // Retrieve multiple records
    all(sql, params = []) {
        return new Promise((resolve, reject) => {
            db.all(sql, params, (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    },

    // Close database connection
    close() {
        return new Promise((resolve, reject) => {
            db.close((err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        });
    }
};

// Export database methods using CommonJS (Fixed to match controllers)
module.exports = { 
    run: database.run, 
    get: database.get, 
    all: database.all, 
    close: database.close 
};