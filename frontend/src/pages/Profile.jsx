import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { LogOutIcon, UserIcon } from '../components/Icons';
import PasswordInput from '../components/PasswordInput';

const Profile = () => {
  const { user, logout, updateSessionUser } = useAuth();
  const { getDepartmentById, updateUserRecord } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const department = user?.departmentId ? getDepartmentById(user.departmentId) : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.password && form.password.length < 8) {
      nextErrors.password = 'New password must be at least 8 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = updateUserRecord(user.id, form);
    if (result.error) {
      setErrors({ email: result.error });
      return;
    }

    updateSessionUser({ name: form.name.trim(), email: form.email.trim().toLowerCase() });
    setForm((prev) => ({ ...prev, password: '' }));
    showToast('Profile saved.', 'success');
  };

  const handleSignOut = () => {
    navigate('/login', { replace: true });
    logout();
  };

  return (
    <div className="page single">
      <div className="page-header">
        <h1 className="page-title">Account Profile</h1>
      </div>

      <div className="panel">
        <div className="profile-header">
          <div className="profile-avatar">
            <UserIcon size={24} />
          </div>
          <div className="profile-identity">
            <h2 className="profile-name">{user?.name}</h2>
            <div className="profile-email">{user?.email}</div>
            <div className="action-row">
              <span className="badge badge-submitted">{user?.role}</span>
              {department && <span className="tag">{department.name}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="section-block">
        <div className="panel">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label htmlFor="profile-name">Full name</label>
              <input
                id="profile-name"
                type="text"
                className="form-control"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <div className="error">{errors.name}</div>}
            </div>

            <div className="form-row">
              <label htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                className="form-control"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>

            <div className="form-row">
              <label htmlFor="profile-password">Change password</label>
              <PasswordInput
                id="profile-password"
                placeholder="Enter new password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                autoComplete="new-password"
              />
              <div className="hint">Leave blank to keep your current password.</div>
              {errors.password && <div className="error">{errors.password}</div>}
            </div>

            <div className="action-row">
              <button type="submit" className="btn btn-primary btn-block">
                Save changes
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="section-block">
        <button type="button" onClick={handleSignOut} className="btn btn-ghost btn-block">
          <LogOutIcon />
          Sign out
        </button>
      </div>
    </div>
  );
};

export default Profile;
