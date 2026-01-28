import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { kidsStories } from '../utils/kidsStories';
import './KidsModeSection.css';

const KidsModeSection = () => {
  const [selectedStory, setSelectedStory] = useState(null);
  const [ageFilter, setAgeFilter] = useState('all');

  const ageGroups = [
    { value: 'all', label: 'Tüm Yaşlar', icon: '👨‍👩‍👧‍👦' },
    { value: '4-7', label: '4-7 Yaş', icon: '🧒' },
    { value: '4-8', label: '4-8 Yaş', icon: '👧' },
    { value: '5-9', label: '5-9 Yaş', icon: '🧑' },
    { value: '6-10', label: '6-10 Yaş', icon: '👦' }
  ];

  const filteredStories = ageFilter === 'all' 
    ? kidsStories 
    : kidsStories.filter(story => story.ageGroup === ageFilter);

  const handleStoryClick = (story) => {
    setSelectedStory(story);
  };

  const handleCloseStory = () => {
    setSelectedStory(null);
  };

  return (
    <div className="kids-mode-section">
      <motion.div
        className="kids-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="kids-title cinzel">Çocuk Modu 📚</h2>
        <p className="kids-subtitle">Gaia'nın hikayeleri küçük gezginler için</p>
      </motion.div>

      {/* Age Filter */}
      <motion.div
        className="age-filter"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {ageGroups.map((group, index) => (
          <motion.button
            key={group.value}
            className={`age-btn ${ageFilter === group.value ? 'active' : ''}`}
            onClick={() => setAgeFilter(group.value)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="age-icon">{group.icon}</span>
            <span className="age-label">{group.label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Stories Grid */}
      <motion.div
        className="stories-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {filteredStories.map((story, index) => (
          <motion.div
            key={story.id}
            className="story-card glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ y: -8, boxShadow: 'var(--shadow-xl)' }}
            onClick={() => handleStoryClick(story)}
          >
            <div className="story-illustration">{story.illustration}</div>
            <div className="story-info">
              <h3 className="story-card-title cinzel">{story.title}</h3>
              <p className="story-subtitle">{story.subtitle}</p>
              <div className="story-meta">
                <span className="story-age">👶 {story.ageGroup}</span>
                <span className="story-time">⏱️ {story.readTime}</span>
              </div>
            </div>
            <button className="read-btn">
              📖 Oku
            </button>
          </motion.div>
        ))}
      </motion.div>

      {filteredStories.length === 0 && (
        <motion.div
          className="no-stories"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="no-stories-icon">📚</div>
          <p className="no-stories-text">Bu yaş grubu için henüz hikaye bulunmuyor.</p>
        </motion.div>
      )}

      {/* Info Banner */}
      <motion.div
        className="kids-info glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="info-icon">🌟</div>
        <div className="info-content">
          <h4 className="info-title">Gaia'nın Hikayeleri</h4>
          <p className="info-text">
            Bu hikayeler, çocukların doğayı sevmesini ve çevreyi korumanın önemini anlamasını sağlamak için özenle hazırlanmıştır.
            Her hikaye, Toprak Ana Gaia'nın bilgeliğini taşır.
          </p>
        </div>
      </motion.div>

      {/* Story Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            className="story-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseStory}
          >
            <motion.div
              className="story-modal glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={handleCloseStory}>
                ✕
              </button>

              <div className="modal-header">
                <div className="modal-illustration">{selectedStory.illustration}</div>
                <h2 className="modal-title cinzel">{selectedStory.title}</h2>
                <p className="modal-subtitle">{selectedStory.subtitle}</p>
                <div className="modal-meta">
                  <span>👶 {selectedStory.ageGroup}</span>
                  <span>⏱️ {selectedStory.readTime}</span>
                </div>
              </div>

              <div className="modal-content">
                <div className="story-text">
                  {selectedStory.content.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="story-moral">
                  <div className="moral-icon">💡</div>
                  <div>
                    <h4 className="moral-title">Hikayenin Mesajı</h4>
                    <p className="moral-text">{selectedStory.moral}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default KidsModeSection;
