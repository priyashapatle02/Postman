const express = require('express');
const router = express.Router();
const db = require('../db');

// Get variables
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Variables');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create variable
router.post('/', async (req, res) => {
  try {
    const { key, value, env_id } = req.body;
    if (!key || !env_id) return res.status(400).json({ message: 'key and env_id required' });

    const [env] = await db.execute('SELECT env_id FROM Environments WHERE env_id = ?', [env_id]);
    if (env.length === 0) return res.status(400).json({ message: 'Invalid env_id' });

    const [result] = await db.execute(
      'INSERT INTO Variables (key, value, env_id) VALUES (?, ?, ?)',
      [key, value || null, env_id]
    );

    res.status(201).json({ message: 'Variable created', var_id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
