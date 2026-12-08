import { useState, useEffect } from 'react';
import api from '../../services/api';
import type { College } from '../../types';
import { Search, Plus, Edit, Trash2, Loader2, MapPin, Users } from 'lucide-react';

export default function AdminColleges() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const response = await api.get('/colleges');
      setColleges(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (college.location || '').toLowerCase().includes(searchTerm.toLowerCase())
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
          <h1 className="text-2xl font-bold mb-2">Colleges</h1>
          <p className="text-muted-text">Manage partner colleges</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add College
        </button>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
          <input
            type="text"
            placeholder="Search colleges..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Colleges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredColleges.map((college) => (
          <div key={college.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{college.name}</h3>
                <div className="flex items-center gap-1 text-muted-text text-sm mt-1">
                  <MapPin className="h-4 w-4" />
                  {college.location || 'N/A'}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-text">Type:</span>
                <span className="font-medium">{college.type || college.state || 'Partner'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-text">Ambassadors:</span>
                <span className="font-medium flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {college._count?.ambassadors || 0}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-text">Registrations:</span>
                <span className="font-medium">{college._count?.registrations || 0}</span>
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

      {filteredColleges.length === 0 && (
        <div className="text-center py-12 text-muted-text">
          No colleges found
        </div>
      )}
    </div>
  );
}
