import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { environmentalFacts } from '../utils/environmentalFacts';
import './EnvironmentalFacts.css';

const EnvironmentalFacts = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [displayedFacts, setDisplayedFacts] = useState(environmentalFacts);

  const categories = [
    { value: 'all', label: 'Tümü', icon: '🌍' },
    { value: 'forests', label: 'Ormanlar', icon: '🌳' },
    { value: 'oceans', label: 'Okyanuslar', icon: '🌊' },
    { value: 'energy', label: 'Enerji', icon: '⚡' },
    { value: 'food', label: 'Gıda', icon: '🥬' },
    { value: 'transport', label: 'Ulaşım', icon: '🚴' },
    { value: 'recycling', label: 'Geri Dönüşüm', icon: '♻️' }
  ];

  useEffect(() => {
    if (selectedCategory === 'all') {
      setDisplayedFacts(environmentalFacts);
    } else {
      setDisplayedFacts(
        environmentalFacts.filter(fact => fact.category === selectedCategory)
      );
    }
  }, [selectedCategory]);

  const getImpactBadge = (impact) => {
    const badges = {
      high: { label: 'Yüksek Etki', color: '#10B981', icon: '🌟' },
      medium: { label: 'Orta Etki', color: '#F59E0B', icon: '⭐' },
      low: { label: 'Düşük Etki', color: '#6B7280', icon: '✨' }
    };
    return badges[impact] || badges.medium;
  };

  return (
    <div className="environmental-facts">
      <motion.div
        className="facts-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="facts-title cinzel">Çevre Bilgisi</h2>
        <p className="facts-subtitle">Gaia'nın hikayelerini keşfet</p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        className="category-filter"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {categories.map((category, index) => (
          <motion.button
            key={category.value}
            className={`category-btn ${selectedCategory === category.value ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.value)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="category-icon">{category.icon}</span>
            <span className="category-label">{category.label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Facts Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          className="facts-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {displayedFacts.map((fact, index) => {
            const impactBadge = getImpactBadge(fact.impact);
            
            return (
              <motion.div
                key={fact.id}
                className="fact-card glass"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: 'var(--shadow-xl)' }}
              >
                <div className="fact-header">
                  <div className="fact-icon">{fact.icon}</div>
                  <div
                    className="impact-badge"
                    style={{ background: `${impactBadge.color}20`, color: impactBadge.color }}
                  >
                    {impactBadge.icon} {impactBadge.label}
                  </div>
                </div>

                <h3 className="fact-title cinzel">{fact.title}</h3>
                <p className="fact-text">{fact.fact}</p>

                <div className="fact-footer">
                  <span className="fact-category">
                    {categories.find(c => c.value === fact.category)?.label || fact.category}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {displayedFacts.length === 0 && (
        <motion.div
          className="no-facts"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="no-facts-icon">🔍</div>
          <p className="no-facts-text">Bu kategoride henüz bilgi bulunmuyor.</p>
        </motion.div>
      )}

      {/* Info Footer */}
      <motion.div
        className="facts-footer glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="footer-icon">💡</div>
        <div className="footer-content">
          <h4 className="footer-title">Bilgi Gücü</h4>
          <p className="footer-text">
            Her gün bir çevre bilgisi öğrenmek, gezegeni koruma yolculuğunda önemli bir adımdır.
            Paylaş, öğren ve Gaia'nın sesini yay!
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default EnvironmentalFacts;
