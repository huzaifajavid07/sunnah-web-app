const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 1. Import your custom routes
const authRoutes = require('./routes/auth');

const app = express();

// 2. Middleware
// CORS allows your React app (on port 5173) to talk to this server (on port 5000)
app.use(cors()); 

// This allows the server to parse JSON sent from your frontend forms
app.use(express.json()); 

// 3. Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("--------------------------------------");
    console.log("✨  SUCCESS: MongoDB Connected to Atlas");
    console.log("📁  Database: SunnahWeb");
    console.log("--------------------------------------");
  })
  .catch((err) => {
    console.error("❌  ERROR: Could not connect to MongoDB");
    console.error(err);
  });

// 4. Use the Auth Routes
// This means every route inside auth.js will start with /api/auth
app.use('/api/auth', authRoutes);

// 5. Root Health Check
app.get('/', (req, res) => {
  res.send("🚀 Sunnah-Web Backend is live!");
});



// 6. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`📡  Server active at http://localhost:${PORT}`);
});