const express = require('express');
const router = express.Router();
const db = require('../db');

// Get members
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Workspace_Members');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add member
router.post('/', async (req, res) => {
  try {
    const { workspace_id, user_id } = req.body;

    if (!workspace_id || !user_id) return res.status(400).json({ message: 'workspace_id and user_id required' });

    const [ws] = await db.execute('SELECT workspace_id FROM Workspaces WHERE workspace_id = ?', [workspace_id]);
    if (ws.length === 0) return res.status(400).json({ message: 'Invalid workspace_id' });

    const [usr] = await db.execute('SELECT user_id FROM Users WHERE user_id = ?', [user_id]);
    if (usr.length === 0) return res.status(400).json({ message: 'Invalid user_id' });

    const [result] = await db.execute(
      'INSERT INTO Workspace_Members (workspace_id, user_id) VALUES (?, ?)',
      [workspace_id, user_id]
    );

    res.status(201).json({ message: 'Member added', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
