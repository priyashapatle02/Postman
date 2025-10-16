const express = require('express');
const router = express.Router();
const db = require('../db');


router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Responses');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


router.post('/', async (req, res) => {
  try {
    const { status, body, request_id } = req.body;
    const created_by = req.userId;

    if (!request_id) return res.status(400).json({ message: 'request_id required' });

    const [reqRow] = await db.execute('SELECT req_id FROM Requests WHERE req_id = ?', [request_id]);
    if (reqRow.length === 0) return res.status(400).json({ message: 'Invalid request_id' });

    const [result] = await db.execute(
      'INSERT INTO Responses (status, body, request_id, created_by) VALUES (?, ?, ?, ?)',
      [status || 200, body || null, request_id, created_by]
    );

    res.status(201).json({ message: 'Response created', res_id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
