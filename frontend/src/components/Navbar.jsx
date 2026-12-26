import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18"></path>
    <path d="M6 6l12 12"></path>
  </svg>
);

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
  };

  const roleLinks = {
    CITIZEN: [
      { path: '/citizen/dashboard', label: 'Dashboard' },
      { path: '/citizen/complaints/new', label: 'New Complaint' },
    ],
    OFFICER: [
      { path: '/officer/queue', label: 'Department Queue' },
    ],
    ADMIN: [
      { path: '/admin/overview', label: 'Overview' },
      { path: '/admin/complaints', label: 'All Complaints' },
      { path: '/admin/escalations', label: 'Escalations' },
      { path: '/admin/departments', label: 'Departments & Categories' },
    ],
  };

  const links = roleLinks[user?.role] || [];

  return (
    <>
      <nav className="navbar navbar-auth">
        <div className="brand">
          <div className="dot"></div>
          Smart Grievance Redressal
        </div>
        <div className="nav-right">
          {links.map((link) => (
            <Link key={link.path} to={link.path} className="nav-item">
              {link.label}
            </Link>
          ))}
          <Link to="/profile" className="nav-item">
            Profile
          </Link>
          <button
            onClick={handleLogout}
            className="nav-item"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', padding: 0, font: 'inherit' }}
          >
            Sign out
          </button>
          <span className="user-chip">
            {user?.name} &middot; <b>{user?.role}</b>
          </span>
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            ≡
          </button>
        </div>
      </nav>

      <div className={`mobile-nav-overlay ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)} />
      <nav className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-nav-close">
          <div style={{ fontWeight: 700, fontSize: 14, color: '#2B2F33' }}>Menu</div>
          <button
            onClick={() => setMobileOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#6B7280' }}
          >
          <CloseIcon />
          </button>
        </div>
        <ul>
          {links.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={mobileOpen ? '' : ''}
                style={{ textDecoration: 'none', display: 'block', width: '100%' }}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/profile"
              onClick={() => setMobileOpen(false)}
              style={{ textDecoration: 'none', display: 'block', width: '100%' }}
            >
              Profile
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              style={{
                background: 'none', border: 'none', cursor: 'pointer', fontSize: 14,
                fontWeight: 500, width: '100%', textAlign: 'left', color: '#6B7280',
                display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
              }}
            >
              Sign out
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
