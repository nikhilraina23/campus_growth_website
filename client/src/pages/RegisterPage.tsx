import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Award,
  Building,
  CheckCircle,
  Clock,
  GraduationCap,
  Laptop,
  Mail,
  Phone,
  Sparkles,
  Tag,
  User,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import api from '../services/api';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    collegeName: '',
    branch: 'CSE',
    academicYear: '4th year (final year)',
    graduationYear: 2025,
    referralCode: searchParams.get('ref') || '',
    source: searchParams.get('source') || 'direct',
  });

  const [loading, setLoading] = useState(false);
  const [referralValid, setReferralValid] = useState<boolean | null>(null);
  const [referralInfo, setReferralInfo] = useState<any>(null);

  const branches = ['CSE', 'IT', 'AIML', 'AIDS', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Other'];
  const academicYears = ['1st year', '2nd year', '3rd year', '4th year (final year)', 'graduated'];
  const sources = ['whatsapp', 'instagram', 'email', 'college_clubs', 'campus_ambassadors', 'direct', 'other'];

  useEffect(() => {
    if (formData.referralCode) {
      validateReferralCode(formData.referralCode);
    }
  }, [formData.referralCode]);

  const validateReferralCode = async (code: string) => {
    try {
      const response = await api.get(`/referrals/validate/${code}`);
      setReferralValid(true);
      setReferralInfo(response.data);
    } catch (error) {
      setReferralValid(false);
      setReferralInfo(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/registrations', formData);
      toast.success('Registration successful!');
      navigate('/register/success', { state: { registration: response.data } });
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <BrandLogo className="h-9 w-auto" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-text hover:text-text transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Workshop
          </Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto py-10 px-4">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Workshop Summary Sidebar */}
          <div className="lg:col-span-5 space-y-4">
            <div className="card">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                Free Registration
              </span>
              <h1 className="text-2xl font-bold mb-2">Build Your First AI Project in 60 Minutes</h1>
              <p className="text-sm text-muted-text mb-4">
                Reserve your free spot and get access to the live build session, starter code, and completion certificate.
              </p>
              <div className="rounded-xl overflow-hidden border border-border mb-5">
                <img
                  src="/images/ai-project-build.jpg"
                  alt="AI Workshop illustration"
                  className="w-full h-44 object-cover"
                />
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2.5 text-text">
                  <Clock className="h-4 w-4 text-primary-600 shrink-0" />
                  <span>60-minute interactive live build</span>
                </div>
                <div className="flex items-center gap-2.5 text-text">
                  <Laptop className="h-4 w-4 text-primary-600 shrink-0" />
                  <span>Beginner friendly, step-by-step guidance</span>
                </div>
                <div className="flex items-center gap-2.5 text-text">
                  <Award className="h-4 w-4 text-primary-600 shrink-0" />
                  <span>Verified certificate & personal referral QR</span>
                </div>
              </div>
            </div>

            {referralValid && referralInfo && (
              <div className="bg-primary-50 border border-primary-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-primary-700">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Referral Verified</span>
                </div>
                <p className="text-sm text-primary-600 mt-1">
                  Invited by {referralInfo.ambassadorName} from {referralInfo.collegeName}
                </p>
              </div>
            )}
          </div>

          {/* Registration Form */}
          <div className="lg:col-span-7">
            <div className="card">
              <h2 className="text-xl font-bold mb-1">Student Registration</h2>
              <p className="text-sm text-muted-text mb-6">Fill in your details below to confirm your seat.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="label">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="input pl-10"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input pl-10"
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label">Mobile Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="input pl-10"
                        placeholder="10-digit mobile number"
                        pattern="[6-9]\d{9}"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="label">College Name *</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                    <input
                      type="text"
                      value={formData.collegeName}
                      onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                      className="input pl-10"
                      placeholder="Enter your college name"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Branch *</label>
                    <select
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="input"
                      required
                    >
                      {branches.map((branch) => (
                        <option key={branch} value={branch}>{branch}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="label">Academic Year *</label>
                    <select
                      value={formData.academicYear}
                      onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                      className="input"
                      required
                    >
                      {academicYears.map((year) => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Graduation Year *</label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                      <input
                        type="number"
                        value={formData.graduationYear}
                        onChange={(e) => setFormData({ ...formData, graduationYear: parseInt(e.target.value) })}
                        className="input pl-10"
                        min="2024"
                        max="2030"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label">Referral Code (Optional)</label>
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-text h-5 w-5" />
                      <input
                        type="text"
                        value={formData.referralCode}
                        onChange={(e) => setFormData({ ...formData, referralCode: e.target.value.toUpperCase() })}
                        className="input pl-10"
                        placeholder="Enter referral code"
                      />
                    </div>
                    {referralValid === false && formData.referralCode && (
                      <p className="text-red-500 text-sm mt-1">Invalid referral code</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="label">How did you hear about us? *</label>
                  <select
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                    className="input"
                    required
                  >
                    {sources.map((source) => (
                      <option key={source} value={source}>
                        {source.split('_').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full py-3 text-base"
                >
                  {loading ? 'Registering...' : 'Complete Registration'}
                </button>
              </form>
            </div>

            <p className="text-center text-sm text-muted-text mt-5">
              Already have a portal account?{' '}
              <Link to="/login" className="text-primary-600 hover:underline font-medium">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
