import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import './Statistics.css';

const Statistics = ({ activities, totalCarbon }) => {
  const stats = useMemo(() => {
    const typeGroups = {
      transport: { total: 0, count: 0, label: 'Ulaşım', icon: '🚗', color: '#4A7C59' },
      energy: { total: 0, count: 0, label: 'Enerji', icon: '⚡', color: '#D4AF37' },
      food: { total: 0, count: 0, label: 'Gıda', icon: '🍽️', color: '#8B7355' },
      waste: { total: 0, count: 0, label: 'Atık', icon: '♻️', color: '#7FA99B' }
    };

    activities.forEach(activity => {
      if (typeGroups[activity.type]) {
        typeGroups[activity.type].total += activity.carbon || 0;
        typeGroups[activity.type].count += 1;
      }
    });

    return typeGroups;
  }, [activities]);

  const barData = Object.entries(stats).map(([key, data]) => ({
    name: data.label,
    karbon: parseFloat(data.total.toFixed(2)),
    icon: data.icon
  }));

  const pieData = Object.entries(stats)
    .filter(([, data]) => data.total > 0)
    .map(([key, data]) => ({
      name: data.label,
      value: parseFloat(data.total.toFixed(2)),
      color: data.color
    }));

  const recentActivities = activities
    .sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt))
    .slice(0, 10);

  const typeIcons = {
    transport: '🚗',
    energy: '⚡',
    food: '🍽️',
    waste: '♻️'
  };

  if (activities.length === 0) {
    return (
      <motion.div
        className="empty-stats glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="empty-icon">📊</div>
        <h3 className="empty-title">Henüz aktivite yok</h3>
        <p className="empty-text">
          İstatistiklerinizi görmek için aktivite eklemeye başlayın!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="statistics">
      {/* Overview Cards */}
      <div className="stats-grid">
        {Object.entries(stats).map(([key, data], index) => (
          <motion.div
            key={key}
            className="stat-card glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stat-card-icon" style={{ background: `${data.color}20` }}>
              <span style={{ color: data.color }}>{data.icon}</span>
            </div>
            <div className="stat-card-content">
              <div className="stat-card-label">{data.label}</div>
              <div className="stat-card-value">{data.total.toFixed(2)} kg</div>
              <div className="stat-card-count">{data.count} aktivite</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {/* Bar Chart */}
        <motion.div
          className="chart-card glass"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="chart-title cinzel">Kategori Bazında Karbon Salımı</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip
                contentStyle={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid var(--gaia-light)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="karbon" fill="var(--gaia-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        {pieData.length > 0 && (
          <motion.div
            className="chart-card glass"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="chart-title cinzel">Dağılım</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </div>

      {/* Recent Activities */}
      <motion.div
        className="recent-activities glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="section-title cinzel">Son Aktiviteler</h3>
        <div className="activities-list">
          {recentActivities.map((activity, index) => (
            <motion.div
              key={activity.id || index}
              className="activity-item"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.05 }}
            >
              <div className="activity-icon">{typeIcons[activity.type]}</div>
              <div className="activity-details">
                <div className="activity-name">
                  {activity.type === 'transport' && 'Ulaşım'}
                  {activity.type === 'energy' && 'Enerji'}
                  {activity.type === 'food' && 'Gıda'}
                  {activity.type === 'waste' && 'Atık'}
                  {activity.description && ` - ${activity.description}`}
                </div>
                <div className="activity-meta">
                  {activity.value} {activity.type === 'transport' ? 'km' : 
                   activity.type === 'energy' ? 'kWh' : 
                   activity.type === 'food' ? 'öğün' : 'kg'}
                  {' • '}
                  {new Date(activity.date || activity.createdAt).toLocaleDateString('tr-TR')}
                </div>
              </div>
              <div className="activity-carbon">
                {activity.carbon?.toFixed(2)} kg CO₂
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Statistics;
