import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const ComplaintsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="8" y1="6" x2="21" y2="6"></line>
    <line x1="8" y1="12" x2="21" y2="12"></line>
    <line x1="8" y1="18" x2="21" y2="18"></line>
    <line x1="3" y1="6" x2="3.01" y2="6"></line>
    <line x1="3" y1="12" x2="3.01" y2="12"></line>
    <line x1="3" y1="18" x2="3.01" y2="18"></line>
  </svg>
);

const NewComplaintIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const ProfileIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const LogOutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);

const Sidebar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const roleItems = {
    CITIZEN: [
      { path: '/citizen/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
      { path: '/citizen/complaints/new', label: 'New Complaint', icon: <NewComplaintIcon /> },
      { path: '/profile', label: 'Profile', icon: <ProfileIcon /> },
    ],
    OFFICER: [
      { path: '/officer/queue', label: 'Dashboard', icon: <DashboardIcon /> },
      { path: '/profile', label: 'Profile', icon: <ProfileIcon /> },
    ],
    ADMIN: [
      { path: '/admin/overview', label: 'Overview', icon: <DashboardIcon /> },
      { path: '/profile', label: 'Profile', icon: <ProfileIcon /> },
    ],
  };

  const items = roleItems[user?.role] || [];

  const handleSignOut = () => {
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="nav-title">Menu</div>
      <ul>
        {items.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className="sidebar-link"
              onClick={() => navigate(item.path)}
              style={{ textDecoration: 'none', display: 'block', width: '100%' }}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
        <li style={{ borderTop: '1px solid var(--border)', marginTop: 8, paddingTop: 8 }}>
          <button
            onClick={handleSignOut}
            className="sidebar-link"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: '10px 14px',
              borderRadius: 5,
              color: '#6B7280',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 500,
              width: '100%',
              textAlign: 'left',
            }}
          >
            <LogOutIcon />
            <span>Sign out</span>
          </button>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
