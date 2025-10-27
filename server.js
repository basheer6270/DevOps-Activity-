const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs'); // ✅ changed from 'bcrypt' to 'bcryptjs'
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// 🗄️ MySQL connection
const db = mysql.createConnection({
  host: 'mysql-container',
  user: 'root',
  password: 'root',
  database: 'usersdb'
});

db.connect(err => {
  if (err) {
    console.error('❌ Database connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

// 🩺 Health check endpoint
app.get('/health', (req, res) => {
  res.send('User service is running fine!');
});

// 🧍 Signup endpoint
app.post('/signup', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).send('Username and password required.');

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.query(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, hashedPassword],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Error creating user');
      }
      res.status(201).send('User registered successfully!');
    }
  );
});

// 🔐 Login endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
    if (err) return res.status(500).send('Database error');
    if (results.length === 0) return res.status(404).send('User not found');

    const user = results[0];
    const isValid = bcrypt.compareSync(password, user.password);

    if (isValid) {
      res.send('Login successful!');
    } else {
      res.status(401).send('Invalid credentials');
    }
  });
});

// 🧠 Profile update (optional)
app.put('/update', (req, res) => {
  const { username, newPassword } = req.body;
  if (!username || !newPassword) return res.status(400).send('Invalid input');

  const hashed = bcrypt.hashSync(newPassword, 10);
  db.query(
    'UPDATE users SET password = ? WHERE username = ?',
    [hashed, username],
    (err, result) => {
      if (err) return res.status(500).send('Error updating password');
      if (result.affectedRows === 0) return res.status(404).send('User not found');
      res.send('Password updated successfully');
    }
  );
});

// 🚀 Start server
app.listen(3000, () => {
  console.log('✅ User service running on port 3000');
});
