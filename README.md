# 🌿 AllergyLens — Ingredient Scanner

Scan product ingredient labels (via photo or text) and instantly check for your selected allergens using OCR and a built-in allergen database.

---

## 📁 Project Structure

```
allergy-checker/
├── backend/
│   ├── controllers/
│   │   ├── allergyController.js   # Allergen data + seeding
│   │   ├── ocrController.js       # Tesseract OCR + ingredient matching
│   │   └── userController.js      # User profile management
│   ├── middleware/
│   │   └── upload.js              # Multer file upload config
│   ├── models/
│   │   ├── Allergy.js             # MongoDB allergy schema
│   │   └── User.js                # MongoDB user schema
│   ├── routes/
│   │   ├── allergyRoutes.js
│   │   ├── ocrRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/                   # Temp image storage (auto-created)
│   ├── .env                       # Environment variables
│   ├── package.json
│   └── server.js                  # Express entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js                 # Main React component
│   │   ├── App.css                # All styles
│   │   ├── index.js               # React entry point
│   │   └── index.css              # Global CSS variables
│   └── package.json
│
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** v18+ — https://nodejs.org
- **MongoDB** (optional) — https://www.mongodb.com/try/download/community
  - The app runs in **in-memory mode** without MongoDB

---

### Step 1 — Install Backend

```bash
cd backend
npm install
```

### Step 2 — Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/allergy-checker
NODE_ENV=development
```

### Step 3 — Start Backend

```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server runs at: **http://localhost:5002**

---

### Step 4 — Install Frontend

```bash
cd frontend
npm install
```

### Step 5 — Start Frontend

```bash
npm start
```

App opens at: **http://localhost:3000**

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/ocr/scan` | Upload image for OCR scan |
| POST | `/api/ocr/check` | Check text for allergens |
| GET | `/api/allergies` | List all allergens |
| POST | `/api/allergies/seed` | Seed default allergen database |
| POST | `/api/users` | Create/update user |
| PUT | `/api/users/:id/allergies` | Update user allergies |
| GET | `/api/users/:id/history` | Get scan history |

### POST /api/ocr/scan
```
Content-Type: multipart/form-data
Body:
  image: <file>
  allergies: ["peanut","milk","gluten"]   (JSON string)
```

### POST /api/ocr/check
```json
{
  "text": "Sugar, Wheat Flour, Palm Oil, Milk Powder...",
  "allergies": ["milk", "wheat", "soy"]
}
```

---

## 🌾 Supported Allergens (22 Categories)

| Allergen | Aliases Detected |
|----------|-----------------|
| Peanut | groundnut, arachis oil |
| Tree Nuts | almond, cashew, walnut, hazelnut, pistachio, pecan, macadamia, brazil nut |
| Milk/Dairy | whey, casein, lactose, butter, cream, cheese |
| Gluten | wheat, barley, rye, oats, spelt, semolina, malt |
| Egg | albumin, mayonnaise, lysozyme, ovalbumin |
| Soy | soya, tofu, tempeh, miso, TVP |
| Shellfish | shrimp, prawn, crab, lobster, oyster, clam |
| Fish | salmon, tuna, anchovy, sardine, fish sauce |
| Sesame | tahini, gingelly, til |
| Mustard | mustard seed, mustard flour |
| Celery | celeriac, celery salt |
| Sulphites | E220–E228, SO2 |
| MSG | E621, glutamate |
| Lupin | lupin flour |
| Strawberry, Kiwi | common names |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, CSS3 |
| Backend | Node.js, Express |
| OCR | Tesseract.js (v5) |
| Database | MongoDB + Mongoose (optional) |
| File Upload | Multer |
| HTTP Client | Axios |

---

## 💡 Usage Tips

1. **Photo quality matters** — Good lighting, flat surface, close-up → better OCR accuracy
2. **Manual text fallback** — If OCR accuracy is low, switch to "Manual Text" mode and paste ingredients directly
3. **No MongoDB needed** — App works fully in-memory mode without any database setup
4. **Select all** — Use "Select All" to check for every possible allergen at once

---

## ⚠️ Disclaimer

This tool is for informational purposes only. Always verify ingredients independently, especially for severe allergies. Not a substitute for medical advice.
