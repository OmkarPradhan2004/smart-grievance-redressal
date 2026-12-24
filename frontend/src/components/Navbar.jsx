import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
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
    <nav className="navbar">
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
      </div>
    </nav>
  );
};

export default Navbar;
