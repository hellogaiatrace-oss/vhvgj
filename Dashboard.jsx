import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth, db } from '../config/firebase';
import { signOut } from 'firebase/auth';
import { collection, query, where, getDocs, addDoc, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { calculateCarbonFootprint, getGaiaMessage, formatCarbonValue, getEmissionLevel } from '../utils/carbonCalculations';
import { getRandomFacts } from '../utils/environmentalFacts';
import ActivityTracker from './ActivityTracker';
import Statistics from './Statistics';
import EnvironmentalFacts from './EnvironmentalFacts';
import KidsModeSection from './KidsModeSection';
import './Dashboard.css';

const Dashboard = ({ userData, isAdmin, onShowAdmin }) => {
  const [activeTab, setActiveTab] = useState('tracker');
  const [activities, setActivities] = useState([]);
  const [totalCarbon, setTotalCarbon] = useState(0);
  const [gaiaMessage, setGaiaMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [showKidsMode, setShowKidsMode] = useState(false);

  useEffect(() => {
    loadUserActivities();
  }, []);

  useEffect(() => {
    if (totalCarbon >= 0) {
      setGaiaMessage(getGaiaMessage(totalCarbon, userData?.name || 'Gezgin'));
    }
  }, [totalCarbon, userData]);

  const loadUserActivities = async () => {
    try {
      const activitiesRef = collection(db, 'activities');
      const q = query(activitiesRef, where('userId', '==', auth.currentUser.uid));
      const querySnapshot = await getDocs(q);
      
      const loadedActivities = [];
      querySnapshot.forEach((doc) => {
        loadedActivities.push({ id: doc.id, ...doc.data() });
      });

      setActivities(loadedActivities);
      
      // Calculate total carbon
      const total = calculateCarbonFootprint(loadedActivities);
      setTotalCarbon(total);
    } catch (error) {
      console.error('Error loading activities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddActivity = async (activity) => {
    try {
      const activityData = {
        ...activity,
        userId: auth.currentUser.uid,
        userName: userData?.name || 'User',
        createdAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, 'activities'), activityData);
      
      const newActivity = { id: docRef.id, ...activityData };
      const updatedActivities = [...activities, newActivity];
      setActivities(updatedActivities);

      // Update total
      const newTotal = calculateCarbonFootprint(updatedActivities);
      setTotalCarbon(newTotal);

      // Update user document
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        totalCarbonFootprint: newTotal
      });

      return true;
    } catch (error) {
      console.error('Error adding activity:', error);
      return false;
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const emissionInfo = getEmissionLevel(totalCarbon);

  return (
    <div className="dashboard">
      {/* Header */}
      <motion.header 
        className="dashboard-header glass"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-content">
          <div className="header-left">
            <motion.div 
              className="header-logo"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              🌍
            </motion.div>
            <div>
              <h1 className="header-title cinzel">GaiaTrace</h1>
              <p className="header-subtitle">Hoş geldin, {userData?.name || 'Gezgin'}</p>
            </div>
          </div>

          <div className="header-right">
            {isAdmin && (
              <motion.button
                className="admin-btn"
                onClick={onShowAdmin}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ⚙️ Admin
              </motion.button>
            )}
            <motion.button
              className="logout-btn"
              onClick={handleLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🚪 Çıkış
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Gaia Message Card */}
      <motion.div
        className="gaia-message-card glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="gaia-avatar float">🌿</div>
        <div className="gaia-content">
          <h3 className="gaia-title cinzel">Gaia'nın Mesajı</h3>
          <p className="gaia-text">{gaiaMessage}</p>
        </div>
      </motion.div>

      {/* Carbon Stats */}
      <motion.div
        className="carbon-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="stat-card glass">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-label">Toplam Karbon İzi</div>
            <div className="stat-value">{formatCarbonValue(totalCarbon)}</div>
          </div>
        </div>

        <div className="stat-card glass" style={{ borderLeft: `4px solid ${emissionInfo.color}` }}>
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <div className="stat-label">Emisyon Seviyesi</div>
            <div className="stat-value" style={{ color: emissionInfo.color }}>
              {emissionInfo.label}
            </div>
          </div>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon">🌱</div>
          <div className="stat-content">
            <div className="stat-label">Toplam Aktivite</div>
            <div className="stat-value">{activities.length}</div>
          </div>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <motion.div
        className="dashboard-tabs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <button
          className={`tab-btn ${activeTab === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveTab('tracker')}
        >
          <span className="tab-icon">➕</span>
          <span>Aktivite Ekle</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          <span className="tab-icon">📈</span>
          <span>İstatistikler</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'facts' ? 'active' : ''}`}
          onClick={() => setActiveTab('facts')}
        >
          <span className="tab-icon">💡</span>
          <span>Çevre Bilgisi</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'kids' ? 'active' : ''}`}
          onClick={() => setActiveTab('kids')}
        >
          <span className="tab-icon">📚</span>
          <span>Çocuk Modu</span>
        </button>
      </motion.div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="dashboard-content"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'tracker' && (
            <ActivityTracker onAddActivity={handleAddActivity} />
          )}
          {activeTab === 'stats' && (
            <Statistics activities={activities} totalCarbon={totalCarbon} />
          )}
          {activeTab === 'facts' && (
            <EnvironmentalFacts />
          )}
          {activeTab === 'kids' && (
            <KidsModeSection />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
