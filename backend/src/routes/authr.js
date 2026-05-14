const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db/database');

//signup for organization admin
router.post('/signup', (req, res) => {
  const { email, password, org_id } = req.body;

  //Email validation 
  const emailregex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(!emailregex.test(email)){
    return res.status(400).json({message:'Invalid email format'})
  }
  //password  validation
  if(password.length<6){
    return res.status(400).json({message:'Password must be atleast 6 characters'})
  }
 
  if (!email || !password || !org_id) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  try {
    const stmt = db.prepare(
      'INSERT INTO users (email, password, role, org_id) VALUES (?, ?, ?, ?)'
    );
    stmt.run(email, hashedPassword, 'org_admin', org_id);
    res.json({ message: 'Signup successful' });
  } catch (err) {
    res.status(400).json({ message: 'Email already exists' });
  }
});

// Login for super admin and organization admin
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  //Email validation 
  const emailregex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailregex.test(email)){
    return res.status(400).json({message:'Invalid email format'})
  }

  // Check if super admin
  if (
    email === process.env.SUPER_ADMIN_EMAIL &&
    password === process.env.SUPER_ADMIN_PASSWORD
  ) {
    const token = jwt.sign(
      { role: 'super_admin' },
      process.env.JWT_SECRET
    );
    return res.json({ token, role: 'super_admin' });
  }

  // Check org admin in Database
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role, org_id: user.org_id },
    process.env.JWT_SECRET
  );

  res.json({ token, role: user.role, org_id: user.org_id });
});

module.exports = router;
