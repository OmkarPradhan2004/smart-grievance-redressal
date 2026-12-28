import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { CloseIcon, LockIcon } from '../components/Icons';
import PasswordInput from '../components/PasswordInput';

const SHOW_DEMO_ACCOUNTS = import.meta.env.DEV;

const Login = () => {
  const { login } = useAuth();
  const { authenticate } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const account = authenticate(email, password);
    if (!account) {
      setErrors({ form: 'Invalid email or password.' });
      return;
    }

    login(account, remember);
    showToast(`Signed in as ${account.name}.`, 'success');
    const target =
      account.role === 'OFFICER' ? '/officer/queue'
      : account.role === 'ADMIN' ? '/admin/overview'
      : '/citizen/dashboard';
    navigate(target, { replace: true });
  };

  const fillAccount = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
    setErrors({});
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      showToast('Enter a valid email address first.', 'error');
      return;
    }
    setShowReset(false);
    setResetEmail('');
    showToast('Password reset instructions are handled by email once the backend is connected.', 'info');
  };

  return (
    <div className="auth-page">
      <Link to="/" className="brand auth-brand">
        <span className="dot dot-primary" aria-hidden="true" />
        Smart Grievance Redressal
      </Link>

      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">
            <LockIcon />
          </div>
          <h1>Sign In</h1>
          <p>Enter your account credentials to continue</p>
        </div>

        {errors.form && (
          <div className="notice notice-danger" role="alert">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="login-email">
              Email <span className="req">*</span>
            </label>
            <input
              id="login-email"
              type="email"
              className="form-control"
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>

          <div className="form-row">
            <label htmlFor="login-password">
              Password <span className="req">*</span>
            </label>
            <PasswordInput
              id="login-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            {errors.password && <div className="error">{errors.password}</div>}
          </div>

          <div className="form-between">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <button type="button" className="link" onClick={() => setShowReset(true)}>
              Forgot password?
            </button>
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg">
            Sign in
          </button>
        </form>

        {SHOW_DEMO_ACCOUNTS && (
          <div className="demo-box">
            <div className="demo-box-row">
              <span>Local test accounts (password: password123)</span>
            </div>
            <div className="action-row">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => fillAccount('citizen@demo.local')}>
                Citizen
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => fillAccount('officer@demo.local')}>
                Officer (Roads)
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => fillAccount('admin@demo.local')}>
                Admin
              </button>
            </div>
          </div>
        )}

        <div className="auth-footer">
          <div>
            New citizen?{' '}
            <Link to="/register" className="link">
              Register an account
            </Link>
          </div>
          <div className="auth-note">
            Officer and administrator accounts are created by the administrator.
          </div>
        </div>
      </div>

      {showReset && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          onClick={() => setShowReset(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 id="reset-dialog-title">Reset password</h3>
              <button
                type="button"
                className="mobile-nav-close-btn"
                aria-label="Close dialog"
                onClick={() => setShowReset(false)}
              >
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={handleResetSubmit} noValidate>
              <div className="form-row">
                <label htmlFor="reset-email">Account email</label>
                <input
                  id="reset-email"
                  type="email"
                  className="form-control"
                  placeholder="name@email.com"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                />
              </div>
              <div className="action-row">
                <button type="submit" className="btn btn-primary btn-sm">
                  Send request
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowReset(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
