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
    <div style={{ maxWidth: '420px', margin: '0 auto' }}>
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#2B2F33' }}>
            Email <span style={{ color: '#C0392B', marginLeft: '1px' }}>*</span>
          </label>
          <input
            type="email"
            className="form-control"
            placeholder="name@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <div style={{ fontSize: '11px', color: '#C0392B', marginTop: '4px' }}>{errors.email}</div>
          )}
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#2B2F33' }}>
            Password <span style={{ color: '#C0392B', marginLeft: '1px' }}>*</span>
          </label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && (
            <div style={{ fontSize: '11px', color: '#C0392B', marginTop: '4px' }}>{errors.password}</div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: '13px', height: '13px' }} /> Remember me
          </label>
          <Link to="#" className="link">
            Forgot password?
          </Link>
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '11px' }}>
          Sign in
        </button>
      </form>
      <div
        style={{
          marginTop: '14px',
          borderTop: '1px solid #D7DEE6',
          paddingTop: '12px',
          textAlign: 'center',
        }}
      >
        <span style={{ fontSize: '12px', color: '#6B7280' }}>New citizen?</span>{' '}
        <Link to="/register" className="link">
          Register
        </Link>{' '}
        <span style={{ fontSize: '11px', color: '#6B7280', margin: '0 8px' }}>|</span>
        <span style={{ fontSize: '11px', color: '#6B7280' }}>
          Officer and admin accounts are created by the administrator.
        </span>
      </div>
    </div>
  );
};

export default Login;
