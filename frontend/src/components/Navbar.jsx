import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CloseIcon, MenuIcon } from './Icons';

const ROLE_LINKS = {
  CITIZEN: [
    { path: '/citizen/dashboard', label: 'Dashboard', end: true },
    { path: '/citizen/complaints', label: 'My Complaints', end: true },
    { path: '/citizen/complaints/new', label: 'New Complaint', end: true },
  ],
  OFFICER: [
    { path: '/officer/queue', label: 'Department Queue', end: false },
  ],
  ADMIN: [
    { path: '/admin/overview', label: 'Overview', end: true },
    { path: '/admin/complaints', label: 'All Complaints', end: false },
    { path: '/admin/escalations', label: 'Escalations', end: true },
    { path: '/admin/departments', label: 'Departments & Categories', end: true },
  ],
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = ROLE_LINKS[user?.role] || [];
  const homePath =
    user?.role === 'OFFICER' ? '/officer/queue'
    : user?.role === 'ADMIN' ? '/admin/overview'
    : '/citizen/dashboard';

  const handleLogout = () => {
    setMobileOpen(false);
    navigate('/login', { replace: true });
    logout();
  };

  return (
    <>
      <nav className="navbar navbar-auth" aria-label="Main navigation">
        <NavLink to={homePath} className="brand">
          <span className="dot" aria-hidden="true" />
          Smart Grievance Redressal
        </NavLink>

        <div className="nav-right">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/profile"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Profile
          </NavLink>
          <button type="button" onClick={handleLogout} className="nav-item">
            Sign out
          </button>
          <span className="user-chip">
            {user?.name} &middot; <b>{user?.role}</b>
          </span>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-nav-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <nav
        className={`mobile-nav ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="mobile-nav-close">
          <div className="mobile-nav-title">Menu</div>
          <button
            type="button"
            className="mobile-nav-close-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>
        <ul>
          {links.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Profile
            </NavLink>
          </li>
          <li>
            <button type="button" className="mobile-nav-btn" onClick={handleLogout}>
              Sign out
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
