import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DashboardIcon, ListIcon, LogOutIcon, PlusIcon, UserIcon } from './Icons';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const roleItems = {
    CITIZEN: [
      { path: '/citizen/dashboard', label: 'Dashboard', icon: <DashboardIcon />, end: true },
      { path: '/citizen/complaints', label: 'My Complaints', icon: <ListIcon />, end: true },
      { path: '/citizen/complaints/new', label: 'New Complaint', icon: <PlusIcon />, end: true },
      { path: '/profile', label: 'Profile', icon: <UserIcon />, end: true },
    ],
    OFFICER: [
      { path: '/officer/queue', label: 'Department Queue', icon: <ListIcon />, end: false },
      { path: '/profile', label: 'Profile', icon: <UserIcon />, end: true },
    ],
  };

  const items = roleItems[user?.role] || [];

  const handleSignOut = () => {
    navigate('/login', { replace: true });
    logout();
  };

  return (
    <aside className="sidebar" aria-label="Role navigation">
      <div className="nav-title">Menu</div>
      <ul>
        {items.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.end}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
        <li className="sidebar-divider">
          <button type="button" onClick={handleSignOut} className="sidebar-btn">
            <LogOutIcon />
            <span>Sign out</span>
          </button>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
