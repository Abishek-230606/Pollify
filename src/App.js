import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'sonner';
import Login from './pages/Login';
import Register from './pages/Register';

function AppContent() {
  const [view, setView] = useState('login');
  const { currentUser, logout } = useAuth();

  // Redirect based on current logged in user state
  useEffect(() => {
    if (currentUser) {
      if (view === 'login' || view === 'register') {
        setView('dashboard');
      }
    } else {
      if (view !== 'login' && view !== 'register') {
        setView('login');
      }
    }
  }, [currentUser, view]);

  return (
    <div className="min-h-screen bg-lightBg">
      {view === 'login' && <Login setView={setView} />}
      {view === 'register' && <Register setView={setView} />}
      
      {view === 'dashboard' && (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-white">
          <div className="max-w-md w-full bg-lightBg p-8 rounded-xl border border-gray-200 shadow-sm">
            <h1 className="text-3xl font-bold text-charcoal mb-4">Dashboard </h1>
            <p className="text-muted mb-6">
              Welcome, <span className="font-semibold text-charcoal">{currentUser?.fullName}</span>!<br />
              Your email is <span className="font-mono text-primary">{currentUser?.email}</span>.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={logout}
                className="w-full border border-gray-300 bg-white hover:bg-gray-50 text-muted py-3 rounded-lg font-medium transition duration-150"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" richColors />
      <AppContent />
    </AuthProvider>
  );
}
