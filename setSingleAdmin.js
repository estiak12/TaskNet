require('dotenv').config();
const db = require('./src/config/db');

const email = process.argv[2];

db.query("UPDATE users SET role='user'", () => {
    db.query("UPDATE users SET role='admin' WHERE email=?", [email], () => {
        console.log("Admin updated");
        process.exit();
    });
});