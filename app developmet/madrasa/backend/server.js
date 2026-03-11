const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const studentRoutes = require('./routes/students');
const exportRoutes = require('./routes/export');
const settingsRoutes = require('./routes/settings');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/students', studentRoutes);
app.use('/api/export', exportRoutes);
app.use('/api/settings', settingsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'সার্ভার চালু আছে' });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/madrasa';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB সংযুক্ত হয়েছে');
    app.listen(PORT, () => {
      console.log(`সার্ভার পোর্ট ${PORT} এ চলছে`);
    });
  })
  .catch(err => {
    console.error('MongoDB সংযোগ ব্যর্থ:', err);
    process.exit(1);
  });

module.exports = app;
