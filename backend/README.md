# Multi-Tenant Feature Flag Management System

## What it does
This project is a SaaS-like feature flag management system with three roles:
- Super Admin creates and manages organizations
- Organization Admins manage feature flags (on/off) for their organization
- End Users can check whether a specific feature is enabled for their organization

## Tech Stack
- **Backend:** Node.js with Express.js
- **Database:** SQLite (better-sqlite3)
- **Frontend:** Plain HTML/JavaScript
- **Authentication:** Custom JWT implementation with bcrypt password hashing

## Project Structure
feature-flag-system/
├── backend/
│   ├── src/
│   │   ├── db/database.js        # Database setup and schema
│   │   ├── middleware/auth.js    # JWT verification middleware
│   │   └── routes/
│   │       ├── authr.js          # Login and signup routes
│   │       ├── organizations.js  # Organization management
│   │       └── flags.js          # Feature flag management
│   ├── .env                      # Environment variables
│   └── server.js                 # Express server entry point
├── super-admin-frontend/index.html
├── admin-frontend/index.html
└── user-frontend/index.html
## Setup Instructions

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Create `.env` file in backend folder
PORT=3000
JWT_SECRET=supersecretkey123
SUPER_ADMIN_EMAIL=admin@system.com
SUPER_ADMIN_PASSWORD=admin123
### 3. Start the server
```bash
node server.js
```

### 4. Open frontends
- Super Admin: open `super-admin-frontend/index.html` in browser
- Org Admin: open `admin-frontend/index.html` in browser
- End User: open `user-frontend/index.html` in browser

## API Endpoints

### Auth
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/login | Login for super admin and org admin |
| POST | /api/auth/signup | Signup for org admin |

### Organizations
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/orgs | Create organization (super admin only) |
| GET | /api/orgs | List all organizations (super admin only) |

### Feature Flags
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/flags | Create flag (org admin only) |
| GET | /api/flags | Get all flags (org admin only) |
| PUT | /api/flags/:id | Enable/disable flag (org admin only) |
| DELETE | /api/flags/:id | Delete flag (org admin only) |
| GET | /api/flags/check | Check flag status (public) |

## Design Decisions

### Why JWT?
JWT is stateless — server stores nothing. User role and org_id are encoded inside the token itself. This makes it scalable and efficient.

### Why SQLite?
Simple, zero configuration, single file database. Perfect for this assignment scope. Can easily be replaced with PostgreSQL for production.

### Why separate frontends?
Each role has a completely separate interface matching the assignment requirements. Super admin, org admin and end user have different needs and different access levels.

## What I would improve with more time
- Add email verification on signup
- Add password reset feature
- Add token refresh mechanism
- Add pagination for large lists
- Add better error messages
- Deploy to cloud

## Super Admin Credentials
Email: admin@system.com
Password: admin123