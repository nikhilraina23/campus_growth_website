import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Trophy, Medal, Award, Loader2 } from 'lucide-react';

export default function AdminLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await api.get('/ambassadors/leaderboard');
      setLeaderboard(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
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
        <h1 className="text-2xl font-bold mb-2">Ambassador Leaderboard</h1>
        <p className="text-muted-text">Top performing ambassadors</p>
      </div>

      {/* Top 3 */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 2nd Place */}
          <div className="card bg-gradient-to-br from-gray-100 to-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-4">
                <Medal className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="font-semibold text-lg">{leaderboard[1]?.name}</h3>
              <p className="text-muted-text text-sm mb-2">{leaderboard[1]?.college?.name}</p>
              <p className="text-3xl font-bold text-gray-600">{leaderboard[1]?.registrations}</p>
              <p className="text-sm text-muted-text">registrations</p>
            </div>
          </div>

          {/* 1st Place */}
          <div className="card bg-gradient-to-br from-yellow-100 to-yellow-200 border-2 border-yellow-400">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-yellow-300 rounded-full flex items-center justify-center mb-4">
                <Trophy className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-xl">{leaderboard[0]?.name}</h3>
              <p className="text-muted-text text-sm mb-2">{leaderboard[0]?.college?.name}</p>
              <p className="text-4xl font-bold text-yellow-600">{leaderboard[0]?.registrations}</p>
              <p className="text-sm text-muted-text">registrations</p>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="card bg-gradient-to-br from-orange-100 to-orange-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-orange-300 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg">{leaderboard[2]?.name}</h3>
              <p className="text-muted-text text-sm mb-2">{leaderboard[2]?.college?.name}</p>
              <p className="text-3xl font-bold text-orange-600">{leaderboard[2]?.registrations}</p>
              <p className="text-sm text-muted-text">registrations</p>
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 font-semibold text-muted-text">Rank</th>
              <th className="text-left p-4 font-semibold text-muted-text">Ambassador</th>
              <th className="text-left p-4 font-semibold text-muted-text">College</th>
              <th className="text-left p-4 font-semibold text-muted-text">Referral Code</th>
              <th className="text-left p-4 font-semibold text-muted-text">Registrations</th>
              <th className="text-left p-4 font-semibold text-muted-text">Clicks</th>
              <th className="text-left p-4 font-semibold text-muted-text">Conversion</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((amb, index) => (
              <tr key={amb.id} className="border-b border-border hover:bg-gray-50">
                <td className="p-4 font-bold">#{index + 1}</td>
                <td className="p-4 font-medium">{amb.name}</td>
                <td className="p-4">{amb.college?.name}</td>
                <td className="p-4 font-mono">{amb.referralCode}</td>
                <td className="p-4 font-semibold text-primary-600">{amb.registrations}</td>
                <td className="p-4">{amb.clicks}</td>
                <td className="p-4">
                  <span className="font-medium">
                    {amb.conversionRate ? `${amb.conversionRate.toFixed(1)}%` : '0%'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {leaderboard.length === 0 && (
          <div className="text-center py-12 text-muted-text">
            No ambassadors found
          </div>
        )}
      </div>
    </div>
  );
}
