import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, TrendingUp, QrCode, Award, ArrowLeft } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Login successful');

      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'AMBASSADOR') {
        navigate('/ambassador');
      } else {
        navigate('/');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-background to-white flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between max-w-6xl w-full mx-auto">
        <BrandLogo className="h-9 w-auto" />
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-text hover:text-text transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Workshop
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full grid md:grid-cols-12 gap-6 items-stretch">
          {/* Showcase Panel */}
          <div className="hidden md:flex md:col-span-6 flex-col justify-between bg-white rounded-2xl border border-border p-6 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-4">
                <ShieldCheck className="h-3.5 w-3.5" />
                CampusGrowth Portal
              </span>
              <h2 className="text-2xl font-bold text-text mb-2">
                Turn Campus Communities Into Measurable Growth
              </h2>
              <p className="text-sm text-muted-text mb-6">
                Track referrals, manage student campaigns, and monitor real-time campus analytics.
              </p>
              <div className="rounded-xl overflow-hidden border border-border bg-background mb-6">
                <img
                  src="/images/campus-community.jpg"
                  alt="Campus ambassadors connecting and sharing referrals"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>

            <div className="space-y-2.5 text-sm text-muted-text">
              <div className="flex items-center gap-2.5">
                <TrendingUp className="h-4 w-4 text-primary-600 shrink-0" />
                <span>Real-time registration & conversion analytics</span>
              </div>
              <div className="flex items-center gap-2.5">
                <QrCode className="h-4 w-4 text-primary-600 shrink-0" />
                <span>Instant referral links & campus QR codes</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-primary-600 shrink-0" />
                <span>Live college leaderboards & campaign tracking</span>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <div className="md:col-span-6 flex flex-col justify-center">
            <div className="card p-6 sm:p-8">
              <div className="text-center md:text-left mb-6">
                <div className="flex justify-center md:justify-start mb-3 md:hidden">
                  <BrandLogo className="h-10 w-auto" />
                </div>
                <h1 className="text-2xl font-bold text-text">Welcome Back</h1>
                <p className="text-sm text-muted-text mt-1">
                  Sign in to access your Admin or Ambassador dashboard
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input pl-10"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input pl-10 pr-10"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-text hover:text-text"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm text-muted-text">Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="text-sm text-primary-600 hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full"
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-text">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-primary-600 hover:underline font-medium">
                    Register for Workshop
                  </Link>
                </p>
              </div>
            </div>

            <div className="mt-4 bg-white/80 border border-border rounded-xl p-3.5 text-xs text-muted-text space-y-1">
              <p className="font-semibold text-text">Demo Credentials:</p>
              <p>Admin: admin@campusgrowth.in / ChangeMe#2026</p>
              <p>Ambassador: nikhil1@example.com / Ambassador#2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
