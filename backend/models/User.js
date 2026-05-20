const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  allergies: [{ type: String, lowercase: true }],
  scanHistory: [{
    imageName: String,
    extractedText: String,
    result: { safe: Boolean, foundAllergens: [String] },
    scannedAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
