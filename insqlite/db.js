const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

// สร้าง table และเพิ่มผู้ใช้ตัวอย่าง
db.serialize(() => {
    db.run(`CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        password TEXT NOT NULL
    )`);

    db.run(`INSERT INTO users (username, password) VALUES ('admin', 'admin123')`);
    db.run(`INSERT INTO users (username, password) VALUES ('user', 'user123')`);
});

module.exports = db;
