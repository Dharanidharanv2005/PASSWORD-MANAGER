const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// In-memory store
const users = {};          // { email: password }
const credentials = {};    // { email: [ { site, username, password } ] }

// Register (Sign Up)
app.post('/signup', (req, res) => {
  const { email, password } = req.body;
  if (users[email]) {
    return res.status(400).json({ message: 'User already exists' });
  }
  users[email] = password;
  credentials[email] = [];
  res.json({ message: 'Signup successful. Please login.' });
});

// Login
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (users[email] !== password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  res.json({ message: 'Login successful' });
});

// Get credentials for user
app.get('/credentials/:email', (req, res) => {
  const { email } = req.params;
  if (!credentials[email]) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(credentials[email]);
});

// Add new credential
app.post('/credentials/:email', (req, res) => {
  const { email } = req.params;
  const { site, username, password } = req.body;
  if (!credentials[email]) {
    return res.status(404).json({ message: 'User not found' });
  }
  credentials[email].push({ site, username, password });
  res.json({ message: 'Credential saved' });
});

// Test route
app.get('/', (req, res) => {
  res.send('Hello World – Password Manager Backend is Running!');
});

// Start the server (ONLY ONE LISTEN)
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
