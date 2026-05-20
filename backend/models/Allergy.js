const mongoose = require('mongoose');

const allergySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['nut', 'dairy', 'gluten', 'seafood', 'egg', 'soy', 'fruit', 'vegetable', 'spice', 'additive', 'other'],
    default: 'other'
  },
  aliases: [{
    type: String,
    lowercase: true
  }],
  description: String,
  severity: {
    type: String,
    enum: ['mild', 'moderate', 'severe'],
    default: 'moderate'
  }
});

module.exports = mongoose.model('Allergy', allergySchema);
