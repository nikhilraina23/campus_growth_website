export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'AMBASSADOR' | 'STUDENT';
  fullName?: string;
  name?: string;
  phone?: string;
  college?: { name: string };
  referralCode?: string;
  ambassadorId?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegistrationData {
  fullName: string;
  email: string;
  phone: string;
  collegeName: string;
  branch: string;
  academicYear: string;
  graduationYear: number;
  referralCode?: string;
  source: string;
}

export interface Registration {
  id: string;
  registrationCode: string;
  fullName: string;
  email: string;
  phone: string;
  college: { name: string };
  branch: string;
  academicYear: string;
  graduationYear: number;
  ambassador?: { name: string; referralCode: string };
  campaignId: string;
  source: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  createdAt: string;
}

export interface Ambassador {
  id: string;
  name: string;
  email: string;
  phone: string;
  referralCode: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  college: { name: string };
  createdAt: string;
}

export interface College {
  id: string;
  name: string;
  location?: string;
  state?: string;
  type?: string;
  _count?: {
    ambassadors: number;
    registrations: number;
  };
}

export interface Campaign {
  id: string;
  name: string;
  description?: string;
  targetRegistrations: number;
  totalBudget: number;
  startDate: string;
  endDate: string;
  status: 'UPCOMING' | 'ACTIVE' | 'PAUSED' | 'COMPLETED';
  workshopDetails?: string;
  _count?: {
    registrations: number;
  };
}

export interface CampaignExpense {
  id: string;
  category: string;
  description: string;
  amount: number;
  expenseDate: string;
  campaign?: { name: string };
}

export interface DashboardOverview {
  campaign: Campaign;
  kpis: {
    totalRegistrations: number;
    verifiedRegistrations: number;
    targetCompletion: number;
    remaining: number;
    activeAmbassadors: number;
    totalColleges: number;
    totalClicks: number;
    uniqueVisitors: number;
    conversionRate: number;
    campaignExpenditure: number;
    remainingBudget: number;
    budgetUtilization: number;
  };
  topAmbassadors: Array<{
    name: string;
    college: string;
    registrations: number;
  }>;
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  college: string;
  referralCode: string;
  clicks: number;
  uniqueVisitors: number;
  registrations: number;
  conversionRate: number;
}
