import { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  TrendingUp,
  Share2,
  Copy,
  Loader2
} from 'lucide-react';

export default function AmbassadorOverview() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/ambassadors/me/analytics');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const referralLink = `${window.location.origin}/register?ref=${analytics?.referralCode || ''}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Welcome, {user?.fullName || 'Ambassador'}</h1>
        <p className="text-muted-text">Track your performance and share your referral link</p>
      </div>

      {/* Referral Code Card */}
      <div className="card bg-gradient-to-r from-primary-500 to-primary-600 text-white">
        <h2 className="text-xl font-semibold mb-2">Your Referral Code</h2>
        <p className="text-3xl font-bold mb-4">{analytics?.referralCode || 'N/A'}</p>
        <div className="bg-white/20 p-4 rounded-lg">
          <p className="text-sm mb-2">Referral Link:</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="flex-1 bg-transparent border-none text-white text-sm"
            />
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-3 py-2 bg-white text-primary-700 rounded-lg hover:bg-primary-50"
            >
              <Copy className="h-4 w-4" />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Registrations"
          value={analytics?.registrations || 0}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Total Clicks"
          value={analytics?.clicks || 0}
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Conversion Rate"
          value={`${analytics?.conversionRate?.toFixed(1) || 0}%`}
          icon={TrendingUp}
          color="purple"
        />
      </div>

      {/* Performance Summary */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Performance Summary</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-text">Unique Visitors</span>
            <span className="font-semibold">{analytics?.uniqueVisitors || 0}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-text">Form Starts</span>
            <span className="font-semibold">{analytics?.formStarts || 0}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-text">Your Rank</span>
            <span className="font-semibold text-primary-600">#{analytics?.rank || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="card flex items-center gap-4 hover:bg-gray-50 transition-colors">
          <div className="p-3 bg-primary-100 rounded-lg">
            <Share2 className="h-6 w-6 text-primary-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold">Share on WhatsApp</p>
            <p className="text-sm text-muted-text">Share your referral link</p>
          </div>
        </button>
        <button className="card flex items-center gap-4 hover:bg-gray-50 transition-colors">
          <div className="p-3 bg-primary-100 rounded-lg">
            <Users className="h-6 w-6 text-primary-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold">View Leaderboard</p>
            <p className="text-sm text-muted-text">See your ranking</p>
          </div>
        </button>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg bg-${color}-100`}>
          <Icon className={`h-5 w-5 text-${color}-600`} />
        </div>
        <p className="text-muted-text text-sm">{title}</p>
      </div>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
