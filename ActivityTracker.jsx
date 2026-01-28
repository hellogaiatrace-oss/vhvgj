import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { calculateCarbonFootprint } from '../utils/carbonCalculations';
import './ActivityTracker.css';

const ActivityTracker = ({ onAddActivity }) => {
  const [activityType, setActivityType] = useState('transport');
  const [formData, setFormData] = useState({
    category: 'car',
    value: '',
    description: ''
  });
  const [preview, setPreview] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const activityOptions = {
    transport: [
      { value: 'car', label: 'Araba 🚗', unit: 'km' },
      { value: 'bus', label: 'Otobüs 🚌', unit: 'km' },
      { value: 'train', label: 'Tren 🚆', unit: 'km' },
      { value: 'plane', label: 'Uçak ✈️', unit: 'km' },
      { value: 'bike', label: 'Bisiklet 🚴', unit: 'km' },
      { value: 'walk', label: 'Yürüyüş 🚶', unit: 'km' }
    ],
    energy: [
      { value: 'electricity', label: 'Elektrik 💡', unit: 'kWh' },
      { value: 'naturalGas', label: 'Doğalgaz 🔥', unit: 'm³' },
      { value: 'heating', label: 'Isınma 🌡️', unit: 'kWh' }
    ],
    food: [
      { value: 'meat', label: 'Et Yemeği 🥩', unit: 'öğün' },
      { value: 'vegetarian', label: 'Vejetaryen 🥗', unit: 'öğün' },
      { value: 'vegan', label: 'Vegan 🌱', unit: 'öğün' },
      { value: 'local', label: 'Yerel Gıda 🌾', unit: 'öğün' }
    ],
    waste: [
      { value: 'general', label: 'Genel Atık 🗑️', unit: 'kg' },
      { value: 'recycled', label: 'Geri Dönüşüm ♻️', unit: 'kg' },
      { value: 'compost', label: 'Kompost 🪴', unit: 'kg' }
    ]
  };

  const typeLabels = {
    transport: { label: 'Ulaşım', icon: '🚗' },
    energy: { label: 'Enerji', icon: '⚡' },
    food: { label: 'Gıda', icon: '🍽️' },
    waste: { label: 'Atık', icon: '♻️' }
  };

  const handleTypeChange = (type) => {
    setActivityType(type);
    setFormData({
      category: activityOptions[type][0].value,
      value: '',
      description: ''
    });
    setPreview(0);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);

    // Update preview
    if (name === 'value' || name === 'category') {
      const activity = {
        type: activityType,
        category: newFormData.category,
        value: parseFloat(newFormData.value) || 0
      };
      const carbon = calculateCarbonFootprint([activity]);
      setPreview(carbon);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.value || parseFloat(formData.value) <= 0) {
      return;
    }

    setSubmitting(true);

    const activity = {
      type: activityType,
      category: formData.category,
      value: parseFloat(formData.value),
      description: formData.description,
      carbon: preview,
      date: new Date().toISOString()
    };

    const success = await onAddActivity(activity);

    if (success) {
      setSuccess(true);
      setFormData({
        category: activityOptions[activityType][0].value,
        value: '',
        description: ''
      });
      setPreview(0);

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    }

    setSubmitting(false);
  };

  const currentOptions = activityOptions[activityType];
  const currentOption = currentOptions.find(opt => opt.value === formData.category);

  return (
    <div className="activity-tracker">
      <motion.div
        className="tracker-card glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="tracker-header">
          <h2 className="tracker-title cinzel">Yeni Aktivite Ekle</h2>
          <p className="tracker-subtitle">Günlük karbon ayak izini kaydet</p>
        </div>

        {/* Activity Type Selection */}
        <div className="type-selector">
          {Object.keys(activityOptions).map((type) => (
            <motion.button
              key={type}
              className={`type-btn ${activityType === type ? 'active' : ''}`}
              onClick={() => handleTypeChange(type)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="type-icon">{typeLabels[type].icon}</span>
              <span className="type-label">{typeLabels[type].label}</span>
            </motion.button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="tracker-form">
          {/* Category Selection */}
          <div className="form-group">
            <label htmlFor="category">Kategori</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="form-select"
            >
              {currentOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Value Input */}
          <div className="form-group">
            <label htmlFor="value">Miktar ({currentOption?.unit})</label>
            <input
              type="number"
              id="value"
              name="value"
              value={formData.value}
              onChange={handleInputChange}
              placeholder={`Örn: 10 ${currentOption?.unit}`}
              min="0"
              step="0.1"
              required
              className="form-input"
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Açıklama (isteğe bağlı)</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Bu aktivite hakkında notlar..."
              rows="3"
              className="form-textarea"
            />
          </div>

          {/* Carbon Preview */}
          {preview > 0 && (
            <motion.div
              className="carbon-preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="preview-icon">🌍</div>
              <div className="preview-content">
                <div className="preview-label">Tahmini Karbon Salımı</div>
                <div className="preview-value">
                  {preview >= 1 ? `${preview.toFixed(2)} kg CO₂` : `${(preview * 1000).toFixed(0)} g CO₂`}
                </div>
              </div>
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="submit-btn"
            disabled={submitting || !formData.value}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {submitting ? '💫 Kaydediliyor...' : success ? '✅ Kaydedildi!' : '➕ Aktivite Ekle'}
          </motion.button>
        </form>

        {/* Success Message */}
        {success && (
          <motion.div
            className="success-message"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            🎉 Aktivite başarıyla eklendi!
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ActivityTracker;
