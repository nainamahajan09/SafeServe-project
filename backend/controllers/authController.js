const crypto = require('crypto');


const inMemoryUsers = {};


function hashPassword(password) {
  return crypto.createHash('sha256').update(password + 'allergyLensSalt2024').digest('hex');
}

function findUserByEmail(email) {
  return Object.values(inMemoryUsers).find(u => u.email === email.toLowerCase());
}


let User;
try {
  User = require('../models/User');
} catch {}


exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ error: 'All fields are required.' });
  if (password.length < 6)
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });

  const hashed = hashPassword(password);

  
  if (User) {
    try {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) return res.status(409).json({ error: 'An account with this email already exists.' });

      const user = await User.create({ name, email: email.toLowerCase(), password: hashed, allergies: [] });
      const safeUser = { _id: user._id, name: user.name, email: user.email, allergies: user.allergies };
      return res.status(201).json({ user: safeUser, message: 'Account created successfully' });
    } catch (dbErr) {
      
    }
  }

  
  if (findUserByEmail(email))
    return res.status(409).json({ error: 'An account with this email already exists.' });

  const id = `user_${Date.now()}`;
  inMemoryUsers[id] = { _id: id, name, email: email.toLowerCase(), password: hashed, allergies: [] };
  const safeUser = { _id: id, name, email: email.toLowerCase(), allergies: [] };
  return res.status(201).json({ user: safeUser, message: 'Account created successfully' });
};


exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: 'Email and password are required.' });

  const hashed = hashPassword(password);

  
  if (User) {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (user) {
        if (user.password !== hashed)
          return res.status(401).json({ error: 'Incorrect password.' });
        const safeUser = { _id: user._id, name: user.name, email: user.email, allergies: user.allergies };
        return res.json({ user: safeUser, message: 'Logged in successfully' });
      }
    } catch {}
  }

  
  const user = findUserByEmail(email);
  if (!user) return res.status(404).json({ error: 'No account found with this email.' });
  if (user.password !== hashed) return res.status(401).json({ error: 'Incorrect password.' });

  const safeUser = { _id: user._id, name: user.name, email: user.email, allergies: user.allergies };
  return res.json({ user: safeUser, message: 'Logged in successfully' });
};


exports.getUser = async (req, res) => {
  if (User) {
    try {
      const user = await User.findById(req.params.id).select('-password');
      if (user) return res.json(user);
    } catch {}
  }
  const user = inMemoryUsers[req.params.id];
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password, ...safeUser } = user;
  res.json(safeUser);
};


exports.updateAllergies = async (req, res) => {
  const { allergies } = req.body;
  if (User) {
    try {
      const user = await User.findByIdAndUpdate(req.params.id, { allergies }, { new: true }).select('-password');
      if (user) return res.json(user);
    } catch {}
  }
  if (inMemoryUsers[req.params.id]) {
    inMemoryUsers[req.params.id].allergies = allergies;
    const { password, ...safeUser } = inMemoryUsers[req.params.id];
    return res.json(safeUser);
  }
  res.status(404).json({ error: 'User not found' });
};


exports.getScanHistory = async (req, res) => {
  if (User) {
    try {
      const user = await User.findById(req.params.id).select('scanHistory');
      if (user) return res.json(user.scanHistory);
    } catch {}
  }
  const user = inMemoryUsers[req.params.id];
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user.scanHistory || []);
};
