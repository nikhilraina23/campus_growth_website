"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const config_1 = require("./config");
const errorHandler_1 = require("./middleware/errorHandler");
const rateLimit_1 = require("./middleware/rateLimit");
// Routes
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const registrationRoutes_1 = __importDefault(require("./routes/registrationRoutes"));
const referralRoutes_1 = __importDefault(require("./routes/referralRoutes"));
const ambassadorRoutes_1 = __importDefault(require("./routes/ambassadorRoutes"));
const collegeRoutes_1 = __importDefault(require("./routes/collegeRoutes"));
const campaignRoutes_1 = __importDefault(require("./routes/campaignRoutes"));
const budgetRoutes_1 = __importDefault(require("./routes/budgetRoutes"));
const dashboardRoutes_1 = __importDefault(require("./routes/dashboardRoutes"));
const app = (0, express_1.default)();
// Trust first reverse-proxy hop (e.g. Render, Railway, Fly.io) for rate limiting
app.set('trust proxy', 1);
// Security middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: config_1.config.corsOrigin,
    credentials: true
}));
// Body parsing
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Rate limiting
app.use('/api/', rateLimit_1.apiLimiter);
// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// API Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/registrations', registrationRoutes_1.default);
app.use('/api/referrals', referralRoutes_1.default);
app.use('/api/ambassadors', ambassadorRoutes_1.default);
app.use('/api/colleges', collegeRoutes_1.default);
app.use('/api/campaigns', campaignRoutes_1.default);
app.use('/api/budget', budgetRoutes_1.default);
app.use('/api/dashboard', dashboardRoutes_1.default);
// Error handling
app.use(errorHandler_1.notFound);
app.use(errorHandler_1.errorHandler);
const PORT = config_1.config.port;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Environment: ${config_1.config.nodeEnv}`);
    console.log(`🔗 CORS Origin: ${config_1.config.corsOrigin}`);
});
exports.default = app;
