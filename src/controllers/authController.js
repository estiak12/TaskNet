const bcrypt = require('bcryptjs');
const db = require('../config/db');
const generateToken = require('../utils/jwt');


exports.register = async (req, res) => {
    const { username, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    db.query(
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        [username, email, hash],
        (err) => {
            if (err) return res.status(400).json({ message: err.message });
            res.json({ message: "User registered" });
        }
    );
};

exports.login = (req, res) => {
    const { email, password } = req.body;
    db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
        if (err || result.length === 0)
            return res.status(400).json({ message: "Invalid" });

        const user = result[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match)
            return res.status(400).json({ message: "Invalid" });

        const token = generateToken(user);
        res.json({ token });
    });
};

exports.getUsers = (req, res) => {
    db.query("SELECT id, username, email, role FROM users", (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(result);
    });
};