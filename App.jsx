import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './hooks/useAuth';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import LoadingScreen from './components/LoadingScreen';
import './App.css';

function App() {
  const { user, userData, isAdmin, loading } = useAuth();
  const [showAdmin, setShowAdmin] = useState(false);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {showAdmin && isAdmin ? (
          <AdminPanel key="admin" onClose={() => setShowAdmin(false)} />
        ) : (
          <Dashboard 
            key="dashboard" 
            userData={userData} 
            isAdmin={isAdmin}
            onShowAdmin={() => setShowAdmin(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
