# DigiLib - Library Management System

A modern, secure full-stack web application for managing library operations with user-friendly interface and robust security features.

## 🎯 Features

### User Features
- 📚 Browse library books with detailed information
- 🔐 Secure registration with email OTP verification
- 📝 Request books for borrowing
- 📊 Track borrowed books and due dates
-  Email notifications for due dates
- 🌙 Light/Dark theme toggle with persistence
- 🔑 Secure password reset via email

### Admin Features
- 📖 Manage book inventory (add, update, delete)
- ✅ Approve/reject borrow requests
- 👥 View all users and their activity
- 🎛️ User account management

---

## 🏗️ Project Structure

```
LibraryManagement/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── pages/         # Page components (Login, Register, Dashboard, etc.)
│   │   ├── components/    # Reusable UI components
│   │   ├── layout/        # Header and Sidebar
│   │   ├── store/         # Redux state management
│   │   └── App.jsx        # Root component with routing
│   └── package.json
│
├── server/                 # Express backend
│   ├── controllers/        # Business logic
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middlewares/        # Auth, error handling
│   ├── services/          # Email, notifications
│   ├── utils/             # Helpers, validators
│   ├── config/
│   │   └── config.env     # Environment variables
│   └── package.json
│
├── PROJECT_DOCUMENTATION.md   # Comprehensive system documentation
├── SECURITY_REFERENCE.md      # Security quick reference
└── README.md                  # This file
```

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - UI Library
- **Redux Toolkit** - State Management
- **React Router v7** - Client-side Routing
- **Tailwind CSS** - Utility-first Styling
- **Vite** - Build Tool
- **Axios** - HTTP Client

### Backend
- **Node.js + Express** - Server Framework
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **Bcrypt** - Password Hashing
- **Nodemailer** - Email Service
- **CORS** - Cross-origin Resource Sharing

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 14.0
- MongoDB >= 4.0
- npm or yarn

### Backend Setup

```bash
cd server
npm install

# Create config/config.env with your settings
echo "PORT=4000" > config/config.env
echo "FRONTEND_URL=http://localhost:5173" >> config/config.env
echo "MONGODB_URI=mongodb://localhost:27017/library-management" >> config/config.env
echo "JWT_SECRET_KEY=your-32-character-secret-key" >> config/config.env
echo "JWT_EXPIRE=7d" >> config/config.env
# Add SMTP settings for email functionality...

npm start
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 📚 Documentation

### Full Documentation
See [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md) for:
- Complete system architecture
- Database schema details
- All API endpoints with examples
- Frontend structure and components
- Detailed security implementation
- Installation and deployment guide
- Best practices and recommendations

### Security Reference
See [SECURITY_REFERENCE.md](./SECURITY_REFERENCE.md) for:
- Quick security overview
- Authentication and authorization details
- Security layers and protections
- Validation rules
- Vulnerability matrix
- Incident response procedures
- Deployment security checklist

---

## 🔐 Security Highlights

### Authentication
- ✅ JWT-based stateless authentication
- ✅ HttpOnly secure cookies (XSS protection)
- ✅ Email verification with OTP
- ✅ Password reset via email token
- ✅ 7-day token expiration

### Password Security
- ✅ Bcrypt hashing with 10 salt rounds (~100ms)
- ✅ 8-16 character requirement
- ✅ Timing-safe password comparison
- ✅ Never stored as plaintext

### Authorization
- ✅ Role-based access control (Admin/User)
- ✅ Middleware-enforced permissions
- ✅ Resource ownership validation
- ✅ Protected admin endpoints

### Data Protection
- ✅ CORS whitelisting (frontend URL only)
- ✅ Input validation and sanitization
- ✅ Sensitive fields excluded from queries
- ✅ Generic error messages (no info disclosure)
- ✅ Rate limiting for registration, login, password reset, and OTP verification
- ✅ Automatic cleanup of unverified accounts every 5 minutes

---

## 🔌 API Routes

### Authentication
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/verify-otp` - Verify email with OTP
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/logout` - Logout user
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/password/forgot` - Request password reset
- `PUT /api/v1/auth/password/reset/:token` - Reset password

### Books
- `GET /api/v1/book/all` - Get all books (public)
- `POST /api/v1/book/admin/add` - Add book (admin only)
- `PUT /api/v1/book/update/:id` - Update book (admin only)
- `DELETE /api/v1/book/delete/:id` - Delete book (admin only)

### Borrowing
- `POST /api/v1/borrow/record-borrow-book/:id` - Record a borrow
- `GET /api/v1/borrow/my-borrowed-books` - Get current user's borrowed books
- `GET /api/v1/borrow/my-borrow-requests` - Get current user's borrow requests
- `GET /api/v1/borrow/pending-requests` - Get pending requests (admin)
- `PUT /api/v1/borrow/approve-request/:borrowId` - Approve request (admin)
- `PUT /api/v1/borrow/reject-request/:borrowId` - Reject request (admin)
- `PUT /api/v1/borrow/return-borrowed-book/:bookId` - Return borrowed book

### Users
- `GET /api/v1/user/all` - Get all users (admin)
- `POST /api/v1/user/add/new-admin` - Create a new admin (admin only)

---

## 🎨 Pages & Components

### Public Pages
- **LandingPage** - Marketing/onboarding page with featured books
- **Login** - User login with email/password
- **Register** - User registration with OTP verification
- **ForgotPassword** - Password reset initiation
- **OTP** - Email verification
- **ResetPassword** - New password entry

### Protected Pages
- **Dashboard** - Routes to user or admin dashboard
- **UserDashboard** - User's borrowed books and profile
- **AdminDashboard** - Admin overview and stats

### Admin Components
- **BookManagement** - Add/edit/delete books
- **Users** - View all users
- **BorrowRequests** - Approve/reject requests

---

## 📊 Database Models

### User
```javascript
{
  name, email, password (hashed),
  role (Admin/User),
  accountVerified,
  avatar,
  borrowedBooks,
  verificationCode, resetPasswordToken (with expiry),
  createdAt, updatedAt
}
```

### Book
```javascript
{
  title, author, description,
  quantity, availability,
  createdAt, updatedAt
}
```

### Borrow
```javascript
{
  user (id, name, email),
  book,
  borrowDate, dueDate, returnDate,
  status (pending/approved/rejected),
  returned, notified,
  createdAt, updatedAt
}
```

---

## 🚨 Common Issues & Solutions

### Backend won't start
```bash
# Check MongoDB is running
mongod

# Verify port 4000 is not in use
lsof -i :4000

# Check .env configuration
cat server/config/config.env
```

### Email not sending
```bash
# Verify SMTP settings in config.env
# Use app-specific password (not personal password)
# Enable less secure apps if using Gmail
# Check SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
```

### Frontend can't connect to backend
```bash
# Check CORS_ORIGIN in backend matches frontend URL
# Verify backend is running on port 4000
# Check network tab in browser DevTools
```

### MongoDB connection error
```bash
# Start MongoDB service
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in config.env with your connection string
```

---

## 📦 Dependencies

### Frontend (client/package.json)
```json
{
  "react": "^18.3.1",
  "redux": "^2.5.0",
  "react-router": "^7.1.1",
  "tailwindcss": "^3.4.17",
  "axios": "^1.7.9",
  "vite": "^6.0.5"
}
```

### Backend (server/package.json)
```json
{
  "express": "^4.x",
  "mongoose": "^7.x",
  "jsonwebtoken": "^9.x",
  "bcryptjs": "^2.x",
  "nodemailer": "^6.x",
  "cors": "^2.x",
  "dotenv": "^16.x"
}
```

---

## 🔄 Authentication Flow

```
1. USER REGISTRATION
   ↓
   Email + OTP Sent
   ↓
   User Verifies OTP
   ↓
   Account Activated
   ↓
   JWT Token Generated

2. USER LOGIN
   ↓
   Email + Password Submitted
   ↓
   Password Verified (bcrypt)
   ↓
   JWT Token Generated
   ↓
   Token Stored in HttpOnly Cookie

3. AUTHENTICATED REQUESTS
   ↓
   Client Sends Cookie Automatically
   ↓
   Middleware Extracts & Verifies JWT
   ↓
   User ID Populated
   ↓
   Request Proceeds
```

---

## 🧪 Testing

```bash
# Unit tests
npm run test

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

---

## 📝 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:4000/api/v1
```

### Backend (config/config.env)
```
PORT=4000
FRONTEND_URL=http://localhost:5173

MONGODB_URI=mongodb://localhost:27017/library-management

JWT_SECRET_KEY=<32+ character random string>
JWT_EXPIRE=7d

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM_NAME=DigiLib
SMTP_FROM_EMAIL=noreply@digilib.com

CLOUDINARY_NAME=<optional>
CLOUDINARY_API_KEY=<optional>
CLOUDINARY_API_SECRET=<optional>
```

---

## 🌐 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy to Vercel from build/ directory
```

### Backend (Heroku/Railway)
```bash
cd server
# Set environment variables in hosting platform
git push # Automatically deployed
```

### Production Checklist
- [ ] HTTPS enabled
- [ ] Strong JWT secret key
- [ ] Database backups configured
- [ ] Email service verified
- [ ] CORS configured for production domain
- [ ] Logging and monitoring enabled
- [ ] Error tracking setup (Sentry)

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/new-feature`
2. Commit changes: `git commit -am 'Add new feature'`
3. Push to branch: `git push origin feature/new-feature`
4. Submit pull request

### Code Standards
- Follow ESLint rules (frontend and backend)
- Use meaningful variable/function names
- Add comments for complex logic
- Test before submitting PR

---

## 📄 License

This project is proprietary. Unauthorized copying or distribution is prohibited.

---

## 👥 Team

**Development:** Ebru  
**Documentation:** Complete system and security documentation included

---

## 📞 Support

For issues or questions:
1. Check [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)
2. Check [SECURITY_REFERENCE.md](./SECURITY_REFERENCE.md)
3. Review console logs (frontend) or server logs (backend)
4. Contact: support@digilib.com

---

## 🔐 Security Policy

For security vulnerabilities:
- **DO NOT** publicly disclose
- Email: security@digilib.com
- Provide: Description, reproduction steps, impact
- We'll respond within 48 hours
- Coordinated disclosure: 90-day window

---

## 📚 Learn More

- [Full Project Documentation](./PROJECT_DOCUMENTATION.md)
- [Security Reference Guide](./SECURITY_REFERENCE.md)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [OWASP Security Guidelines](https://owasp.org)

---

**Version:** 1.0.0  
**Last Updated:** May 2026  
**Status:** Production Ready  

Happy coding! 🚀
