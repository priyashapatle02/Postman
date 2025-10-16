const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all requests
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Requests');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create request (protected) — created_by from token
router.post('/', async (req, res) => {
  try {
    const { req_name, method, url, headers, body, collection_id } = req.body;
    const created_by = req.userId;

    if (!req_name || !collection_id || !url) return res.status(400).json({ message: 'req_name, collection_id and url required' });

    // validate collection exists
    const [col] = await db.execute('SELECT collection_id FROM Collections WHERE collection_id = ?', [collection_id]);
    if (col.length === 0) return res.status(400).json({ message: 'Invalid collection_id' });

    const [result] = await db.execute(
      'INSERT INTO Requests (req_name, method, url, headers, body, collection_id, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req_name, method || 'GET', url, headers || null, body || null, collection_id, created_by]
    );
    res.status(201).json({ message: 'Request created', req_id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
