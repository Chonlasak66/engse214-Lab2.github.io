const db = require('./db');

// ❌ ช่องโหว่ SQL Injection
function loginUserVulnerable(username, password, callback) {
    const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
    db.all(query, [], (err, rows) => {
        callback(err, rows);
    });
}

// ✅ ปลอดภัยด้วย parameterized query
function loginUserSecure(username, password, callback) {
    const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
    db.all(query, [username, password], (err, rows) => {
        callback(err, rows);
    });
}

module.exports = {
    loginUserVulnerable,
    loginUserSecure
};
