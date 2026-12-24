import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
  });

  return (
    <div style={{ maxWidth: '520px', margin: '0 auto' }}>
      <div
        style={{
          background: '#fff',
          border: '1px solid #D7DEE6',
          borderRadius: 7,
          padding: 22,
          textAlign: 'center',
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: '#EEF2F6',
            margin: '0 auto 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1B4D89',
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 3 }}>
          {user?.name}
        </div>
        <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 5 }}>
          {user?.email}
        </div>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '2px 9px',
          borderRadius: 11,
          background: '#E3E9F0',
          color: '#3B5066',
          fontSize: 11,
          fontWeight: 700,
          textTransform: 'uppercase',
        }}>
          {user?.role}
        </span>
      </div>

      <form noValidate>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#2B2F33' }}>
            Full name
          </label>
          <input
            type="text"
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#2B2F33' }}>
            Email
          </label>
          <input
            type="email"
            className="form-control"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#2B2F33' }}>
            Change password
          </label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <div style={{ fontSize: 11, color: '#6B7280', marginTop: 3 }}>
            Leave blank to keep current password.
          </div>
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 11, marginTop: 10 }}>
          Save
        </button>
      </form>

      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <button
          onClick={() => {}}
          className="btn btn-ghost"
          style={{ textDecoration: 'none' }}
        >
          Sign out
        </button>
      </div>
    </div>
  );
};

export default Profile;
