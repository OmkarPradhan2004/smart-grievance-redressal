import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const RouteGuard = ({ allowedRoles, children }) => {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const unauthorized = isAuthenticated && allowedRoles && !allowedRoles.includes(user.role);

  useEffect(() => {
    if (unauthorized) {
      showToast('You do not have permission to open that page.', 'error');
    }
  }, [unauthorized, location.pathname, showToast]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (unauthorized) {
    const home =
      user.role === 'OFFICER' ? '/officer/queue'
      : user.role === 'ADMIN' ? '/admin/overview'
      : '/citizen/dashboard';
    return <Navigate to={home} replace state={{ from: location }} />;
  }

  return children;
};

export default RouteGuard;
