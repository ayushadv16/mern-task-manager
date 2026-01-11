// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// 1. Global Middleware
app.use(express.json());
app.use(cors());

// 2. Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1); // Stop the server if DB fails
  });

// 3. Import Routes
// We import them as variables first to ensure they are loaded correctly
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// 4. Link Routes to App
// These routes must export an express.Router() instance
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// 5. Global Error Handling Middleware
// This is the "Safety Net" that catches errors like "next is not a function"
app.use((err, req, res, next) => {
  console.error("🔥 Server Error Stack:", err.stack);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message
  });
});

// 6. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});