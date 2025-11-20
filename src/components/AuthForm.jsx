import { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import './AuthForm.css';
const AuthForm = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    setErrors({});
    setMessage({ type: '', text: '' });
  }, [isSignUp]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    if (message.text) {
      setMessage({ type: '', text: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (isSignUp) {
      if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters long';
      } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
        newErrors.password = 'Password must contain uppercase, lowercase, and number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      let response;
      if (isSignUp) {
        response = await authAPI.signUp(formData.email, formData.password);
      } else {
        response = await authAPI.signIn(formData.email, formData.password);
      }

      if (response.success) {
        setMessage({
          type: 'success',
          text: isSignUp 
            ? 'Account created successfully! Redirecting...' 
            : 'Login successful! Redirecting...'
        });
        
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1500);
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.message || `Failed to ${isSignUp ? 'create account' : 'sign in'}. Please try again.`
      });
    } finally {
      setIsLoading(false);
    }
  };


  const toggleAuthMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({ email: '', password: '' });
    setErrors({});
    setMessage({ type: '', text: '' });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Authorization</h1>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
              autoComplete="email"
              aria-label="Email address"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span id="email-error" className="error-message" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <input
              type="password"
              id="password"
              name="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              aria-label="Password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />
            {errors.password && (
              <span id="password-error" className="error-message" role="alert">
                {errors.password}
              </span>
            )}
          </div>

          {/* Message Display */}
          {message.text && (
            <div className={`message ${message.type}`} role="alert">
              {message.text}
            </div>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={isLoading}
            aria-label={isSignUp ? 'Sign up' : 'Sign in'}
          >
            {isLoading ? 'Please wait...' : (isSignUp ? 'SIGN UP' : 'SIGN IN')}
          </button>
        </form>

        <div className="auth-footer">
          <span className="auth-footer-text">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          </span>
          <button
            type="button"
            onClick={toggleAuthMode}
            className="auth-link"
            disabled={isLoading}
            aria-label={isSignUp ? 'Switch to sign in' : 'Switch to sign up'}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;

