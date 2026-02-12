# Subscription Management Dashboard

A full-stack mini SaaS admin dashboard that allows users to subscribe to plans, view their active subscriptions, and manage their profiles with role-based access control.

## Features

### Backend (Node.js + Express)
- **Authentication**: JWT with access & refresh tokens
- **Role-based Access**: Admin and user roles
- **Database**: PostgreSQL with Knex.js
- **Validation**: Joi for request validation
- **APIs**:
  - `POST /api/auth/register` - User registration
  - `POST /api/auth/login` - User login
  - `POST /api/auth/refresh` - Token refresh
  - `GET /api/plans` - Get all plans
  - `POST /api/subscribe/:planId` - Subscribe to a plan
  - `GET /api/my-subscription` - Get user's subscription
  - `GET /api/admin/subscriptions` - Admin: Get all subscriptions
  - `POST /api/cancel/:subscriptionId` - Cancel subscription

### Frontend (React + Vite)
- **State Management**: Redux Toolkit
- **Styling**: TailwindCSS
- **Routing**: React Router with protected routes
- **Pages**:
  - `/login` - User authentication
  - `/register` - User registration
  - `/plans` - Browse and subscribe to plans
  - `/dashboard` - User dashboard with subscription info
  - `/admin/subscriptions` - Admin dashboard (admin only)

## Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- Knex.js (Query Builder)
- JWT (Authentication)
- Joi (Validation)
- bcryptjs (Password hashing)

### Frontend
- React 18
- Vite
- Redux Toolkit
- React Router
- TailwindCSS
- Lucide React (Icons)
- Axios (HTTP client)

## Getting Started

### Prerequisites
- Node.js (v16+)
- PostgreSQL
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd subscription-management-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cd backend
   cp .env.example .env
   ```
   Edit `.env` with your database and JWT secrets:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=subscription_dashboard
   DB_USER=postgres
   DB_PASSWORD=your_password
   
   JWT_SECRET=your_jwt_secret_key_here
   JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_here
   JWT_EXPIRE=15m
   JWT_REFRESH_EXPIRE=7d
   
   PORT=5000
   NODE_ENV=development
   ```

4. **Set up the database**
   ```bash
   # Create database
   createdb subscription_dashboard
   
   # Run migrations
   npm run migrate
   
   # Seed sample plans
   npm run seed
   ```

5. **Start the application**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start individually:
   # Backend: cd backend && npm run dev
   # Frontend: cd frontend && npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## Database Schema

### Users Table
- `id` (UUID, Primary)
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (Enum: 'user', 'admin')
- `created_at`, `updated_at` (Timestamps)

### Plans Table
- `id` (UUID, Primary)
- `name` (String)
- `price` (Decimal)
- `features` (JSONB)
- `duration` (Integer, days)
- `active` (Boolean)
- `created_at`, `updated_at` (Timestamps)

### Subscriptions Table
- `id` (UUID, Primary)
- `user_id` (UUID, Foreign Key)
- `plan_id` (UUID, Foreign Key)
- `start_date` (Date)
- `end_date` (Date)
- `status` (Enum: 'active', 'expired', 'cancelled')
- `created_at`, `updated_at` (Timestamps)

## Sample Plans

The application comes with 4 pre-seeded plans:

1. **Starter** - $4.99/month
   - Up to 3 projects
   - Email support
   - 500MB storage
   - Basic analytics

2. **Basic** - $9.99/month
   - Up to 10 projects
   - Basic support
   - 1GB storage
   - Analytics dashboard

3. **Professional** - $29.99/month
   - Unlimited projects
   - Priority support
   - 10GB storage
   - Advanced analytics
   - Team collaboration
   - API access

4. **Enterprise** - $99.99/month
   - Unlimited everything
   - 24/7 dedicated support
   - Unlimited storage
   - Custom analytics
   - Advanced team features
   - Full API access
   - Custom integrations
   - SLA guarantee

## Usage

### For Regular Users
1. Register a new account or login
2. Browse available plans on the `/plans` page
3. Subscribe to a plan
4. View your subscription status on the `/dashboard`
5. Manage your subscription (change/cancel)

### For Admin Users
1. Login with admin credentials
2. Access all user subscriptions via `/admin/subscriptions`
3. View subscription statistics and revenue
4. Monitor subscription status across all users

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token

### Plans
- `GET /api/plans` - Get all active plans
- `GET /api/plans/:id` - Get specific plan

### Subscriptions
- `POST /api/subscribe/:planId` - Subscribe to plan (authenticated)
- `GET /api/my-subscription` - Get user's subscription (authenticated)
- `GET /api/admin/subscriptions` - Get all subscriptions (admin only)
- `POST /api/cancel/:subscriptionId` - Cancel subscription (authenticated)

## Security Features

- JWT-based authentication with refresh tokens
- Password hashing with bcryptjs
- Role-based access control
- Input validation with Joi
- CORS configuration
- Helmet.js for security headers
- SQL injection prevention with Knex.js

## Development

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

### Database Migrations
```bash
# Create new migration
npx knex migrate:make migration_name

# Run migrations
npm run migrate

# Rollback migration
npx knex migrate:rollback
```

### Database Seeding
```bash
# Run seeds
npm run seed

# Create new seed
npx knex seed:make seed_name
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
