import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { ThemeProvider } from "./components/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import WelcomePage from "./components/WelcomePage";
import RoleSelectionPage from "./components/LoginPage";
import AuthPage from "./components/AuthPage";
import CreatorDashboard from "./components/CreatorDashboard";
import BrandDashboard from "./components/BrandDashboard";
import CreatorPortfolioPage from "./components/CreatorPortfolioPage";
import PublicCreatorProfile from "./components/PublicCreatorProfile";
import PublicBrandProfile from "./components/PublicBrandProfile";
import MessagesPage from "./components/MessagesPage";
import NotificationsPage from "./components/NotificationsPage";
import MyCampaignsPage from "./components/MyCampaignsPage";

const ProtectedRoute = ({ children, allowedRole }: { children: React.ReactNode, allowedRole?: 'creator' | 'business' }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/role-selection" replace />;
  }

  if (allowedRole && user?.role !== allowedRole) {
    // If they go to wrong dashboard, redirect to their role's dashboard
    return <Navigate to={user?.role === 'creator' ? '/creator-dashboard' : '/brand-dashboard'} replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/role-selection" element={<RoleSelectionPage />} />
            <Route path="/auth" element={<AuthPage />} />
            
            {/* Protected Routes */}
            <Route path="/creator-dashboard" element={
              <ProtectedRoute allowedRole="creator">
                <CreatorDashboard />
              </ProtectedRoute>
            } />
            <Route path="/brand-dashboard" element={
              <ProtectedRoute allowedRole="business">
                <BrandDashboard />
              </ProtectedRoute>
            } />
            <Route path="/creator-portfolio" element={
              <ProtectedRoute allowedRole="creator">
                <CreatorPortfolioPage />
              </ProtectedRoute>
            } />
            <Route path="/messages" element={
              <ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>
            } />
            <Route path="/notifications" element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            } />
            <Route path="/my-campaigns" element={
              <ProtectedRoute allowedRole="business">
                <MyCampaignsPage />
              </ProtectedRoute>
            } />
            
            <Route path="/creator/:id" element={<PublicCreatorProfile />} />
            <Route path="/brand/:id" element={<PublicBrandProfile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}