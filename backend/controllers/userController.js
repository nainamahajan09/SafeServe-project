const User = require('../models/User');


const inMemoryUsers = {};

exports.createUser = async (req, res) => {
  try {
    const { name, email, allergies = [] } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Name and email required' });

    try {
      let user = await User.findOne({ email });
      if (user) {
        user.name = name;
        user.allergies = allergies;
        await user.save();
      } else {
        user = await User.create({ name, email, allergies });
      }
      return res.json(user);
    } catch (dbErr) {
      
      const id = email.replace(/[^a-z0-9]/gi, '_');
      inMemoryUsers[id] = { _id: id, name, email, allergies, scanHistory: [] };
      return res.json(inMemoryUsers[id]);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUser = async (req, res) => {
  try {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json(user);
    } catch (dbErr) {
      const user = inMemoryUsers[req.params.id];
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json(user);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateAllergies = async (req, res) => {
  try {
    const { allergies } = req.body;
    try {
      const user = await User.findByIdAndUpdate(
        req.params.id,
        { allergies },
        { new: true }
      );
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json(user);
    } catch (dbErr) {
      if (inMemoryUsers[req.params.id]) {
        inMemoryUsers[req.params.id].allergies = allergies;
        return res.json(inMemoryUsers[req.params.id]);
      }
      return res.status(404).json({ error: 'User not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getScanHistory = async (req, res) => {
  try {
    try {
      const user = await User.findById(req.params.id).select('scanHistory');
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json(user.scanHistory);
    } catch (dbErr) {
      const user = inMemoryUsers[req.params.id];
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json(user.scanHistory || []);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
