# CampusGrowth

Turn Campus Communities Into Measurable Growth - A full-stack web application for managing student acquisition campaigns with ambassador programs, referral tracking, and analytics.

## Tech Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with bcrypt
- **Validation**: Zod
- **Security**: Helmet, CORS, express-rate-limit

### Frontend
- **Framework**: React with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **State Management**: React Context API
- **HTTP Client**: Axios
- **UI Components**: Lucide React icons
- **Notifications**: Sonner
- **Forms**: React Hook Form with Zod
- **QR Codes**: qrcode.react
- **Charts**: Recharts
- **CSV Export**: PapaParse

## Project Structure

```
campusgrowth/
├── server/                 # Backend application
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Database seeding script
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   ├── validators/     # Zod validation schemas
│   │   └── app.ts          # Express app entry point
│   ├── package.json
│   └── tsconfig.json
├── client/                 # Frontend application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── layouts/        # Layout components
│   │   ├── pages/          # Page components
│   │   │   ├── admin/      # Admin dashboard pages
│   │   │   └── ambassador/ # Ambassador dashboard pages
│   │   ├── services/       # API service functions
│   │   ├── types/          # TypeScript type definitions
│   │   ├── utils/          # Utility functions
│   │   ├── App.tsx         # Root component
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── package.json            # Root package.json (monorepo)
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd campusgrowth
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install backend dependencies
   cd server
   npm install

   # Install frontend dependencies
   cd ../client
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the `server` directory:
   ```bash
   cd server
   cp .env.example .env
   ```

   Edit `.env` with your values:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/campusgrowth"

   # JWT
   JWT_SECRET="your-secret-key-change-in-production"

   # Server
   PORT=5000
   NODE_ENV=development

   # CORS
   CORS_ORIGIN=http://localhost:5173

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   AUTH_RATE_LIMIT_MAX_REQUESTS=5
   ```

4. **Set up the database**

   Create a PostgreSQL database named `campusgrowth`:
   ```sql
   CREATE DATABASE campusgrowth;
   ```

   Run Prisma migrations:
   ```bash
   cd server
   npx prisma migrate dev --name init
   ```

   Seed the database with demo data:
   ```bash
   npx prisma db seed
   ```

## Running the Application

### Backend

```bash
cd server
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend

```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Registrations
- `POST /api/registrations` - Create registration
- `GET /api/registrations` - Get all registrations (Admin only)
- `GET /api/registrations/:id` - Get registration by ID
- `PATCH /api/registrations/:id` - Update registration status
- `GET /api/registrations/stats` - Get registration statistics

### Referrals
- `GET /api/referrals/validate/:code` - Validate referral code
- `POST /api/referrals/:code/click` - Track referral click
- `POST /api/referrals/:code/form-start` - Track form start
- `GET /api/referrals/analytics` - Get referral analytics

### Ambassadors
- `POST /api/ambassadors` - Create ambassador (Admin only)
- `GET /api/ambassadors` - Get all ambassadors (Admin only)
- `GET /api/ambassadors/:id` - Get ambassador by ID
- `PATCH /api/ambassadors/:id` - Update ambassador (Admin only)
- `DELETE /api/ambassadors/:id` - Delete ambassador (Admin only)
- `GET /api/ambassadors/me/analytics` - Get ambassador analytics
- `GET /api/ambassadors/leaderboard` - Get leaderboard

### Colleges
- `POST /api/colleges` - Create college (Admin only)
- `GET /api/colleges` - Get all colleges (Admin only)
- `GET /api/colleges/:id` - Get college by ID
- `PATCH /api/colleges/:id` - Update college (Admin only)
- `DELETE /api/colleges/:id` - Delete college (Admin only)
- `GET /api/colleges/:id/analytics` - Get college analytics

### Campaigns
- `POST /api/campaigns` - Create campaign (Admin only)
- `GET /api/campaigns` - Get all campaigns (Admin only)
- `GET /api/campaigns/active` - Get active campaign
- `GET /api/campaigns/:id` - Get campaign by ID
- `PATCH /api/campaigns/:id` - Update campaign (Admin only)
- `DELETE /api/campaigns/:id` - Delete campaign (Admin only)
- `GET /api/campaigns/:id/analytics` - Get campaign analytics

### Budget
- `POST /api/budget/expenses` - Create expense (Admin only)
- `GET /api/budget/expenses` - Get all expenses (Admin only)
- `GET /api/budget/expenses/:id` - Get expense by ID
- `PATCH /api/budget/expenses/:id` - Update expense (Admin only)
- `DELETE /api/budget/expenses/:id` - Delete expense (Admin only)
- `GET /api/budget/summary` - Get budget summary

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard overview (Admin only)
- `GET /api/dashboard/registrations/daily` - Get daily registrations (Admin only)
- `GET /api/dashboard/channels` - Get channel distribution (Admin only)
- `GET /api/dashboard/colleges` - Get college performance (Admin only)
- `GET /api/dashboard/funnel` - Get registration funnel (Admin only)

## Demo Credentials

### Admin
- Email: `admin@campusgrowth.in`
- Password: `ChangeMe#2026`

### Ambassador
- Email: `nikhil1@example.com`
- Password: `Ambassador#2026`

## Features

### For Students
- Workshop landing page with detailed information
- Easy registration form with referral code support
- Registration confirmation with QR code
- Share referral link on social media

### For Ambassadors
- Personal dashboard with performance analytics
- Track registrations, clicks, and conversion rates
- View leaderboard and rankings
- Share referral link and QR code
- Monitor campaign progress

### For Admins
- Comprehensive dashboard with KPIs
- Manage ambassadors, colleges, and campaigns
- Track registrations and verify students
- Budget management and expense tracking
- Detailed analytics and reports
- CSV export functionality
- Channel performance analysis

## Database Schema

The application uses the following main entities:
- **User**: Authentication and user profiles
- **Profile**: Extended user information
- **College**: Institution information
- **Ambassador**: Campus representatives
- **Campaign**: Marketing campaigns
- **Registration**: Student registrations
- **ReferralVisit**: Referral tracking
- **CampaignChannel**: Marketing channels
- **CampaignExpense**: Budget expenses

## Development

### Adding New API Endpoints

1. Create a validator schema in `server/src/validators/`
2. Create service functions in `server/src/services/`
3. Create controller functions in `server/src/controllers/`
4. Add routes in `server/src/routes/`
5. Register routes in `server/src/app.ts`

### Adding New Frontend Pages

1. Create page component in `client/src/pages/`
2. Add route in `client/src/App.tsx`
3. Add sidebar item if needed (for dashboards)

## Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Build the TypeScript code:
   ```bash
   cd server
   npm run build
   ```
3. Run database migrations:
   ```bash
   npx prisma migrate deploy
   ```
4. Start the production server:
   ```bash
   npm start
   ```

### Frontend Deployment

1. Build the React application:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the `dist` folder to your hosting platform

## License

MIT

## Support

For issues and questions, please open an issue on the repository.
