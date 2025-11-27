require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/auth');
const connectDB = require('./config/db');
const profileRoutes = require('./routes/profile');

const app = express();

// Middleware to parse JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Define API routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.send('JWT Auth API running');
});

// Set the port and start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Connect to the database
connectDB();