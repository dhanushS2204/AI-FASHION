import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginForm({ setMode, setIsAdmin, onLoginSuccess }) {
  const isDev = import.meta.env.DEV;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    let valid = true;

    if (!email) {
      newErrors.email = 'Email is required';
      valid = false;
    }
    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        // Handle cases where the server returns an empty or non-JSON response
      }

      if (!response.ok) {
        throw new Error(data?.message || `Login failed (${response.status})`);
      }

      if (!data || !data.token) {
        throw new Error('Login failed: invalid server response');
      }

      localStorage.setItem('authToken', data.token);
      if (typeof setIsAdmin === 'function') {
        setIsAdmin(true);
      }
      if (typeof onLoginSuccess === 'function') {
        onLoginSuccess();
      }
    } catch (error) {
      setErrors({ ...newErrors, form: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="right-content">
      <h1 className="form-title">Welcome Back!</h1>
      <p className="form-subtitle">Log in to continue to AI Fashion & Styling</p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {errors.form && <div className="error-text" style={{ marginBottom: '12px' }}>{errors.form}</div>}
        {/* Email Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="email-input">
            Email Address
          </label>
          <div className={`input-wrapper ${errors.email ? 'input-error' : ''}`}>
            <Mail className="input-icon-left" />
            <input
              id="email-input"
              type="email"
              className="input-field"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: null });
              }}
            />
          </div>
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Password Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="password-input">
            Password
          </label>
          <div className={`input-wrapper ${errors.password ? 'input-error' : ''}`}>
            <Lock className="input-icon-left" />
            <input
              id="password-input"
              type={showPassword ? 'text' : 'password'}
              className="input-field"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: null });
              }}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="form-options-row">
          <label className="checkbox-label" htmlFor="remember-me">
            <input
              id="remember-me"
              type="checkbox"
              className="checkbox-input"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <a
            href="#forgot-password"
            className="forgot-link"
            onClick={(e) => {
              e.preventDefault();
              setMode('forgot');
            }}
          >
            Forgot Password?
          </a>
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Logging in…' : 'Log In'}
        </button>
      </form>

      {/* Divider */}
      <div className="divider-row">or continue with</div>

      {/* Social Logins */}
      <div className="social-buttons-row">
        <button type="button" className="social-btn" onClick={() => alert('Google authentication')}>
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google
        </button>
        <button type="button" className="social-btn" onClick={() => alert('Apple authentication')}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.7-1.16 1.84-1.01 2.96 1.1.09 2.23-.57 2.94-1.39" />
          </svg>
          Apple
        </button>
      </div>

      {isDev && (
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <button
            type="button"
            onClick={() => {
              localStorage.setItem('authToken', 'admin-secret-token');
              if (typeof setIsAdmin === 'function') setIsAdmin(true);
              if (typeof onLoginSuccess === 'function') onLoginSuccess();
            }}
            style={{
              padding: '10px 18px', borderRadius: 12, border: '1px solid #e2e8f0',
              background: '#ffffff', color: '#1f2937', cursor: 'pointer', fontSize: 13,
              width: '100%', maxWidth: 260,
            }}
          >
            Preview Dashboard
          </button>
        </div>
      )}

      {/* Footer link to sign up */}
      <div className="form-footer">
        Don't have an account?{' '}
        <a
          href="#signup"
          className="footer-link"
          onClick={(e) => {
            e.preventDefault();
            setMode('signup');
          }}
        >
          Sign up
        </a>
      </div>
    </div>
  );
}

