import { useState, useEffect } from 'react';
import api from '../../services/api';
import type { DashboardOverview } from '../../types';
import {
  Users,
  TrendingUp,
  DollarSign,
  Building2,
  Loader2
} from 'lucide-react';

export default function AdminOverview() {
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOverview();
  }, []);

  const fetchOverview = async () => {
    try {
      const response = await api.get('/dashboard/overview');
      setData(response.data);
    } catch (error) {
      console.error('Failed to fetch overview:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (!data) {
    return <div className="text-center text-muted-text">Failed to load dashboard data</div>;
  }

  const { kpis, campaign, topAmbassadors } = data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-muted-text">
          Campaign: {campaign.name} | Status: {campaign.status}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Registrations"
          value={kpis.totalRegistrations}
          target={campaign.targetRegistrations}
          icon={Users}
          color="blue"
        />
        <KPICard
          title="Verified Registrations"
          value={kpis.verifiedRegistrations}
          icon={Users}
          color="green"
        />
        <KPICard
          title="Active Ambassadors"
          value={kpis.activeAmbassadors}
          icon={Building2}
          color="purple"
        />
        <KPICard
          title="Budget Utilization"
          value={`${kpis.budgetUtilization.toFixed(1)}%`}
          subtitle={`₹${kpis.campaignExpenditure} / ₹${campaign.totalBudget}`}
          icon={DollarSign}
          color="orange"
        />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Target Completion"
          value={`${kpis.targetCompletion.toFixed(1)}%`}
          subtitle={`${kpis.remaining} remaining`}
          icon={TrendingUp}
        />
        <StatCard
          title="Conversion Rate"
          value={`${kpis.conversionRate.toFixed(1)}%`}
          subtitle={`${kpis.uniqueVisitors} unique visitors`}
          icon={TrendingUp}
        />
        <StatCard
          title="Total Clicks"
          value={kpis.totalClicks}
          subtitle="Across all ambassadors"
          icon={TrendingUp}
        />
      </div>

      {/* Top Ambassadors */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Top Performing Ambassadors</h2>
        <div className="space-y-3">
          {topAmbassadors.slice(0, 5).map((amb, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium">{amb.name}</p>
                  <p className="text-sm text-muted-text">{amb.college}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary-600">{amb.registrations}</p>
                <p className="text-sm text-muted-text">registrations</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, target, subtitle, icon: Icon, color }: any) {
  const percentage = target ? ((value / target) * 100).toFixed(1) : null;
  
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg bg-${color}-100`}>
          <Icon className={`h-5 w-5 text-${color}-600`} />
        </div>
        {percentage && (
          <span className={`text-sm font-medium ${parseFloat(percentage) >= 50 ? 'text-green-600' : 'text-orange-600'}`}>
            {percentage}%
          </span>
        )}
      </div>
      <p className="text-muted-text text-sm mb-1">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
      {subtitle && <p className="text-sm text-muted-text mt-1">{subtitle}</p>}
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon }: any) {
  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-2">
        <Icon className="h-5 w-5 text-primary-600" />
        <p className="text-muted-text text-sm">{title}</p>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      {subtitle && <p className="text-sm text-muted-text mt-1">{subtitle}</p>}
    </div>
  );
}
