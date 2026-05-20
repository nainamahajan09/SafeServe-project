import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import AuthPage from './AuthPage';
import './App.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5002/api';

const ALL_ALLERGIES = [
  // Nuts
  { id: 'peanut',     label: 'Peanut',      emoji: '🥜', category: 'nut' },
  { id: 'almond',     label: 'Almond',      emoji: '🌰', category: 'nut' },
  { id: 'cashew',     label: 'Cashew',      emoji: '🌰', category: 'nut' },
  { id: 'walnut',     label: 'Walnut',      emoji: '🌰', category: 'nut' },
  { id: 'hazelnut',   label: 'Hazelnut',    emoji: '🌰', category: 'nut' },
  { id: 'pistachio',  label: 'Pistachio',   emoji: '🌱', category: 'nut' },
  { id: 'pecan',      label: 'Pecan',       emoji: '🌰', category: 'nut' },
  { id: 'macadamia',  label: 'Macadamia',   emoji: '🌰', category: 'nut' },
  { id: 'brazil nut', label: 'Brazil Nut',  emoji: '🌰', category: 'nut' },
  // Dairy
  { id: 'milk',       label: 'Dairy / Milk', emoji: '🥛', category: 'dairy' },
  { id: 'lactose',    label: 'Lactose',      emoji: '🧀', category: 'dairy' },
  // Gluten
  { id: 'gluten',     label: 'Gluten',      emoji: '🌾', category: 'gluten' },
  { id: 'wheat',      label: 'Wheat',       emoji: '🌾', category: 'gluten' },
  { id: 'corn',       label: 'Corn / Maize', emoji: '🌽', category: 'gluten' },
  { id: 'buckwheat',  label: 'Buckwheat',   emoji: '🌾', category: 'gluten' },
  { id: 'quinoa',     label: 'Quinoa',      emoji: '🌾', category: 'gluten' },
  // Egg
  { id: 'egg',        label: 'Egg',         emoji: '🥚', category: 'egg' },
  // Soy
  { id: 'soy',        label: 'Soy / Soya',  emoji: '🫘', category: 'soy' },
  // Seafood
  { id: 'shellfish',  label: 'Shellfish',   emoji: '🦐', category: 'seafood' },
  { id: 'fish',       label: 'Fish',        emoji: '🐟', category: 'seafood' },
  // Spices & Herbs
  { id: 'sesame',     label: 'Sesame',      emoji: '⚪', category: 'spice' },
  { id: 'mustard',    label: 'Mustard',     emoji: '🌿', category: 'spice' },
  { id: 'coriander',  label: 'Coriander',   emoji: '🌿', category: 'spice' },
  { id: 'cumin',      label: 'Cumin',       emoji: '🌿', category: 'spice' },
  { id: 'cinnamon',   label: 'Cinnamon',    emoji: '🟤', category: 'spice' },
  { id: 'turmeric',   label: 'Turmeric',    emoji: '🟡', category: 'spice' },
  { id: 'paprika',    label: 'Paprika',     emoji: '🌶️', category: 'spice' },
  { id: 'black pepper', label: 'Black Pepper', emoji: '🫙', category: 'spice' },
  { id: 'cloves',     label: 'Cloves',      emoji: '🌿', category: 'spice' },
  { id: 'cardamom',   label: 'Cardamom',    emoji: '🌿', category: 'spice' },
  // Vegetables
  { id: 'celery',     label: 'Celery',      emoji: '🥬', category: 'vegetable' },
  { id: 'garlic',     label: 'Garlic',      emoji: '🧄', category: 'vegetable' },
  { id: 'onion',      label: 'Onion',       emoji: '🧅', category: 'vegetable' },
  { id: 'tomato',     label: 'Tomato',      emoji: '🍅', category: 'vegetable' },
  { id: 'avocado',    label: 'Avocado',     emoji: '🥑', category: 'vegetable' },
  // Seeds
  { id: 'flaxseed',   label: 'Flaxseed',     emoji: '🌱', category: 'seed' },
  { id: 'sunflower',  label: 'Sunflower Seed', emoji: '🌻', category: 'seed' },
  { id: 'poppy seed', label: 'Poppy Seed',   emoji: '🌸', category: 'seed' },
  // Fruits
  { id: 'strawberry', label: 'Strawberry',  emoji: '🍓', category: 'fruit' },
  { id: 'kiwi',       label: 'Kiwi',        emoji: '🥝', category: 'fruit' },
  { id: 'mango',      label: 'Mango',       emoji: '🥭', category: 'fruit' },
  { id: 'banana',     label: 'Banana',      emoji: '🍌', category: 'fruit' },
  { id: 'peach',      label: 'Peach',       emoji: '🍑', category: 'fruit' },
  { id: 'apple',      label: 'Apple',       emoji: '🍎', category: 'fruit' },
  // Meats
  { id: 'pork',       label: 'Pork',        emoji: '🥩', category: 'meat' },
  { id: 'beef',       label: 'Beef',        emoji: '🥩', category: 'meat' },
  { id: 'chicken',    label: 'Chicken',     emoji: '🍗', category: 'meat' },
  { id: 'lamb',       label: 'Lamb',        emoji: '🥩', category: 'meat' },
  // Additives
  { id: 'sulphites',  label: 'Sulphites',   emoji: '⚗️', category: 'additive' },
  { id: 'msg',        label: 'MSG',         emoji: '🧂', category: 'additive' },
  { id: 'tartrazine', label: 'Tartrazine (E102)', emoji: '🟡', category: 'additive' },
  { id: 'aspartame',  label: 'Aspartame',   emoji: '🍬', category: 'additive' },
  { id: 'benzoates',  label: 'Benzoates',   emoji: '⚗️', category: 'additive' },
  { id: 'nitrates',   label: 'Nitrates',    emoji: '⚗️', category: 'additive' },
  { id: 'carmine',    label: 'Carmine (E120)', emoji: '🔴', category: 'additive' },
  //dietary
  { id: 'salt', label: 'Salt / Sodium', emoji: '🧂', category: 'dietary' },
  { id: 'sugar', label: 'Sugar', emoji: '🍬', category: 'dietary' },
  // Other
  { id: 'lupin',      label: 'Lupin',       emoji: '🌸', category: 'other' },
  { id: 'latex',      label: 'Latex (cross-reactive)', emoji: '🧤', category: 'other' },
];

const CATEGORIES = ['nut','dairy','gluten','egg','soy','seafood','spice','vegetable','seed','fruit','meat','additive','dietary','other'];

export default function App() {
  const [user, setUser] = useState(null);
  const [selectedAllergies, setSelectedAllergies] = useState([]);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [manualText, setManualText] = useState('');
  const [inputMode, setInputMode] = useState('image');
  const [activeCategory, setActiveCategory] = useState('all');
  const fileRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('al_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        setUser(u);
        if (u.allergies?.length) setSelectedAllergies(u.allergies);
      } catch {}
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.allergies?.length) setSelectedAllergies(userData.allergies);
  };

  const handleLogout = () => {
    localStorage.removeItem('al_user');
    setUser(null);
    setResult(null);
    setSelectedAllergies([]);
  };

  const toggleAllergy = (id) => {
    setSelectedAllergies(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
    setResult(null);
  };
  const selectAll = () => setSelectedAllergies(ALL_ALLERGIES.map(a => a.id));
  const clearAll  = () => setSelectedAllergies([]);

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) { setError('Please upload a valid image file.'); return; }
    setImage(file); setResult(null); setError(null);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop      = useCallback((e) => { e.preventDefault(); setIsDragging(false); handleFile(e.dataTransfer.files[0]); }, [handleFile]);
  const handleDragOver  = useCallback((e) => { e.preventDefault(); setIsDragging(true); }, []);
  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const scan = async () => {
    if (!selectedAllergies.length) { setError('Please select at least one allergy to check for.'); return; }
    setError(null); setResult(null); setIsScanning(true); setScanProgress(0);
    const iv = setInterval(() => setScanProgress(p => p < 85 ? p + Math.random() * 8 : p), 400);
    try {
      let response;
      if (inputMode === 'image') {
        if (!image) { setError('Please upload an image.'); return; }
        const fd = new FormData();
        fd.append('image', image);
        fd.append('allergies', JSON.stringify(selectedAllergies));
        response = await axios.post(`${API}/ocr/scan`, fd, { headers: { 'Content-Type': 'multipart/form-data' }, timeout: 120000 });
      } else {
        if (!manualText.trim()) { setError('Please enter ingredient text.'); return; }
        response = await axios.post(`${API}/ocr/check`, { text: manualText, allergies: selectedAllergies });
      }
      clearInterval(iv); setScanProgress(100);
      await new Promise(r => setTimeout(r, 500));
      setResult(response.data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (err) {
      clearInterval(iv);
      setError(err.response?.data?.error || err.message || 'Scan failed. Is the server running?');
    } finally {
      setIsScanning(false); setScanProgress(0);
    }
  };

  const renderHighlightedText = (text, highlights) => {
    if (!highlights?.length) return <span>{text}</span>;
    const positions = [];
    for (const { text: kw, allergen } of highlights) {
      const rx = new RegExp(`\\b(${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'gi');
      let m;
      while ((m = rx.exec(text)) !== null)
        positions.push({ start: m.index, end: m.index + m[0].length, word: m[0], allergen });
    }
    positions.sort((a, b) => a.start - b.start);
    const parts = []; let li = 0;
    for (const p of positions) {
      if (p.start >= li) {
        if (p.start > li) parts.push(<span key={`t-${li}`}>{text.slice(li, p.start)}</span>);
        parts.push(<mark key={`m-${p.start}`} className="highlight" data-allergen={p.allergen}>{p.word}</mark>);
        li = p.end;
      }
    }
    if (li < text.length) parts.push(<span key="t-end">{text.slice(li)}</span>);
    return <>{parts}</>;
  };

  const filteredAllergies = activeCategory === 'all' ? ALL_ALLERGIES : ALL_ALLERGIES.filter(a => a.category === activeCategory);

  // Auth gate
  if (!user) return <AuthPage onLogin={handleLogin} />;

  return (
    <div className="app">
      <div className="grain" />

      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">AllergyLens</span>
          </div>
          <div className="header-user">
            <span className="user-greeting">👋 {user.name || user.email}</span>
            <button className="logout-btn" onClick={handleLogout}>Sign Out</button>
          </div>
        </div>
        <div className="header-rule" />
      </header>

      <main className="main">
        {/* 01 — Allergy Selection */}
        <section className="card">
          <div className="card-header">
            <span className="step-badge">01</span>
            <div>
              <h2 className="card-title">Your Allergies</h2>
              <p className="card-subtitle">Select everything you need to avoid</p>
            </div>
            <div className="card-actions">
              <button className="btn-ghost" onClick={selectAll}>Select All</button>
              <button className="btn-ghost" onClick={clearAll}>Clear</button>
            </div>
          </div>

          <div className="category-tabs">
            <button className={`cat-tab ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCategory('all')}>All</button>
            {CATEGORIES.map(cat => (
              <button key={cat} className={`cat-tab ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="allergy-grid">
            {filteredAllergies.map(a => (
              <button key={a.id} className={`allergy-chip ${selectedAllergies.includes(a.id) ? 'selected' : ''}`} onClick={() => toggleAllergy(a.id)}>
                <span className="chip-emoji">{a.emoji}</span>
                <span className="chip-label">{a.label}</span>
                {selectedAllergies.includes(a.id) && <span className="chip-check">✓</span>}
              </button>
            ))}
          </div>

          {selectedAllergies.length > 0 && (
            <div className="selected-summary">
              <span className="summary-count">{selectedAllergies.length}</span>
              <span className="summary-text"> {selectedAllergies.length === 1 ? 'allergy' : 'allergies'} selected</span>
            </div>
          )}
        </section>

        {/* 02 — Input */}
        <section className="card">
          <div className="card-header">
            <span className="step-badge">02</span>
            <div>
              <h2 className="card-title">Ingredient Source</h2>
              <p className="card-subtitle">Upload a photo or paste the text</p>
            </div>
          </div>

          <div className="input-mode-toggle">
            <button className={`mode-btn ${inputMode === 'image' ? 'active' : ''}`} onClick={() => setInputMode('image')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>
              </svg>
              Photo Upload
            </button>
            <button className={`mode-btn ${inputMode === 'text' ? 'active' : ''}`} onClick={() => setInputMode('text')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>
              </svg>
              Manual Text
            </button>
          </div>

          {inputMode === 'image' ? (
            <div className={`dropzone ${isDragging ? 'dragging' : ''} ${imagePreview ? 'has-image' : ''}`}
              onDrop={handleDrop} onDragOver={handleDragOver} onDragLeave={handleDragLeave}
              onClick={() => fileRef.current?.click()}>
              <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={e => handleFile(e.target.files[0])} />
              {imagePreview ? (
                <div className="image-preview-container">
                  <img src={imagePreview} alt="Preview" className="image-preview" />
                  <div className="image-overlay"><span>Click to change image</span></div>
                </div>
              ) : (
                <div className="dropzone-content">
                  <div className="drop-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                  </div>
                  <p className="drop-title">Drop your image here</p>
                  <p className="drop-subtitle">or click to browse · JPG, PNG, WEBP up to 10MB</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-input-area">
              <textarea className="ingredient-textarea"
                placeholder="Paste the ingredients list here..."
                value={manualText}
                onChange={e => { setManualText(e.target.value); setResult(null); }}
                rows={8}
              />
              <div className="textarea-footer"><span className="char-count">{manualText.length} characters</span></div>
            </div>
          )}
        </section>

        {error && (
          <div className="error-banner">
            <span>⚠</span><span>{error}</span>
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        <button className={`scan-btn ${isScanning ? 'scanning' : ''}`} onClick={scan} disabled={isScanning}>
          {isScanning ? (
            <><div className="scan-spinner"/><span>Analyzing Ingredients...</span>{scanProgress > 0 && <span className="progress-pct">{Math.round(scanProgress)}%</span>}</>
          ) : (
            <><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span>Scan for Allergens</span></>
          )}
        </button>

        {isScanning && <div className="progress-track"><div className="progress-fill" style={{ width:`${scanProgress}%` }}/></div>}

        {result && (
          <section className={`result-card ${result.safe ? 'safe' : 'unsafe'}`} ref={resultRef}>
            <div className="result-verdict">
              <div className={`verdict-badge ${result.safe ? 'safe' : 'unsafe'}`}>{result.safe ? '✓' : '✗'}</div>
              <div className="verdict-text">
                <h2 className="verdict-title">{result.safe ? 'Safe to Consume' : 'Not Safe — Allergens Found'}</h2>
                <p className="verdict-sub">
                  {result.safe
                    ? `Checked ${result.totalChecked} potential allergens — none detected`
                    : `${result.foundAllergens.length} allergen${result.foundAllergens.length > 1 ? 's' : ''} found`}
                </p>
              </div>
            </div>

            {!result.safe && result.foundAllergens.length > 0 && (
              <div className="allergen-tags">
                <p className="tags-label">⚠ Detected allergens:</p>
                <div className="tags-row">
                  {result.foundAllergens.map(a => (
                    <span key={a} className="allergen-tag">
                      {ALL_ALLERGIES.find(al => al.id === a)?.emoji || '⚠'} {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.extractedText && (
              <div className="extracted-section">
                <div className="extracted-header">
                  <span className="extracted-title">Extracted Ingredient Text</span>
                  {result.confidence && <span className="confidence-badge">OCR: {Math.round(result.confidence)}% confidence</span>}
                </div>
                <div className="extracted-text">{renderHighlightedText(result.extractedText, result.highlights)}</div>
                {result.highlights?.length > 0 && (
                  <p className="highlight-legend"><mark className="highlight">highlighted text</mark> = detected allergen</p>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="footer">
        <p>AllergyLens — Always double-check with medical professionals. Not a substitute for medical advice.</p>
      </footer>
    </div>
  );
}