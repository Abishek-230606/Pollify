import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PollProvider } from './context/PollContext';
import { Toaster } from 'sonner';
import AuthLayout from './pages/AuthLayout';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Dashboard from './pages/Dashboard';
import PollDetail from './pages/PollDetail';

// Protected Route Component (Redirects to /login if user is not authenticated)
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Public Route Component (Redirects to / if user is already authenticated)
function PublicRoute({ children }) {
  const { currentUser } = useAuth();
  if (currentUser) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppContent() {
  return (
    <div className="min-h-screen bg-lightBg">
      <Routes>
        {/* Dashboard route - protected */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Poll detail route - protected */}
        <Route 
          path="/poll/:id" 
          element={
            <ProtectedRoute>
              <PollDetail />
            </ProtectedRoute>
          } 
        />
        
        {/* Nested Layout route for authentication (Login and Register) */}
        <Route 
          element={
            <PublicRoute>
              <AuthLayout />
            </PublicRoute>
          }
        >
          {/* Child route forms rendered inside the parent AuthLayout */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<RegisterForm />} />
        </Route>

        {/* Fallback route redirects to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PollProvider>
        <Toaster position="top-right" richColors />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </PollProvider>
    </AuthProvider>
  );
}
