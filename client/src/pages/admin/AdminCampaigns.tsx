import { useState, useEffect } from 'react';
import api from '../../services/api';
import type { Campaign } from '../../types';
import { Plus, Edit, Trash2, Loader2, Calendar, Target, DollarSign } from 'lucide-react';

export default function AdminCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await api.get('/campaigns');
      setCampaigns(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch campaigns:', error);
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">Campaigns</h1>
          <p className="text-muted-text">Manage marketing campaigns</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Create Campaign
        </button>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{campaign.name}</h3>
                <p className="text-muted-text text-sm">{campaign.description}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                campaign.status === 'ACTIVE' ? 'bg-green-100 text-green-700' :
                campaign.status === 'COMPLETED' ? 'bg-gray-100 text-gray-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {campaign.status}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-text" />
                <span className="text-muted-text">
                  {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-muted-text" />
                <span className="text-muted-text">Target: {campaign.targetRegistrations} registrations</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-text" />
                <span className="text-muted-text">Budget: ₹{campaign.totalBudget}</span>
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

      {campaigns.length === 0 && (
        <div className="text-center py-12 text-muted-text">
          No campaigns found
        </div>
      )}
    </div>
  );
}
