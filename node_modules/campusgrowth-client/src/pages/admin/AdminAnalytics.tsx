import { useState, useEffect } from 'react';
import api from '../../services/api';
import { BarChart3, LineChart, PieChart, Loader2 } from 'lucide-react';

export default function AdminAnalytics() {
  const [dailyData, setDailyData] = useState<any[]>([]);
  const [channelData, setChannelData] = useState<any[]>([]);
  const [collegeData, setCollegeData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [dailyRes, channelRes, collegeRes] = await Promise.all([
        api.get('/dashboard/registrations/daily'),
        api.get('/dashboard/channels'),
        api.get('/dashboard/colleges')
      ]);
      setDailyData(dailyRes.data.data || []);
      setChannelData(channelRes.data.data || []);
      setCollegeData(collegeRes.data.data || []);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Analytics</h1>
        <p className="text-muted-text">Detailed campaign analytics</p>
      </div>

      {/* Daily Registrations Chart Placeholder */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <LineChart className="h-5 w-5 text-primary-600" />
          <h2 className="text-xl font-semibold">Daily Registrations</h2>
        </div>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center text-muted-text">
          {dailyData.length > 0
            ? `${dailyData.length} daily data points loaded`
            : 'Chart visualization will be added here'}
        </div>
      </div>

      {/* Channel Distribution Chart Placeholder */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <PieChart className="h-5 w-5 text-primary-600" />
          <h2 className="text-xl font-semibold">Channel Distribution</h2>
        </div>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center text-muted-text">
          {channelData.length > 0
            ? `${channelData.length} channel records loaded`
            : 'Chart visualization will be added here'}
        </div>
      </div>

      {/* College Performance Chart Placeholder */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-primary-600" />
          <h2 className="text-xl font-semibold">College Performance</h2>
        </div>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center text-muted-text">
          {collegeData.length > 0
            ? `${collegeData.length} college records loaded`
            : 'Chart visualization will be added here'}
        </div>
      </div>
    </div>
  );
}
