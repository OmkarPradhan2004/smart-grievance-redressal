import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.name) newErrors.name = 'Full name is required.';
    if (!form.email) newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email.';
    if (!form.password) newErrors.password = 'Password is required.';
    else if (form.password.length < 8) newErrors.password = 'At least 8 characters.';
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      login('CITIZEN', form.name, form.email);
      navigate('/citizen/dashboard');
    }
  };

  return (
    <div style={{ maxWidth: '440px', margin: '0 auto' }}>
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#2B2F33' }}>
            Full Name <span style={{ color: '#C0392B', marginLeft: '1px' }}>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Ramesh Kumar"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#2B2F33' }}>
            Email <span style={{ color: '#C0392B', marginLeft: '1px' }}>*</span>
          </label>
          <input
            type="email"
            className="form-control"
            placeholder="ramesh@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#2B2F33' }}>
            Password <span style={{ color: '#C0392B', marginLeft: '1px' }}>*</span>
          </label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '3px' }}>At least 8 characters.</div>
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#2B2F33' }}>
            Confirm Password <span style={{ color: '#C0392B', marginLeft: '1px' }}>*</span>
          </label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
          />
        </div>
        {Object.values(errors).some((e) => e) && (
          <div style={{ color: '#C0392B', fontSize: '11px', marginBottom: '10px' }}>
            {Object.values(errors).filter(Boolean).join(' ')}
          </div>
        )}
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '11px' }}>
          Create account
        </button>
      </form>
      <div style={{ marginTop: '14px', textAlign: 'center', fontSize: '12px', color: '#6B7280' }}>
        Already registered? <Link to="/login" className="link">Sign in</Link>
      </div>
      <div style={{ marginTop: '10px', fontSize: '11px', color: '#6B7280' }}>
        Role assigned: Citizen. Officer and admin accounts are created by the administrator only.
      </div>
    </div>
  );
};

export default Register;
