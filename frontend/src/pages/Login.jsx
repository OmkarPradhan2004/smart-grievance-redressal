import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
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
      navigate('/citizen/dashboard');
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e3e9f0 100%)',
        padding: '20px',
        boxSizing: 'border-box',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          padding: '32px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: 48, height: 48, borderRadius: '12px', background: '#1B4D89',
            margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 16px rgba(27, 77, 137, 0.3)',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fff' }}>
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1B4D89', margin: 0 }}>Welcome back</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 8 }}>
            Sign in to track your complaints
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 6, color: '#2B2F33' }}>
              Email <span style={{ color: '#C0392B', marginLeft: 2 }}>*</span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                className="form-control glass-input"
                placeholder="name@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && (
              <div style={{ fontSize: 11, color: '#C0392B', marginTop: 4, background: '#fdecea', padding: 6, borderRadius: 6 }}>{errors.email}</div>
            )}
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 6, color: '#2B2F33' }}>
              Password <span style={{ color: '#C0392B', marginLeft: 2 }}>*</span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-control glass-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {errors.password && (
              <div style={{ fontSize: 11, color: '#C0392B', marginTop: 4, background: '#fdecea', padding: 6, borderRadius: 6 }}>{errors.password}</div>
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
            borderTop: '1px solid #D7DEE6',
            paddingTop: 16,
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: 13, color: '#6B7280' }}>New citizen?</span>{' '}
          <Link to="/register" className="link" style={{ fontWeight: 700, color: '#1B4D89' }}>
            Register
          </Link>{' '}
          <span style={{ fontSize: 11, color: '#94A3B8', margin: '0 8px' }}>|</span>
          <span style={{ fontSize: 11, color: '#94A3B8' }}>
            Officer and admin accounts are created by the administrator.
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
