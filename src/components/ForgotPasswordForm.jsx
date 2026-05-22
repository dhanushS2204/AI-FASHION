import React, { useState } from 'react';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordForm({ setMode }) {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    let valid = true;

    if (!email) {
      newErrors.email = 'Email is required';
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      console.log('Sending reset link to:', email);
      alert(`Reset link requested for: ${email}`);
    }
  };

  return (
    <div className="right-content">
      {/* Top Back to Login Button */}
      <button
        type="button"
        className="back-link"
        onClick={() => setMode('login')}
      >
        <ArrowLeft />
        Back to Login
      </button>

      <h1 className="form-title">Forgot Password?</h1>
      <p className="form-subtitle">
        No worries! Enter your email address and we'll send you a link to reset your password.
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {/* Email Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="forgot-email-input">
            Email Address
          </label>
          <div className={`input-wrapper ${errors.email ? 'input-error' : ''}`}>
            <Mail className="input-icon-left" />
            <input
              id="forgot-email-input"
              type="email"
              className="input-field"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: null });
              }}
            />
          </div>
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Send Reset Link
        </button>
      </form>

      {/* Footer link to login */}
      <div className="form-footer" style={{ marginTop: '32px' }}>
        Remember your password?{' '}
        <a
          href="#login"
          className="footer-link"
          onClick={(e) => {
            e.preventDefault();
            setMode('login');
          }}
        >
          Log in
        </a>
      </div>
    </div>
  );
}
