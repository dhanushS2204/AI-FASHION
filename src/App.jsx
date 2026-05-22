import React, { useState, useEffect } from 'react';
import LeftPanel from './components/LeftPanel';
import LoginForm from './components/LoginForm';
import SignUpForm from './components/SignUpForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import AdminDashboard from './components/admin/AdminDashboard';
import './App.css';

export default function App() {
  const [mode, setMode] = useState('login'); // 'login', 'signup', 'forgot'
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setIsCheckingAuth(false);
        setIsAdmin(false);
        return;
      }

      try {
        const response = await fetch('/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Token validation failed');
        }

        try {
          await response.json();
        } catch {
          // Ignore non-JSON response, just verify auth status
        }

        setIsAdmin(true);
        setAuthError(null);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('authToken');
        setIsAdmin(false);
        setAuthError('Session expired. Please log in again.');
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    let title = 'AI Fashion & Styling';
    let description = 'Discover your AI-powered style with AI Fashion & Styling.';

    if (mode === 'login') {
      title = 'Log In | AI Fashion & Styling';
      description = 'Log in to your account and access your personal AI stylist for every occasion.';
    } else if (mode === 'signup') {
      title = 'Sign Up | AI Fashion & Styling';
      description = 'Create your account and discover your AI-powered style today.';
    } else if (mode === 'forgot') {
      title = 'Forgot Password | AI Fashion & Styling';
      description = 'Recover your password and reset your account details.';
    }

    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;
  }, [mode]);

  if (isCheckingAuth) {
    return <div className="loading-screen">Checking authentication…</div>;
  }

  if (isAdmin) {
    return (
      <AdminDashboard
        onLogout={() => {
          localStorage.removeItem('authToken');
          setIsAdmin(false);
          setMode('login');
          setAuthError(null);
        }}
      />
    );
  }

  return (
    <div className="auth-container">
      <LeftPanel mode={mode} />
      <div className="right-panel">
        {authError && (
          <div className="error-banner" style={{
            backgroundColor: '#fee',
            color: '#c00',
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '16px',
            fontSize: '14px',
            border: '1px solid #fcc'
          }}>
            {authError}
          </div>
        )}
        {mode === 'login' && (
          <LoginForm 
            setMode={setMode} 
            setIsAdmin={setIsAdmin}
            onLoginSuccess={() => setAuthError(null)}
          />
        )}
        {mode === 'signup' && <SignUpForm setMode={setMode} />}
        {mode === 'forgot' && <ForgotPasswordForm setMode={setMode} />}
      </div>
    </div>
  );
}
