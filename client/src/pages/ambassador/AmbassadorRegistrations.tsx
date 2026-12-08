import { useState, useEffect } from 'react';
import api from '../../services/api';
import type { Registration } from '../../types';
import { Search, CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react';

export default function AmbassadorRegistrations() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await api.get('/registrations');
      setRegistrations(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRegistrations = registrations.filter((reg) =>
    reg.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'VERIFIED': return 'text-green-600 bg-green-100';
      case 'REJECTED': return 'text-red-600 bg-red-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'VERIFIED': return <CheckCircle className="h-4 w-4" />;
      case 'REJECTED': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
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
        <h1 className="text-2xl font-bold mb-2">My Registrations</h1>
        <p className="text-muted-text">Students registered through your referral link</p>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Registrations Table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 font-semibold text-muted-text">Name</th>
              <th className="text-left p-4 font-semibold text-muted-text">Email</th>
              <th className="text-left p-4 font-semibold text-muted-text">College</th>
              <th className="text-left p-4 font-semibold text-muted-text">Branch</th>
              <th className="text-left p-4 font-semibold text-muted-text">Phone</th>
              <th className="text-left p-4 font-semibold text-muted-text">Status</th>
              <th className="text-left p-4 font-semibold text-muted-text">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredRegistrations.map((reg) => (
              <tr key={reg.id} className="border-b border-border hover:bg-gray-50">
                <td className="p-4 font-medium">{reg.fullName}</td>
                <td className="p-4 text-muted-text">{reg.email}</td>
                <td className="p-4">{reg.college?.name}</td>
                <td className="p-4">{reg.branch}</td>
                <td className="p-4">{reg.phone}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reg.status)}`}>
                    {getStatusIcon(reg.status)}
                    {reg.status}
                  </span>
                </td>
                <td className="p-4 text-muted-text">
                  {new Date(reg.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredRegistrations.length === 0 && (
          <div className="text-center py-12 text-muted-text">
            No registrations found
          </div>
        )}
      </div>
    </div>
  );
}
