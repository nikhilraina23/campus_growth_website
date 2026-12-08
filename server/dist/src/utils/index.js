"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizePhone = exports.calculatePercentage = exports.formatCurrency = exports.generateReferralCode = exports.generateRegistrationCode = void 0;
const generateRegistrationCode = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `CG${timestamp}${random}`;
};
exports.generateRegistrationCode = generateRegistrationCode;
const generateReferralCode = (collegeCode, name) => {
    const namePart = name.split(' ')[0].substring(0, 6).toUpperCase();
    const random = Math.floor(Math.random() * 99).toString().padStart(2, '0');
    return `${collegeCode}_${namePart}${random}`;
};
exports.generateReferralCode = generateReferralCode;
const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString('en-IN')}`;
};
exports.formatCurrency = formatCurrency;
const calculatePercentage = (value, total) => {
    if (total === 0)
        return 0;
    return Math.round((value / total) * 100);
};
exports.calculatePercentage = calculatePercentage;
const sanitizePhone = (phone) => {
    return phone.replace(/\D/g, '').slice(-10);
};
exports.sanitizePhone = sanitizePhone;
