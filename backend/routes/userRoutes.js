const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Auth routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Profile routes
router.get('/:id', authController.getUser);
router.put('/:id/allergies', authController.updateAllergies);
router.get('/:id/history', authController.getScanHistory);

module.exports = router;
