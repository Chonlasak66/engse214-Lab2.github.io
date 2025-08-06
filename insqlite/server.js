const express = require('express');
const { loginUserVulnerable, loginUserSecure } = require('./queries');

const app = express();
app.use(express.json());

// 🔥 ทดสอบแบบเปราะบาง
app.post('/login-vulnerable', (req, res) => {
    const { username, password } = req.body;
    loginUserVulnerable(username, password, (err, rows) => {
        if (rows.length > 0) {
            res.send('✅ Login สำเร็จ (Vulnerable)');
        } else {
            res.send('❌ Login ล้มเหลว (Vulnerable)');
        }
    });
});

// 🔒 ทดสอบแบบปลอดภัย
app.post('/login-secure', (req, res) => {
    const { username, password } = req.body;
    loginUserSecure(username, password, (err, rows) => {
        if (rows.length > 0) {
            res.send('✅ Login สำเร็จ (Secure)');
        } else {
            res.send('❌ Login ล้มเหลว (Secure)');
        }
    });
});

app.use(express.static(__dirname)); // <--- เพิ่มตรงนี้
app.listen(3000, () => {
    console.log('🚀 Server is running on http://localhost:3000');
});