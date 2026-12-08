import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Lock, Save, Loader2, QrCode } from 'lucide-react';

export default function AmbassadorSettings() {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Settings</h1>
        <p className="text-muted-text">Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 rounded-lg">
            <User className="h-5 w-5 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold">Profile Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Name</label>
            <input
              type="text"
              value={user?.fullName || user?.name || ''}
              disabled
              className="input bg-gray-50"
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="input bg-gray-50"
            />
          </div>
          <div>
            <label className="label">Phone</label>
            <input
              type="text"
              value={user?.phone || ''}
              disabled
              className="input bg-gray-50"
            />
          </div>
          <div>
            <label className="label">College</label>
            <input
              type="text"
              value={user?.college?.name || ''}
              disabled
              className="input bg-gray-50"
            />
          </div>
          <div>
            <label className="label">Referral Code</label>
            <input
              type="text"
              value={user?.referralCode || ''}
              disabled
              className="input bg-gray-50 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Referral Link */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 rounded-lg">
            <QrCode className="h-5 w-5 text-purple-600" />
          </div>
          <h2 className="text-xl font-semibold">Referral Link</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="label">Your Referral Link</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={`${window.location.origin}/register?ref=${user?.referralCode || ''}`}
                disabled
                className="input flex-1 bg-gray-50 font-mono text-sm"
              />
              <button className="btn btn-secondary">Copy</button>
            </div>
          </div>
          <p className="text-sm text-muted-text">
            Share this link with students to earn referral credits for each registration.
          </p>
        </div>
      </div>

      {/* Change Password */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Lock className="h-5 w-5 text-purple-600" />
          </div>
          <h2 className="text-xl font-semibold">Change Password</h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Current Password</label>
            <input
              type="password"
              value={formData.currentPassword}
              onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
              className="input"
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label className="label">New Password</label>
            <input
              type="password"
              value={formData.newPassword}
              onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              className="input"
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className="label">Confirm New Password</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="input"
              placeholder="Confirm new password"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary flex items-center gap-2"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Update Password
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
