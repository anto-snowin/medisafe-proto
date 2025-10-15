// server.js
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev')); // logs all incoming requests

// Simple test route
app.get('/', (req, res) => {
  res.send('Backend running successfully');
});

// Import your route files (if you already created them)
try {
  const patientRoutes = require('./routes/patientRoutes');
  const doctorRoutes = require('./routes/doctorRoutes');

  app.use('/patients', patientRoutes);
  app.use('/doctors', doctorRoutes);
} catch (error) {
  console.log('⚠️ Could not load routes yet, skipping...', error.message);
}

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
app.use('/patients', require('./routes/patientRoutes'));
app.use('/doctors', require('./routes/doctorRoutes'));