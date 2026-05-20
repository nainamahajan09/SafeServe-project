require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:5500', 'http://localhost:5500'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const userRoutes = require('./routes/userRoutes');
const allergyRoutes = require('./routes/allergyRoutes');
const ocrRoutes = require('./routes/ocrRoutes');

app.use('/api/users', userRoutes);
app.use('/api/allergies', allergyRoutes);
app.use('/api/ocr', ocrRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Allergy Checker API running' });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.warn('⚠️  MongoDB not connected — running without DB:', err.message);
    console.warn('   To use MongoDB, install it and set MONGODB_URI in .env');
  });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
