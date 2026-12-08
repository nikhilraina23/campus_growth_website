import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import WorkshopPage from './pages/WorkshopPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AmbassadorDashboard from './pages/ambassador/AmbassadorDashboard';
import RegistrationSuccess from './pages/RegistrationSuccess';
import AdminOverview from './pages/admin/AdminOverview';
import AmbassadorOverview from './pages/ambassador/AmbassadorOverview';
import AdminRegistrations from './pages/admin/AdminRegistrations';
import AdminAmbassadors from './pages/admin/AdminAmbassadors';
import AdminColleges from './pages/admin/AdminColleges';
import AdminCampaigns from './pages/admin/AdminCampaigns';
import AdminBudget from './pages/admin/AdminBudget';
import AdminLeaderboard from './pages/admin/AdminLeaderboard';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminReports from './pages/admin/AdminReports';
import AdminSettings from './pages/admin/AdminSettings';
import AmbassadorRegistrations from './pages/ambassador/AmbassadorRegistrations';
import AmbassadorSettings from './pages/ambassador/AmbassadorSettings';

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role || '')) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WorkshopPage />} />
          <Route path="/workshop" element={<WorkshopPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register/success" element={<RegistrationSuccess />} />
          
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminOverview />} />
            <Route path="registrations" element={<AdminRegistrations />} />
            <Route path="ambassadors" element={<AdminAmbassadors />} />
            <Route path="colleges" element={<AdminColleges />} />
            <Route path="campaigns" element={<AdminCampaigns />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="budget" element={<AdminBudget />} />
            <Route path="leaderboard" element={<AdminLeaderboard />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          
          <Route
            path="/ambassador/*"
            element={
              <ProtectedRoute allowedRoles={['AMBASSADOR']}>
                <AmbassadorDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<AmbassadorOverview />} />
            <Route path="registrations" element={<AmbassadorRegistrations />} />
            <Route path="settings" element={<AmbassadorSettings />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
