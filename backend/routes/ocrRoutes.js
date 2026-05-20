const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const ocrController = require('../controllers/ocrController');

router.post('/scan', upload.single('image'), ocrController.scanImage);
router.post('/check', ocrController.checkIngredients);

module.exports = router;
