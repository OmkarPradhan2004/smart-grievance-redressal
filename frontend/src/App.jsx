import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import RouteGuard from './components/RouteGuard';

// Placeholder pages — will be replaced by Tasks 3-7
const Landing = () => <div>Landing page placeholder</div>;
const Login = () => <div>Login page placeholder</div>;
const Register = () => <div>Register page placeholder</div>;
const CitizenDashboard = () => <div>Citizen Dashboard placeholder</div>;
const NewComplaint = () => <div>New Complaint placeholder</div>;
const ComplaintDetail = () => <div>Complaint Detail placeholder</div>;
const OfficerQueue = () => <div>Officer Queue placeholder</div>;
const UpdateComplaint = () => <div>Update Complaint placeholder</div>;
const AdminOverview = () => <div>Admin Overview placeholder</div>;
const AdminAllComplaints = () => <div>Admin All Complaints placeholder</div>;
const AdminEscalations = () => <div>Admin Escalations placeholder</div>;
const AdminDepartments = () => <div>Admin Departments placeholder</div>;
const Profile = () => <div>Profile placeholder</div>;

const AuthLayout = () => {
  const { user } = useAuth();

  return (
    <div>
      <Navbar />
      <div className="layout">
        {(user.role === 'CITIZEN' || user.role === 'OFFICER') && <Sidebar />}
        <main className="main">
          <Routes>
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
