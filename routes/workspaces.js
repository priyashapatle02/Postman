const express = require('express');
const router = express.Router();
const db = require('../db');


router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Workspaces');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    const created_by = req.userId;

    if (!name) return res.status(400).json({ message: 'name required' });

    const [result] = await db.execute(
      'INSERT INTO Workspaces (name, description, created_by) VALUES (?, ?, ?)',
      [name, description || null, created_by]
    );

    res.status(201).json({ message: 'Workspace created', workspace_id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
