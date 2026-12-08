export const generateRegistrationCode = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `CG${timestamp}${random}`;
};

export const generateReferralCode = (collegeCode: string, name: string): string => {
  const namePart = name.split(' ')[0].substring(0, 6).toUpperCase();
  const random = Math.floor(Math.random() * 99).toString().padStart(2, '0');
  return `${collegeCode}_${namePart}${random}`;
};

export const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
};

export const sanitizePhone = (phone: string): string => {
  return phone.replace(/\D/g, '').slice(-10);
};
