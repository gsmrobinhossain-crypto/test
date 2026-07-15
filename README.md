# FRP Zoon - Professional FRP Unlock Platform

A full-stack web application for frpzoon.com, built with Next.js 16, PostgreSQL, and Drizzle ORM. This is a credit-based service platform for unlocking Android devices (FRP unlock service) similar to GlobalFRPTool.com.

## Features

### 🔐 Authentication System
- User registration with email/password
- Secure login with JWT sessions
- Session management with HTTP-only cookies
- New users receive 10 free credits

### 💳 Credit-Based System
- Credits-based service usage
- Transaction history tracking
- Multiple pricing tiers
- Credit purchase system (UI ready, payment integration needed)

### 📊 Dashboard
- Real-time credit balance
- Service history tracking
- Server status monitoring
- Create new unlock services
- View past service requests

### 🛠️ Services
- FRP Unlock
- Account Reset
- Mi Account Unlock
- Bootloader Unlock
- Each service costs 1 credit

### 🖥️ Server Status
- Real-time server monitoring
- Uptime percentage tracking
- Multiple server support
- Visual status indicators

### 🎨 Modern UI/UX
- Responsive design (mobile, tablet, desktop)
- Dark theme with glassmorphism effects
- Smooth animations and transitions
- Professional gradient backgrounds
- Tailwind CSS styling

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: JWT with jose
- **Validation**: Zod
- **Styling**: Tailwind CSS
- **Password Hashing**: bcryptjs

## Database Schema

### Users Table
- id, email, password (hashed), fullName
- credits (default: 10 for new users)
- role (user/admin)
- isActive, createdAt, updatedAt

### Services Table
- id, userId, deviceModel, serviceType
- status (pending/processing/completed/failed)
- creditsUsed, imei, notes
- createdAt, completedAt

### Transactions Table
- id, userId, type (purchase/usage/refund)
- amount, description, createdAt

### Pricing Plans Table
- id, name, credits, price
- popular, features (JSON), isActive

### Server Status Table
- id, serverName, status
- uptime, lastChecked

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:
   ```
   DATABASE_URL=postgresql://user:password@host:5432/database
   JWT_SECRET=your-secret-key-here
   ```

4. Push the database schema:
   ```bash
   npx drizzle-kit push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## API Routes

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Services
- `POST /api/services` - Create new service
- `GET /api/services` - Get user services

### Server Status
- `GET /api/server-status` - Get server status

### Pricing
- `GET /api/pricing` - Get pricing plans

## Pages

- `/` - Landing page with features, stats, and CTA
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - User dashboard (protected)
- `/pricing` - Pricing plans page

## Key Features Implementation

### Credit System
- Users start with 10 free credits
- Each service costs 1 credit
- Credits are deducted when service is created
- Transaction history is tracked
- Automatic refund if service fails (logic ready)

### Service Creation
- User selects service type
- Enters device model and optional IMEI
- System checks credit balance
- Creates service record
- Deducts credits
- Records transaction

### Security
- Passwords are hashed with bcryptjs
- JWT tokens stored in HTTP-only cookies
- Protected routes redirect to login
- Session validation on each request
- Role-based access control ready

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Admin panel for service management
- Service status updates (webhook system)
- Email notifications
- API key generation for resellers
- Advanced analytics dashboard
- Multi-language support
- Device model autocomplete
- IMEI validation
- Bulk service operations

## Domain

This application is designed for **frpzoon.com**

## License

This project is built for FRP Zoon, inspired by professional FRP unlock services.

## Support

For support, please contact your administrator or open an issue in the repository.
