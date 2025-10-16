const express = require('express');
const router = express.Router();
const db = require('../db'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';


router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Provide name, email, password' });

    // check if email exists
    const [rows] = await db.execute('SELECT user_id FROM Users WHERE email = ?', [email]);
    if (rows.length) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10); // async hashing
    const [result] = await db.execute('INSERT INTO Users (name, email, password) VALUES (?, ?, ?)', [name, email, hashed]);

    const userId = result.insertId;
    const token = jwt.sign({ id: userId }, SECRET, { expiresIn: EXPIRES_IN });

    return res.status(201).json({ message: 'User created', userId, token });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Provide email and password' });

    const [rows] = await db.execute('SELECT user_id, name, email, password FROM Users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(400).json({ message: 'User not found' });

    const user = rows[0];
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.user_id }, SECRET, { expiresIn: EXPIRES_IN });
    return res.json({ message: 'Login successful', token, user: { user_id: user.user_id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
