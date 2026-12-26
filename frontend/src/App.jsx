import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import RouteGuard from './components/RouteGuard';
import Footer from './components/Footer';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import CitizenDashboard from './pages/CitizenDashboard';
import NewComplaint from './pages/NewComplaint';
import ComplaintDetail from './pages/ComplaintDetail';
import OfficerQueue from './pages/OfficerQueue';
import UpdateComplaint from './pages/UpdateComplaint';
import AdminOverview from './pages/AdminOverview';
import AdminAllComplaints from './pages/AdminAllComplaints';
import AdminEscalations from './pages/AdminEscalations';
import AdminDepartments from './pages/AdminDepartments';
import Profile from './pages/Profile';

const AuthLayout = () => {
  const { user } = useAuth();
  const home =
    user.role === 'OFFICER' ? '/officer/queue'
    : user.role === 'ADMIN' ? '/admin/overview'
    : '/citizen/dashboard';

  return (
    <div>
      <Navbar />
      <div className="layout">
        {(user.role === 'CITIZEN' || user.role === 'OFFICER') && <Sidebar />}
        <main className="main">
          <Routes>
            {/* Signed-in landing: go to the role's home screen */}
            <Route path="/" element={<Navigate to={home} replace />} />

            {/* Citizen */}
            <Route
              path="/citizen/dashboard"
              element={
                <RouteGuard allowedRoles={["CITIZEN"]}>
                  <CitizenDashboard />
                </RouteGuard>
              }
            />
            <Route
              path="/citizen/complaints/new"
              element={
                <RouteGuard allowedRoles={["CITIZEN"]}>
                  <NewComplaint />
                </RouteGuard>
              }
            />
            <Route
              path="/citizen/complaints/:id"
              element={
                <RouteGuard allowedRoles={["CITIZEN"]}>
                  <ComplaintDetail />
                </RouteGuard>
              }
            />

            {/* Officer */}
            <Route
              path="/officer/queue"
              element={
                <RouteGuard allowedRoles={["OFFICER"]}>
                  <OfficerQueue />
                </RouteGuard>
              }
            />
            <Route
              path="/officer/complaints/:id"
              element={
                <RouteGuard allowedRoles={["OFFICER"]}>
                  <UpdateComplaint />
                </RouteGuard>
              }
            />

            {/* Admin */}
            <Route
              path="/admin/overview"
              element={
                <RouteGuard allowedRoles={["ADMIN"]}>
                  <AdminOverview />
                </RouteGuard>
              }
            />
            <Route
              path="/admin/complaints"
              element={
                <RouteGuard allowedRoles={["ADMIN"]}>
                  <AdminAllComplaints />
                </RouteGuard>
              }
            />
            <Route
              path="/admin/escalations"
              element={
                <RouteGuard allowedRoles={["ADMIN"]}>
                  <AdminEscalations />
                </RouteGuard>
              }
            />
            <Route
              path="/admin/departments"
              element={
                <RouteGuard allowedRoles={["ADMIN"]}>
                  <AdminDepartments />
                </RouteGuard>
              }
            />

            {/* Shared */}
            <Route path="/profile" element={<Profile />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
};

const App = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return <AuthLayout />;
};

export default () => (
  <AuthProvider>
    <App />
  </AuthProvider>
);
