import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: null, password: null });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = { email: null, password: null };
    let valid = true;

    if (!email) {
      newErrors.email = 'Email is required.';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email.';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required.';
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      login('CITIZEN', 'Ramesh Kumar', email);
    }
  };

  return (
    <div className="auth-page">
      <Link to="/" className="brand auth-brand">
        <div className="dot"></div>
        Smart Grievance Redressal
      </Link>
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: 48, height: 48, borderRadius: '12px', background: 'var(--primary)',
            margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fff' }}>
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)', margin: 0 }}>Welcome back</h1>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 8 }}>
            Sign in to track your complaints
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label>Email <span className="req">*</span></label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                className="form-control"
                placeholder="name@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && (
              <div className="error show">{errors.email}</div>
            )}
          </div>
          <div className="form-row">
            <label>Password <span className="req">*</span></label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {errors.password && (
              <div className="error show">{errors.password}</div>
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
              <input type="checkbox" style={{ width: '14px', height: '14px' }} /> Remember me
            </label>
            <Link to="#" className="link" style={{ fontSize: 13, fontWeight: 600 }}>
              Forgot password?
            </Link>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 12, fontSize: 14, fontWeight: 700 }}>
            Sign in
          </button>
        </form>

        <div
          style={{
            marginTop: 20,
            borderTop: '1px solid var(--border)',
            paddingTop: 16,
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>New citizen?</span>{' '}
          <Link to="/register" className="link" style={{ fontWeight: 700, color: 'var(--primary)' }}>
            Register
          </Link>{' '}
          <span style={{ fontSize: 11, color: 'var(--muted)', margin: '0 8px' }}>|</span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>
            Officer and admin accounts are created by the administrator.
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
