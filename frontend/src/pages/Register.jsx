import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { UserPlusIcon } from '../components/Icons';
import PasswordInput from '../components/PasswordInput';

const Register = () => {
  const { login } = useAuth();
  const { registerCitizen } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.password) {
      nextErrors.password = 'Password is required.';
    } else if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = registerCitizen(form);
    if (result.error) {
      setErrors({ email: result.error });
      return;
    }

    login(result.user, true);
    showToast('Citizen account created.', 'success');
    navigate('/citizen/dashboard', { replace: true });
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
            <UserPlusIcon />
          </div>
          <h1>Citizen Registration</h1>
          <p>Create an account to submit and follow complaints</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="reg-name">
              Full name <span className="req">*</span>
            </label>
            <input
              id="reg-name"
              type="text"
              className="form-control"
              placeholder="e.g. Meera Behera"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              autoComplete="name"
            />
            {errors.name && <div className="error">{errors.name}</div>}
          </div>

          <div className="form-row">
            <label htmlFor="reg-email">
              Email <span className="req">*</span>
            </label>
            <input
              id="reg-email"
              type="email"
              className="form-control"
              placeholder="name@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="email"
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>

          <div className="form-row">
            <label htmlFor="reg-password">
              Password <span className="req">*</span>
            </label>
            <PasswordInput
              id="reg-password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              autoComplete="new-password"
            />
            <div className="hint">At least 8 characters.</div>
            {errors.password && <div className="error">{errors.password}</div>}
          </div>

          <div className="form-row">
            <label htmlFor="reg-confirm">
              Confirm password <span className="req">*</span>
            </label>
            <PasswordInput
              id="reg-confirm"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              autoComplete="new-password"
            />
            {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg">
            Create account
          </button>
        </form>

        <div className="auth-footer">
          <div>
            Already registered?{' '}
            <Link to="/login" className="link">
              Sign in
            </Link>
          </div>
          <div className="auth-note">
            Assigned role: Citizen. Officer and administrator accounts are issued by the administrator only.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
