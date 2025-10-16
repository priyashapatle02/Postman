const express = require('express');
const router = express.Router();
const db = require('../db');

// Get history
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM History');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add to history
router.post('/', async (req, res) => {
  try {
    const { request_id } = req.body;
    const user_id = req.userId;

    if (!request_id) return res.status(400).json({ message: 'request_id required' });

    const [reqRow] = await db.execute('SELECT req_id FROM Requests WHERE req_id = ?', [request_id]);
    if (reqRow.length === 0) return res.status(400).json({ message: 'Invalid request_id' });

    const [result] = await db.execute(
      'INSERT INTO History (request_id, user_id) VALUES (?, ?)',
      [request_id, user_id]
    );

    res.status(201).json({ message: 'History added', history_id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
