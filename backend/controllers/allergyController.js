const Allergy = require('../models/Allergy');

const DEFAULT_ALLERGIES = [
  { name: 'peanut',     category: 'nut',       aliases: ['groundnut', 'peanuts', 'arachis oil'], severity: 'severe' },
  { name: 'almond',     category: 'nut',       aliases: ['almonds', 'almond oil', 'almond flour'], severity: 'moderate' },
  { name: 'cashew',     category: 'nut',       aliases: ['cashews', 'cashew nut', 'cashew butter'], severity: 'moderate' },
  { name: 'walnut',     category: 'nut',       aliases: ['walnuts', 'walnut oil'], severity: 'moderate' },
  { name: 'pistachio',  category: 'nut',       aliases: ['pistachios'], severity: 'moderate' },
  { name: 'hazelnut',   category: 'nut',       aliases: ['hazelnuts', 'cobnut', 'filbert', 'hazelnut oil'], severity: 'moderate' },
  { name: 'brazil nut', category: 'nut',       aliases: ['brazil nuts'], severity: 'moderate' },
  { name: 'pecan',      category: 'nut',       aliases: ['pecans', 'pecan nut'], severity: 'moderate' },
  { name: 'macadamia',  category: 'nut',       aliases: ['macadamia nut', 'queensland nut'], severity: 'moderate' },
  { name: 'milk',       category: 'dairy',     aliases: ['dairy', 'whey', 'casein', 'cream', 'butter', 'cheese', 'yogurt', 'skimmed milk', 'whole milk', 'milk powder', 'ghee', 'curd'], severity: 'moderate' },
  { name: 'lactose',    category: 'dairy',     aliases: ['milk sugar', 'lactulose'], severity: 'mild' },
  { name: 'gluten',     category: 'gluten',    aliases: ['wheat', 'barley', 'rye', 'oats', 'malt', 'spelt', 'semolina', 'flour', 'starch', 'bread', 'wheat flour', 'whole wheat', 'triticale'], severity: 'severe' },
  { name: 'wheat',      category: 'gluten',    aliases: ['wheat flour', 'whole wheat', 'wheat starch', 'wheat germ', 'durum'], severity: 'moderate' },
  { name: 'corn',       category: 'gluten',    aliases: ['maize', 'corn flour', 'cornstarch', 'corn syrup', 'popcorn', 'cornmeal', 'dextrose', 'maltodextrin'], severity: 'mild' },
  { name: 'buckwheat',  category: 'gluten',    aliases: ['buckwheat flour', 'kasha', 'soba'], severity: 'mild' },
  { name: 'quinoa',     category: 'gluten',    aliases: ['quinoa flour', 'quinoa flakes'], severity: 'mild' },
    { name: 'egg',        category: 'egg',       aliases: ['eggs', 'egg white', 'egg yolk', 'albumin', 'mayonnaise', 'lysozyme', 'ovalbumin', 'egg powder', 'dried egg', 'meringue'], severity: 'moderate' },
  { name: 'soy',        category: 'soy',       aliases: ['soybean', 'soya', 'tofu', 'tempeh', 'edamame', 'soy sauce', 'miso', 'textured vegetable protein', 'tvp', 'soy lecithin', 'soy protein'], severity: 'moderate' },
  { name: 'shellfish',  category: 'seafood',   aliases: ['shrimp', 'prawn', 'crab', 'lobster', 'oyster', 'clam', 'mussel', 'scallop', 'crayfish', 'squid', 'octopus', 'abalone'], severity: 'severe' },
  { name: 'fish',       category: 'seafood',   aliases: ['salmon', 'tuna', 'cod', 'anchovy', 'sardine', 'mackerel', 'fish sauce', 'worcestershire', 'tilapia', 'trout', 'bass', 'halibut', 'herring'], severity: 'severe' },
  { name: 'sesame',     category: 'spice',     aliases: ['sesame seed', 'tahini', 'sesame oil', 'til', 'gingelly'], severity: 'moderate' },
  { name: 'mustard',    category: 'spice',     aliases: ['mustard seed', 'mustard flour', 'mustard oil', 'mustard powder'], severity: 'moderate' },
  { name: 'coriander',  category: 'spice',     aliases: ['cilantro', 'coriander seed', 'coriander powder', 'dhania'], severity: 'mild' },
  { name: 'cumin',      category: 'spice',     aliases: ['cumin seed', 'jeera', 'cumin powder'], severity: 'mild' },
  { name: 'cinnamon',   category: 'spice',     aliases: ['cassia', 'cinnamon powder', 'cinnamon bark'], severity: 'mild' },
  { name: 'turmeric',   category: 'spice',     aliases: ['curcumin', 'haldi', 'turmeric powder', 'e100'], severity: 'mild' },
  { name: 'paprika',    category: 'spice',     aliases: ['sweet paprika', 'smoked paprika', 'red pepper powder'], severity: 'mild' },
  { name: 'black pepper', category: 'spice',   aliases: ['pepper', 'peppercorn', 'black peppercorn'], severity: 'mild' },
  { name: 'cloves',     category: 'spice',     aliases: ['clove', 'clove oil', 'laung'], severity: 'mild' },
  { name: 'cardamom',   category: 'spice',     aliases: ['cardamom pod', 'elaichi', 'cardamom powder'], severity: 'mild' },
  { name: 'celery',     category: 'vegetable', aliases: ['celeriac', 'celery seed', 'celery salt'], severity: 'mild' },
  { name: 'garlic',     category: 'vegetable', aliases: ['garlic powder', 'garlic oil', 'garlic extract', 'allicin'], severity: 'mild' },
  { name: 'onion',      category: 'vegetable', aliases: ['onion powder', 'spring onion', 'shallot', 'leek', 'chive'], severity: 'mild' },
  { name: 'tomato',     category: 'vegetable', aliases: ['tomato paste', 'tomato sauce', 'ketchup', 'tomato puree', 'sun-dried tomato'], severity: 'mild' },
  { name: 'avocado',    category: 'vegetable', aliases: ['avocado oil', 'guacamole'], severity: 'mild' },
  { name: 'flaxseed',   category: 'seed',      aliases: ['linseed', 'flax oil', 'flaxseed oil', 'linseed oil'], severity: 'mild' },
  { name: 'sunflower',  category: 'seed',      aliases: ['sunflower seed', 'sunflower oil'], severity: 'mild' },
  { name: 'poppy seed', category: 'seed',      aliases: ['poppy', 'khus khus'], severity: 'mild' },
  { name: 'strawberry', category: 'fruit',     aliases: ['strawberries', 'strawberry flavour', 'strawberry extract'], severity: 'mild' },
  { name: 'kiwi',       category: 'fruit',     aliases: ['kiwifruit', 'chinese gooseberry'], severity: 'mild' },
  { name: 'mango',      category: 'fruit',     aliases: ['mango pulp', 'mango powder', 'amchur', 'mango extract'], severity: 'mild' },
  { name: 'banana',     category: 'fruit',     aliases: ['banana extract', 'banana flavour', 'plantain'], severity: 'mild' },
  { name: 'peach',      category: 'fruit',     aliases: ['peaches', 'peach extract', 'nectarine'], severity: 'mild' },
  { name: 'apple',      category: 'fruit',     aliases: ['apple juice', 'apple extract', 'apple cider', 'malic acid'], severity: 'mild' },
  { name: 'pork',       category: 'meat',      aliases: ['ham', 'bacon', 'lard', 'gelatin', 'pork fat', 'pork extract', 'salami', 'chorizo'], severity: 'mild' },
  { name: 'beef',       category: 'meat',      aliases: ['beef extract', 'beef fat', 'tallow', 'veal', 'bovine'], severity: 'mild' },
  { name: 'chicken',    category: 'meat',      aliases: ['chicken extract', 'chicken fat', 'chicken broth', 'poultry'], severity: 'mild' },
  { name: 'lamb',       category: 'meat',      aliases: ['mutton', 'lamb extract', 'sheep'], severity: 'mild' },
  { name: 'sulphur dioxide', category: 'additive', aliases: ['sulphites', 'sulfites', 'e220', 'e221', 'e222', 'e223', 'e224', 'e225', 'e226', 'e227', 'e228', 'so2'], severity: 'mild' },
  { name: 'monosodium glutamate', category: 'additive', aliases: ['msg', 'e621', 'glutamate', 'yeast extract'], severity: 'mild' },
  { name: 'tartrazine', category: 'additive',  aliases: ['e102', 'fd&c yellow 5', 'yellow 5', 'tartrazine dye'], severity: 'mild' },
  { name: 'aspartame',  category: 'additive',  aliases: ['e951', 'nutrasweet', 'equal', 'phenylalanine'], severity: 'mild' },
  { name: 'benzoates',  category: 'additive',  aliases: ['sodium benzoate', 'e211', 'benzoic acid', 'e210', 'potassium benzoate', 'e212'], severity: 'mild' },
  { name: 'nitrates',   category: 'additive',  aliases: ['sodium nitrate', 'sodium nitrite', 'e251', 'e252', 'e249', 'e250', 'potassium nitrate'], severity: 'mild' },
  { name: 'carmine',    category: 'additive',  aliases: ['e120', 'cochineal', 'carminic acid', 'natural red 4'], severity: 'mild' },
  { name: 'salt', category: 'dietary', aliases: ['sodium', 'sodium chloride', 'iodized salt', 'sea salt', 'rock salt', 'table salt', 'sodium content'], severity: 'mild' },
  { name: 'sugar', category: 'dietary', aliases: ['sucrose', 'glucose', 'fructose', 'cane sugar', 'beet sugar', 'brown sugar', 'icing sugar', 'sugar syrup', 'added sugar'], severity: 'mild' },
  { name: 'lupin',      category: 'other',     aliases: ['lupine', 'lupin flour', 'lupin seed', 'lupin bean'], severity: 'moderate' },
  { name: 'latex',      category: 'other',     aliases: ['natural rubber', 'latex protein', 'rubber latex'], severity: 'moderate' },
];

let inMemoryAllergies = [...DEFAULT_ALLERGIES];

exports.getAllAllergies = async (req, res) => {
  try {
    try {
      const allergies = await Allergy.find().sort({ category: 1, name: 1 });
      if (allergies.length === 0) throw new Error('empty');
      return res.json(allergies);
    } catch {
      return res.json(inMemoryAllergies);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createAllergy = async (req, res) => {
  try {
    const allergy = await Allergy.create(req.body);
    res.status(201).json(allergy);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.seedAllergies = async (req, res) => {
  try {
    try {
      await Allergy.deleteMany({});
      const created = await Allergy.insertMany(DEFAULT_ALLERGIES);
      return res.json({ message: `Seeded ${created.length} allergies`, allergies: created });
    } catch {
      inMemoryAllergies = [...DEFAULT_ALLERGIES];
      return res.json({ message: `Seeded ${inMemoryAllergies.length} allergies (in-memory)`, allergies: inMemoryAllergies });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};