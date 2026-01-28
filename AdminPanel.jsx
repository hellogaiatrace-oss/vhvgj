import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db } from '../config/firebase';
import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import './AdminPanel.css';

const AdminPanel = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [allActivities, setAllActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalActivities: 0,
    totalCarbon: 0
  });

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      // Load users
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const usersData = [];
      usersSnapshot.forEach((doc) => {
        usersData.push({ id: doc.id, ...doc.data() });
      });
      setUsers(usersData);

      // Load all activities
      const activitiesSnapshot = await getDocs(collection(db, 'activities'));
      const activitiesData = [];
      let totalCarbon = 0;
      activitiesSnapshot.forEach((doc) => {
        const activity = { id: doc.id, ...doc.data() };
        activitiesData.push(activity);
        totalCarbon += activity.carbon || 0;
      });
      setAllActivities(activitiesData);

      // Calculate stats
      setStats({
        totalUsers: usersData.length,
        totalActivities: activitiesData.length,
        totalCarbon: totalCarbon
      });

    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMakeAdmin = async (userId) => {
    try {
      await updateDoc(doc(db, 'users', userId), {
        role: 'admin'
      });
      await loadAdminData();
    } catch (error) {
      console.error('Error making admin:', error);
    }
  };

  const handleRemoveAdmin = async (userId) => {
    try {
      await updateDoc(doc(db, 'users', userId), {
        role: 'user'
      });
      await loadAdminData();
    } catch (error) {
      console.error('Error removing admin:', error);
    }
  };

  const handleDeleteActivity = async (activityId) => {
    if (window.confirm('Bu aktiviteyi silmek istediğinizden emin misiniz?')) {
      try {
        await deleteDoc(doc(db, 'activities', activityId));
        await loadAdminData();
      } catch (error) {
        console.error('Error deleting activity:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="admin-panel">
        <div className="admin-loading">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <motion.div
      className="admin-panel"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="admin-overlay" onClick={onClose}></div>

      <motion.div
        className="admin-container glass"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
      >
        {/* Header */}
        <div className="admin-header">
          <div>
            <h2 className="admin-title cinzel">Admin Paneli</h2>
            <p className="admin-subtitle">Sistem yönetimi ve istatistikler</p>
          </div>
          <button className="admin-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Stats Cards */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <div className="stat-icon">👥</div>
            <div>
              <div className="stat-label">Toplam Kullanıcı</div>
              <div className="stat-value">{stats.totalUsers}</div>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon">📊</div>
            <div>
              <div className="stat-label">Toplam Aktivite</div>
              <div className="stat-value">{stats.totalActivities}</div>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon">🌍</div>
            <div>
              <div className="stat-label">Toplam Karbon (kg)</div>
              <div className="stat-value">{stats.totalCarbon.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          <button
            className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Kullanıcılar ({users.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'activities' ? 'active' : ''}`}
            onClick={() => setActiveTab('activities')}
          >
            📊 Aktiviteler ({allActivities.length})
          </button>
        </div>

        {/* Content */}
        <div className="admin-content">
          {activeTab === 'users' && (
            <div className="users-list">
              {users.map((user) => (
                <motion.div
                  key={user.id}
                  className="user-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="user-avatar">
                    {user.name?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div className="user-info">
                    <div className="user-name">{user.name || 'İsimsiz'}</div>
                    <div className="user-email">{user.email}</div>
                    <div className="user-meta">
                      Karbon: {(user.totalCarbonFootprint || 0).toFixed(2)} kg
                    </div>
                  </div>
                  <div className="user-actions">
                    <span className={`user-role ${user.role === 'admin' ? 'admin' : 'user'}`}>
                      {user.role === 'admin' ? '👑 Admin' : '👤 User'}
                    </span>
                    {user.role === 'admin' ? (
                      <button
                        className="action-btn remove"
                        onClick={() => handleRemoveAdmin(user.id)}
                      >
                        Admin'liği Kaldır
                      </button>
                    ) : (
                      <button
                        className="action-btn add"
                        onClick={() => handleMakeAdmin(user.id)}
                      >
                        Admin Yap
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="activities-list">
              {allActivities.map((activity) => (
                <motion.div
                  key={activity.id}
                  className="activity-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="activity-type">
                    {activity.type === 'transport' && '🚗'}
                    {activity.type === 'energy' && '⚡'}
                    {activity.type === 'food' && '🍽️'}
                    {activity.type === 'waste' && '♻️'}
                  </div>
                  <div className="activity-details">
                    <div className="activity-user">{activity.userName || 'Unknown'}</div>
                    <div className="activity-info">
                      {activity.type} - {activity.category} - {activity.value}
                    </div>
                    {activity.description && (
                      <div className="activity-desc">{activity.description}</div>
                    )}
                  </div>
                  <div className="activity-carbon">
                    {(activity.carbon || 0).toFixed(2)} kg CO₂
                  </div>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteActivity(activity.id)}
                  >
                    🗑️
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdminPanel;
