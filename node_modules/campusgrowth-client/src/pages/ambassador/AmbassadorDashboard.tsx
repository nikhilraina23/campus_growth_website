import { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Trophy,
  Share2,
  QrCode,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';

const sidebarItems = [
  { path: '/ambassador', icon: LayoutDashboard, label: 'Overview' },
  { path: '/ambassador/registrations', icon: Users, label: 'Registrations' },
  { path: '/ambassador/analytics', icon: TrendingUp, label: 'My Analytics' },
  { path: '/ambassador/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { path: '/ambassador/share', icon: Share2, label: 'Share Link' },
  { path: '/ambassador/qr', icon: QrCode, label: 'QR Code' },
  { path: '/ambassador/settings', icon: Settings, label: 'Settings' },
];

export default function AmbassadorDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-border p-4 flex items-center justify-between">
        <BrandLogo className="h-7 w-auto" to="/ambassador" badge="Ambassador" />
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-white border-r border-border
          transform -translate-x-full lg:translate-x-0
          transition-transform duration-200
          ${sidebarOpen ? 'translate-x-0' : ''}
        `}>
          <div className="p-6">
            <div className="mb-8">
              <BrandLogo className="h-8 w-auto" to="/ambassador" badge="Ambassador" />
            </div>
            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || 
                  (item.path !== '/ambassador' && location.pathname.startsWith(item.path));
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                      ${isActive 
                        ? 'bg-primary-50 text-primary-700' 
                        : 'text-muted-text hover:bg-gray-50 hover:text-text'
                      }
                    `}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 text-muted-text hover:text-red-600 transition-colors w-full"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
