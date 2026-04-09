const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./config/db'); // MySQL connection

// Load environment variables
dotenv.config();

console.log("🚀 Starting server...");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/users'));
app.use('/api/projects', require('./routes/projects'));

// Health route (VERY IMPORTANT for testing)
app.get('/api/health', (req, res) => {
  res.json({ message: 'API is working 🚀' });
});

// Root route
app.get('/', (req, res) => {
  res.send('Hello from Backend!');
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});