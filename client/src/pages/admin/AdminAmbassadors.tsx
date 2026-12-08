import { useState, useEffect } from 'react';
import api from '../../services/api';
import type { Ambassador } from '../../types';
import { Search, Plus, Edit, Trash2, Loader2 } from 'lucide-react';

export default function AdminAmbassadors() {
  const [ambassadors, setAmbassadors] = useState<Ambassador[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAmbassadors();
  }, []);

  const fetchAmbassadors = async () => {
    try {
      const response = await api.get('/ambassadors');
      setAmbassadors(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch ambassadors:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAmbassadors = ambassadors.filter((amb) =>
    amb.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    amb.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">Ambassadors</h1>
          <p className="text-muted-text">Manage campus ambassadors</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Ambassador
        </button>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
          <input
            type="text"
            placeholder="Search ambassadors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Ambassadors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAmbassadors.map((amb) => (
          <div key={amb.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{amb.name}</h3>
                <p className="text-muted-text text-sm">{amb.email}</p>
                <p className="text-muted-text text-sm">{amb.phone}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                amb.status === 'ACTIVE' ? 'bg-green-100 text-green-700' :
                amb.status === 'INACTIVE' ? 'bg-gray-100 text-gray-700' :
                'bg-red-100 text-red-700'
              }`}>
                {amb.status}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-text">College:</span>
                <span className="font-medium">{amb.college?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-text">Referral Code:</span>
                <span className="font-mono font-medium">{amb.referralCode}</span>
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t border-border">
              <button className="flex-1 btn btn-secondary flex items-center justify-center gap-2 text-sm">
                <Edit className="h-4 w-4" />
                Edit
              </button>
              <button className="flex-1 btn btn-secondary flex items-center justify-center gap-2 text-sm text-red-600 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredAmbassadors.length === 0 && (
        <div className="text-center py-12 text-muted-text">
          No ambassadors found
        </div>
      )}
    </div>
  );
}
