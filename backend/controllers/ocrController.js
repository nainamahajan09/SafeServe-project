const Tesseract = require('tesseract.js');
const path = require('path');
const fs = require('fs');


const ALLERGEN_DATABASE = {
  peanut: ['peanut', 'groundnut', 'peanuts', 'arachis', 'monkey nut'],
  almond: ['almond', 'almonds'],
  cashew: ['cashew', 'cashews'],
  walnut: ['walnut', 'walnuts'],
  pistachio: ['pistachio', 'pistachios'],
  hazelnut: ['hazelnut', 'hazelnuts', 'cobnut', 'filbert'],
  'brazil nut': ['brazil nut', 'brazil nuts'],
  pecan: ['pecan', 'pecans'],
  macadamia: ['macadamia'],
  milk: ['milk', 'dairy', 'lactose', 'whey', 'casein', 'cream', 'butter', 'cheese', 'yogurt', 'skimmed milk', 'milk powder', 'lactalbumin', 'lactoglobulin'],
  gluten: ['gluten', 'wheat', 'barley', 'rye', 'oats', 'malt', 'spelt', 'semolina'],
  wheat: ['wheat', 'wheat flour', 'whole wheat', 'wheat starch', 'wheat germ', 'durum'],
  shellfish: ['shrimp', 'prawn', 'crab', 'lobster', 'oyster', 'clam', 'mussel', 'scallop', 'crayfish', 'langoustine'],
  fish: ['fish', 'salmon', 'tuna', 'cod', 'anchovy', 'sardine', 'mackerel', 'fish sauce', 'worcestershire'],
  egg: ['egg', 'eggs', 'albumin', 'mayonnaise', 'lysozyme', 'ovalbumin', 'egg white', 'egg yolk'],
  soy: ['soy', 'soya', 'soybean', 'tofu', 'tempeh', 'edamame', 'miso', 'tvp', 'textured vegetable protein'],
  mustard: ['mustard', 'mustard seed', 'mustard flour', 'mustard oil'],
  sesame: ['sesame', 'tahini', 'sesame seed', 'sesame oil', 'til', 'gingelly'],
  celery: ['celery', 'celeriac', 'celery seed', 'celery salt'],
  sulphites: ['sulphite', 'sulfite', 'sulphur dioxide', 'e220', 'e221', 'e222', 'e223', 'e224'],
  lupin: ['lupin', 'lupine', 'lupin flour'],
  msg: ['monosodium glutamate', 'msg', 'e621'],
  strawberry: ['strawberry', 'strawberries'],
  kiwi: ['kiwi', 'kiwifruit'],
};

function cleanText(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s,.()\-\/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkIngredients(extractedText, selectedAllergies) {
  const cleanedText = cleanText(extractedText);
  const foundAllergens = [];
  const highlights = [];

  for (const allergy of selectedAllergies) {
    const allergyLower = allergy.toLowerCase().trim();
    const keywords = ALLERGEN_DATABASE[allergyLower] || [allergyLower];

    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const matches = cleanedText.match(regex);
      if (matches) {
        if (!foundAllergens.includes(allergyLower)) {
          foundAllergens.push(allergyLower);
        }
        matches.forEach(match => {
          if (!highlights.find(h => h.text === match && h.allergen === allergyLower)) {
            highlights.push({ text: match, allergen: allergyLower });
          }
        });
      }
    }
  }

  return {
    safe: foundAllergens.length === 0,
    foundAllergens,
    highlights,
    totalChecked: selectedAllergies.length
  };
}

exports.scanImage = async (req, res) => {
  const filePath = req.file?.path;

  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const { allergies } = req.body;
    let selectedAllergies = [];

    if (allergies) {
      try {
        selectedAllergies = JSON.parse(allergies);
      } catch {
        selectedAllergies = allergies.split(',').map(a => a.trim());
      }
    }

    console.log(`📷 Processing image: ${req.file.filename}`);
    console.log(`🔍 Checking for: ${selectedAllergies.join(', ')}`);

    
    const { data } = await Tesseract.recognize(filePath, 'eng', {
      logger: m => {
        if (m.status === 'recognizing text') {
          process.stdout.write(`\r⏳ OCR Progress: ${Math.round(m.progress * 100)}%`);
        }
      }
    });

    console.log('\n✅ OCR complete');
    const extractedText = data.text;

    
    const result = checkIngredients(extractedText, selectedAllergies);

    
    let highlightedText = extractedText;
    for (const { text, allergen } of result.highlights) {
      const regex = new RegExp(`(${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      highlightedText = highlightedText.replace(regex, `**$1**[${allergen}]`);
    }

    const response = {
      success: true,
      extractedText,
      highlightedText,
      ...result,
      confidence: data.confidence,
      imageName: req.file.originalname
    };

    
    try { fs.unlinkSync(filePath); } catch {}

    res.json(response);

  } catch (err) {
    console.error('OCR Error:', err);
    try { if (filePath) fs.unlinkSync(filePath); } catch {}
    res.status(500).json({ error: 'OCR processing failed: ' + err.message });
  }
};

exports.checkIngredients = async (req, res) => {
  try {
    const { text, allergies = [] } = req.body;
    if (!text) return res.status(400).json({ error: 'No text provided' });

    const result = checkIngredients(text, allergies);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
