import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import RouteGuard from './components/RouteGuard';
import Footer from './components/Footer';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import CitizenDashboard from './pages/CitizenDashboard';
import CitizenComplaints from './pages/CitizenComplaints';
import NewComplaint from './pages/NewComplaint';
import ComplaintDetail from './pages/ComplaintDetail';
import OfficerQueue from './pages/OfficerQueue';
import UpdateComplaint from './pages/UpdateComplaint';
import AdminOverview from './pages/AdminOverview';
import AdminAllComplaints from './pages/AdminAllComplaints';
import AdminEscalations from './pages/AdminEscalations';
import AdminDepartments from './pages/AdminDepartments';
import Profile from './pages/Profile';

const getRoleHome = (role) =>
  role === 'OFFICER' ? '/officer/queue'
  : role === 'ADMIN' ? '/admin/overview'
  : '/citizen/dashboard';

const Shell = ({ children }) => {
  const { user } = useAuth();
  return (
    <div className="app-shell">
      <Navbar />
      <div className="layout">
        {(user?.role === 'CITIZEN' || user?.role === 'OFFICER') && <Sidebar />}
        <main className="main">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

const ProtectedPage = ({ allowedRoles, children }) => (
  <RouteGuard allowedRoles={allowedRoles}>
    <Shell>{children}</Shell>
  </RouteGuard>
);

const AppRoutes = () => {
  const { user, isAuthenticated } = useAuth();
  const home = user ? getRoleHome(user.role) : '/';

  return (
    <Routes>
      {/* Public entry routes */}
      <Route path="/" element={isAuthenticated ? <Navigate to={home} replace /> : <Landing />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to={home} replace /> : <Login />} />
      <Route path="/register" element={isAuthenticated ? <Navigate to={home} replace /> : <Register />} />

      {/* Citizen routes */}
      <Route
        path="/citizen/dashboard"
        element={
          <ProtectedPage allowedRoles={['CITIZEN']}>
            <CitizenDashboard />
          </ProtectedPage>
        }
      />
      <Route
        path="/citizen/complaints"
        element={
          <ProtectedPage allowedRoles={['CITIZEN']}>
            <CitizenComplaints />
          </ProtectedPage>
        }
      />
      <Route
        path="/citizen/complaints/new"
        element={
          <ProtectedPage allowedRoles={['CITIZEN']}>
            <NewComplaint />
          </ProtectedPage>
        }
      />
      <Route
        path="/citizen/complaints/:id"
        element={
          <ProtectedPage allowedRoles={['CITIZEN']}>
            <ComplaintDetail />
          </ProtectedPage>
        }
      />

      {/* Officer routes */}
      <Route
        path="/officer/queue"
        element={
          <ProtectedPage allowedRoles={['OFFICER']}>
            <OfficerQueue />
          </ProtectedPage>
        }
      />
      <Route
        path="/officer/complaints/:id"
        element={
          <ProtectedPage allowedRoles={['OFFICER']}>
            <UpdateComplaint />
          </ProtectedPage>
        }
      />

      {/* Admin routes */}
      <Route
        path="/admin/overview"
        element={
          <ProtectedPage allowedRoles={['ADMIN']}>
            <AdminOverview />
          </ProtectedPage>
        }
      />
      <Route
        path="/admin/complaints"
        element={
          <ProtectedPage allowedRoles={['ADMIN']}>
            <AdminAllComplaints />
          </ProtectedPage>
        }
      />
      <Route
        path="/admin/complaints/:id"
        element={
          <ProtectedPage allowedRoles={['ADMIN']}>
            <ComplaintDetail />
          </ProtectedPage>
        }
      />
      <Route
        path="/admin/escalations"
        element={
          <ProtectedPage allowedRoles={['ADMIN']}>
            <AdminEscalations />
          </ProtectedPage>
        }
      />
      <Route
        path="/admin/departments"
        element={
          <ProtectedPage allowedRoles={['ADMIN']}>
            <AdminDepartments />
          </ProtectedPage>
        }
      />

      {/* Shared authenticated route */}
      <Route
        path="/profile"
        element={
          <ProtectedPage>
            <Profile />
          </ProtectedPage>
        }
      />

      <Route path="*" element={<Navigate to={isAuthenticated ? home : '/'} replace />} />
    </Routes>
  );
};

const App = () => (
  <ToastProvider>
    <DataProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </DataProvider>
  </ToastProvider>
);

export default App;
