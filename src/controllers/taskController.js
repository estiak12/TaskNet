const db = require('../config/db');

exports.create = (req, res) => {
    const { title, description } = req.body;
    const userId = req.user.id;

    db.query(
        "INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)",
        [title, description, userId],
        (err) => {
            if (err) return res.status(500).json({ message: err.message });
            res.json({ message: "Task created" });
        }
    );
};

exports.getAll = (req, res) => {
    db.query(
        "SELECT * FROM tasks WHERE user_id=?",
        [req.user.id],
        (err, result) => {
            if (err) return res.status(500).json({ message: err.message });
            res.json(result);
        }
    );
};

exports.getAllAdmin = (req, res) => {
    db.query("SELECT * FROM tasks", (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(result);
    });
};


exports.getOne = (req, res) => {
    db.query(
        "SELECT * FROM tasks WHERE id=? AND user_id=?",
        [req.params.id, req.user.id],
        (err, result) => {
            if (result.length === 0)
                return res.status(403).json({ message: "Access denied" });

            res.json(result[0]);
        }
    );
};


exports.update = (req, res) => {
    const { title, description, status } = req.body;

    db.query(
        "UPDATE tasks SET title=?, description=?, status=? WHERE id=? AND user_id=?",
        [title, description, status, req.params.id, req.user.id],
        (err, result) => {
            if (result.affectedRows === 0)
                return res.status(403).json({ message: "Access denied" });

            res.json({ message: "Updated" });
        }
    );
};


exports.remove = (req, res) => {
    db.query(
        "DELETE FROM tasks WHERE id=? AND user_id=?",
        [req.params.id, req.user.id],
        (err, result) => {
            if (result.affectedRows === 0)
                return res.status(403).json({ message: "Access denied" });

            res.json({ message: "Deleted" });
        }
    );
};