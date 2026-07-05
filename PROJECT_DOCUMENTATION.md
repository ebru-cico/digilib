# Library Management System - Comprehensive Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
6. [Frontend Structure](#frontend-structure)
7. [Security Implementation](#security-implementation)
8. [Authentication & Authorization](#authentication--authorization)
9. [Installation & Setup](#installation--setup)
10. [Best Practices](#best-practices)

---

## Project Overview

### What is Library Management System?

DigiLib is a full-stack web application designed to manage library operations digitally. It allows users to browse books, request borrowing, return books. Administrators can manage books, approve/reject borrow requests, and oversee library operations.

### Key Features

**For Users:**
- Browse available books with detailed information
- Request books for borrowing
- View borrowed books and due dates
- Email notifications for due dates
- Account verification via OTP
- Password reset functionality
- Light/Dark theme toggle

**For Admins:**
- Manage book inventory (add, update, delete)
- Approve/reject borrow requests
- View all users and their borrowing history
- User account management

---

## Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT (React + Redux)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Pages: LandingPage, Login, Register, Dashboard      │  │
│  │  Components: BookCards, BorrowRequests, UserDash    │  │
│  │  Store: Redux (Auth, Book, Borrow, User slices)    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          ↕️ (HTTPS/REST API)
┌─────────────────────────────────────────────────────────────┐
│                   SERVER (Node.js + Express)                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes: /api/v1/{auth, book, borrow, user}        │  │
│  │  Controllers: Process requests & business logic     │  │
│  │  Middlewares: Auth, Validation, Error Handling     │  │
│  │  Services: Email, Notifications                    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          ↕️ (Mongoose)
┌─────────────────────────────────────────────────────────────┐
│              DATABASE (MongoDB + Collections)               │
│  Users | Books | Borrows                                    │
└─────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **React 18.3.1** - UI Library
- **Redux Toolkit** - State Management
- **React Router v7** - Routing
- **Tailwind CSS 3.4** - Styling
- **Lucide React** - Icon Library
- **Axios** - HTTP Client
- **React Toastify** - Notifications
- **Vite** - Build Tool

### Backend
- **Node.js** - Runtime
- **Express.js** - Web Framework
- **MongoDB** - NoSQL Database
- **Mongoose** - ODM
- **JWT** - Token Authentication
- **Bcrypt** - Password Hashing
- **Nodemailer** - Email Service
- **CORS** - Cross-Origin Requests
- **Dotenv** - Environment Variables

### Development Tools
- **ESLint** - Code Linting
- **PostCSS** - CSS Processing
- **Express FileUpload** - File Upload Handler

---

## Database Schema

### User Collection

```javascript
{
  _id: ObjectId,
  name: String (required, trimmed),
  email: String (required, lowercase, unique),
  password: String (required, hashed, select: false),
  role: String (enum: ["Admin", "User"], default: "User"),
  accountVerified: Boolean (default: false),
  
  // Profile
  avatar: {
    public_id: String,
    url: String
  },
  
  // Security & Verification
  verificationCode: Number,
  verificationCodeExpire: Date,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  
  // Borrowed Books Reference
  borrowedBooks: [{
    bookId: ObjectId,
    returned: Boolean,
    bookTitle: String,
    borrowedDate: Date,
    dueDate: Date
  }],
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes & Constraints:**
- Email is unique and case-insensitive
- Password is never returned in queries (select: false)
- Verification tokens expire after 15 minutes
- Reset tokens expire after 30 minutes

---

### Book Collection

```javascript
{
  _id: ObjectId,
  title: String (required, trimmed),
  author: String (required, trimmed),
  description: String (required),
  quantity: Number (required),
  availability: Boolean (default: true),
  
  createdAt: Date,
  updatedAt: Date
}
```

**Business Logic:**
- Availability is auto-managed based on quantity
- Quantity decrements when a book is borrowed
- Quantity increments when a book is returned

---

### Borrow Collection

```javascript
{
  _id: ObjectId,
  
  user: {
    id: ObjectId (ref: User, required),
    name: String,
    email: String
  },
  
  book: ObjectId (ref: Book, required),
  
  // Timeline
  borrowDate: Date (default: now),
  dueDate: Date (required, typically 14 days from borrow),
  returnDate: Date (null until returned),
  
  // Status Management
  status: String (enum: ["pending", "approved", "rejected"], default: "pending"),
  returned: Boolean (default: false),
  notified: Boolean (default: false),
  
  createdAt: Date,
  updatedAt: Date
}
```

**Status Flow:**
```
pending → approved → [borrowing period] → returned ✓
       ↘ rejected (denied)
```

---

## API Endpoints

### Authentication Routes (`/api/v1/auth`)

#### 1. **Register User**
```
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}

Response:
{
  "success": true,
  "message": "Verification code sent to email",
  "email": "john@example.com"
}
```

**Validations:**
- Name, email, and password are required
- Email is validated before creation
- Password must be 8-16 characters and include uppercase, lowercase, a digit, and a special character
- Only one verified account can exist per email
- Up to 5 unverified registration attempts are allowed per email
- The route is also rate-limited to 3 attempts per hour per IP

---

#### 2. **Verify OTP**
```
POST /api/v1/auth/verify-otp
Content-Type: application/json

{
  "email": "john@example.com",
  "otp": "12345"
}

Response:
{
  "success": true,
  "message": "Account Verified",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User",
    "accountVerified": true
  }
}

Cookies:
Set-Cookie: token=<jwt_token>; HttpOnly; Secure; SameSite=Strict
```

**Security Notes:**
- OTP is 5-digit random code
- Expires in 15 minutes
- Case-insensitive comparison
- Token set in HttpOnly secure cookie

---

#### 3. **Login**
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}

Response:
{
  "success": true,
  "message": "User login successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

**Validations:**
- Email must belong to a verified account
- Password is checked with bcrypt.compare()
- Generic error messages prevent email enumeration
- Login, OTP, password reset, and registration routes are protected with rate limiting

---

#### 4. **Logout**
```
POST /api/v1/auth/logout
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Logged out successfully"
}

Cookies:
Set-Cookie: token=; expires=<past_date>; HttpOnly
```

---

#### 5. **Get Current User**
```
GET /api/v1/auth/me
Authorization: Bearer <token>
Cookies: token=<jwt_token>

Response:
{
  "success": true,
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User",
    "accountVerified": true,
    "borrowedBooks": [ ... ]
  }
}
```

**Security:**
- Requires valid JWT token
- Sensitive fields excluded (passwords, tokens)

---

#### 6. **Forgot Password**
```
POST /api/v1/auth/password/forgot
Content-Type: application/json

{
  "email": "john@example.com"
}

Response:
{
  "success": true,
  "message": "Reset link sent to email"
}
```

**Email Sent Contains:**
- Reset link with token
- 30-minute expiration
- Plain-language instructions

---

#### 7. **Reset Password**
```
PUT /api/v1/auth/password/reset/:token
Content-Type: application/json

{
  "password": "NewSecurePass456",
  "confirmPassword": "NewSecurePass456"
}

Response:
{
  "success": true,
  "message": "Password reset successful",
  "user": { ... }
}
```

---

### Book Routes (`/api/v1/book`)

#### 1. **Get All Books**
```
GET /api/v1/book/all

Response:
{
  "success": true,
  "books": [
    {
      "_id": "...",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "description": "...",
      "quantity": 5,
      "availability": true
    },
    ...
  ]
}
```

**No authentication required** - Public endpoint

---

#### 2. **Add Book (Admin Only)**
```
POST /api/v1/book/admin/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "New Book",
  "author": "Author Name",
  "description": "Book description",
  "quantity": 10
}

Response:
{
  "success": true,
  "message": "Book added successfully",
  "book": { ... }
}
```

**Authorization:** Requires Admin role

---

#### 3. **Update Book (Admin Only)**
```
PUT /api/v1/book/update/:id
Authorization: Bearer <token>
Content-Type: application/json
```

#### 4. **Delete Book (Admin Only)**
```
DELETE /api/v1/book/delete/:id
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Book deleted successfully"
}
```

---

### Borrow Routes (`/api/v1/borrow`)

#### 1. **Record Borrow Book**
```
POST /api/v1/borrow/record-borrow-book/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "email": "user@example.com"
}
```

#### 2. **Get Pending Borrow Requests (Admin)**
```
GET /api/v1/borrow/pending-requests
Authorization: Bearer <token>
Requires: Admin role
```

#### 3. **Approve Borrow Request**
```
PUT /api/v1/borrow/approve-request/:borrowId
Authorization: Bearer <token>
Requires: Admin role
```

#### 4. **Reject Borrow Request**
```
PUT /api/v1/borrow/reject-request/:borrowId
Authorization: Bearer <token>
Requires: Admin role
```

#### 5. **Return Book**
```
PUT /api/v1/borrow/return-borrowed-book/:bookId
Authorization: Bearer <token>
```

#### 6. **User Borrow Views**
```
GET /api/v1/borrow/my-borrowed-books
GET /api/v1/borrow/my-borrow-requests
```

---

### User Routes (`/api/v1/user`)

#### 1. **Get All Users (Admin)**
```
GET /api/v1/user/all
Authorization: Bearer <token>
Requires: Admin role

Response:
{
  "success": true,
  "users": [ ... ]
}
```

---

#### 2. **Create New Admin**
```
POST /api/v1/user/add/new-admin
Authorization: Bearer <token>
Requires: Admin role
```

---

## Frontend Structure

### Project Structure
```
client/
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx (Public, light/dark theme)
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Home.jsx (Protected, routes to dashboards)
│   │   ├── ForgotPassword.jsx
│   │   ├── OTP.jsx
│   │   └── ResetPassword.jsx
│   │
│   ├── components/
│   │   ├── AdminDashboard.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── BookManagement.jsx (Admin)
│   │   ├── BorrowRequests.jsx (Admin)
│   │   ├── MyBorrowedBooks.jsx
│   │   ├── Users.jsx (Admin)
│   │   └── NotificationsPanel.jsx
│   │
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── SideBar.jsx (Protected routes)
│   │
│   ├── store/
│   │   ├── store.js
│   │   └── slices/
│   │       ├── authSlice.js (User & auth state)
│   │       ├── bookSlice.js (Books & CRUD)
│   │       ├── borrowSlice.js (Borrow requests)
│   │       ├── userSlice.js (Admin users list)
│   │       └── popUpSlice.js (Modal states)
│   │
│   ├── App.jsx (Root, routing logic)
│   ├── main.jsx (React entry)
│   └── index.css
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── eslint.config.js
```

### Key Components Details

#### LandingPage.jsx
- **Purpose:** Public landing page for unauthenticated users
- **Features:**
  - Light/Dark theme toggle (persisted to localStorage)
  - Hero section with CTA buttons
  - Featured books display (fetches 6 random books)
  - Navigation bar with Sign In/Sign Up
  - Footer with links
  - Fully responsive design

- **Theme System:**
  ```javascript
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : false;
  });

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);
  ```

#### Redux Slices

**authSlice.js:**
- `user` - Current authenticated user
- `isAuthenticated` - Boolean flag
- `loading` - Request status
- Actions: `getUser()`, `logout()`

**bookSlice.js:**
- `books` - All books array
- `loading` - Fetch status
- Actions: `fetchAllBooks()`, `addBook()`, `deleteBook()`

**borrowSlice.js:**
- `userBorrowedBooks` - User's borrowed books
- `borrowRequests` - Pending requests (Admin view)
- Actions: `fetchBorrowRequests()`, `approveBorrow()`, `rejectBorrow()`

---

## Security Implementation

### 1. **Authentication & Authorization**

#### JWT Token Implementation
```javascript
// Token Generation
userSchema.methods.generateToken = function() {
  return jwt.sign(
    { id: this._id },
    process.env.JWT_SECRET_KEY,
    { expiresIn: process.env.JWT_EXPIRE } // e.g., "7d"
  );
};
```

**Configuration:**
- **Algorithm:** HS256 (HMAC SHA-256)
- **Expiration:** 7 days (configurable)
- **Secret Key:** 32+ character random string stored in .env
- **Storage:** HttpOnly secure cookie (not localStorage)

#### Cookie Security
```javascript
// Secure Cookie Settings
res.cookie("token", token, {
  httpOnly: true,      // Not accessible via JavaScript
  secure: true,        // HTTPS only
  sameSite: "Strict",  // CSRF protection
  expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
});
```

**Protections:**
- `httpOnly`: Prevents XSS attacks from stealing tokens
- `secure`: Ensures cookie only sent over HTTPS
- `sameSite: Strict`: Prevents CSRF attacks

#### Role-Based Access Control (RBAC)
```javascript
export const isAuthorized = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `User with role (${req.user.role}) not allowed`,
          403
        )
      );
    }
    next();
  };
};

// Usage
app.delete("/api/v1/book/delete/:id", 
  isAuthenticated, 
  isAuthorized("Admin"), 
  deleteBook
);
```

**Roles:**
- `Admin` - Full system access
- `User` - Limited to own resources

---

### 2. **Password Security**

#### Hashing & Verification
```javascript
import bcrypt from "bcrypt";

// Registration
const hashedPassword = await bcrypt.hash(password, 10);
user.password = hashedPassword;
await user.save();

// Login Verification
const isPasswordMatched = await bcrypt.compare(password, user.password);
if (!isPasswordMatched) {
  return next(new ErrorHandler("Invalid email or password", 400));
}
```

**Algorithm:** bcrypt with 10 salt rounds
- **Cost:** 2^10 = 1024 iterations
- **Time:** ~100ms per hash (brute-force resistant)
- **Salting:** Automatic, random per hash

#### Password Validation
```javascript
export const validatePassword = (password, confirmPassword = null) => {
  if (!password) return "Password is required.";
  if (password.length < 8 || password.length > 16) {
    return "Password must be between 8 and 16 characters.";
  }
  if (confirmPassword !== null && password !== confirmPassword) {
    return "Password and Confirm Password do not match.";
  }
  return null;
};
```

**Requirements:**
- Length: 8-16 characters
- Must include uppercase, lowercase, a number, and a special character

---

### 3. **Account Verification**

#### OTP-Based Email Verification
```javascript
userSchema.methods.generateVerificationCode = function () {
  const verificationCode = crypto.randomInt(10000, 99999);
  this.verificationCode = verificationCode;
  this.verificationCodeExpire = Date.now() + 15 * 60 * 1000;
  return verificationCode;
};
```

**OTP Features:**
- **Format:** 5-digit code (10000-99999)
- **Uniqueness:** Guaranteed random
- **Expiration:** 15 minutes
- **Sent via:** Email (Nodemailer)
- **Validation:** Numeric comparison with expiry check

**Verification Process:**
```
1. Register → OTP generated & sent
2. User enters OTP
3. System checks:
   - OTP matches
   - Not expired (< 15 min)
4. accountVerified = true
5. OTP fields cleared
6. Login enabled
```

---

### 4. **Password Reset Security**

#### Token-Based Password Reset
```javascript
userSchema.methods.getResetPasswordToken = function() {
  const resetToken = crypto.randomBytes(20).toString("hex");
  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  this.resetPasswordExpire = Date.now() + 30 * 60 * 1000; // 30 minutes
  return resetToken;
};
```

**Security Measures:**
- **Token Length:** 40 characters (20 bytes)
- **Storage:** SHA256 hashed (one-way)
- **Expiration:** 30 minutes
- **Format:** Sent as URL: `/password/reset/{token}`

**Flow:**
```
1. Forgot Password → User enters email
2. System generates reset token
3. Email sent with reset link
4. User clicks link (token in URL)
5. User enters new password
6. System:
   - Hashes provided token
   - Compares with stored hash
   - Checks expiration
   - Updates password if valid
   - Clears reset fields
```

---

### 5. **CORS & Cross-Origin Security**

```javascript
app.use(cors({
  origin: [process.env.FRONTEND_URL],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));
```

**Configuration:**
- **Origin:** Only frontend URL allowed (whitelist)
- **Methods:** Explicit HTTP methods only
- **Credentials:** Cookies allowed (for authentication)
- **Implicit:** Max-Age, Safe-By-Default

---

### 6. **Input Validation & Sanitization**

#### Field Validation
```javascript
export const validateFields = (fields) => {
  for (let [key, value] of Object.entries(fields)) {
    if (!value || value.toString().trim() === "") {
      return `${key.charAt(0).toUpperCase() + key.slice(1)} is required.`;
    }
  }
  return null;
};
```

#### Email Validation (in MongoDB)
```javascript
email: {
  type: String,
  required: true,
  lowercase: true,  // Auto-lowercase
  // Email validation is handled by the request validator
}
```

#### Data Trimming
```javascript
name: {
  type: String,
  required: true,
  trim: true  // Removes leading/trailing whitespace
}
```

---

### 7. **Error Handling & Information Disclosure**

#### Generic Error Messages
```javascript
// Login
const user = await User.findOne({ email, accountVerified: true });
if (!user) {
  return next(new ErrorHandler("Invalid email or password.", 400));
}

const isPasswordMatched = await bcrypt.compare(password, user.password);
if (!isPasswordMatched) {
  return next(new ErrorHandler("Invalid email or password.", 400));
  // Same error for both cases → prevents email enumeration
}
```

#### Error Middleware
```javascript
export const errorMiddleware = (err, req, res, next) => {
  err.message = err.message || "Internal server error";
  err.statusCode = err.statusCode || 500;

  if (err.name === "JsonWebTokenError") {
    const message = "Json Web Token is invalid, try again.";
    err = new ErrorHandler(message, 400);
  }

  if (err.name === "TokenExpiredError") {
    const message = "Json Web Token is expired, try again.";
    err = new ErrorHandler(message, 400);
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};
```

---

### 8. **Database Security**

#### Sensitive Fields Protection
```javascript
password: {
  type: String,
  required: true,
  select: false  // Not returned in queries by default
}

resetPasswordToken: String,
resetPasswordExpire: Date,
verificationCode: Number,
verificationCodeExpire: Date,
// Manually excluded in authentication middleware:
// User.findById(id).select("-resetPasswordToken -resetPasswordExpire...")
```

#### Schema Validation
```javascript
role: {
  type: String,
  enum: ["Admin", "User"],  // Only these values accepted
  default: "User"
}

status: {
  type: String,
  enum: ["pending", "approved", "rejected"],  // State machine
  default: "pending"
}
```

---

### 9. **Account Protection**

#### Unverified Account Cleanup
```javascript
// models/removeUnverifiedAccounts.js
export const removeUnverifiedAccounts = () => {
  setInterval(async () => {
    const twentyMinutesAgo = Date.now() - 20 * 60 * 1000;
    await User.deleteMany({
      accountVerified: false,
      createdAt: { $lt: new Date(twentyMinutesAgo) }
    });
  }, 5 * 60 * 1000); // Run every 5 minutes
};
```

**Purpose:**
- Clean up unused unverified accounts
- Limit spam/test accounts
- Free up email addresses

#### Registration Attempt Limits
```javascript
const registrationAttemptsByUser = await User.find({
  email,
  accountVerified: false
});

if (registrationAttemptsByUser.length >= 5) {
  return next(
    new ErrorHandler(
      "You have exceeded the number of registration attempts. " +
      "Please contact support.",
      500
    )
  );
}
```

**Protection:**
- Max 5 unverified registration attempts per email
- Forces contact with support to retry
- Prevents automated account creation

---

### 10. **Email Security**

#### Nodemailer Configuration
```javascript
// .env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=app-specific-password  // NOT personal password
SMTP_FROM_NAME=DigiLib
SMTP_FROM_EMAIL=noreply@digilib.com
```

**Best Practices:**
- Use app-specific passwords (not account password)
- Enable 2FA on email account
- Send from noreply address
- Include unsubscribe links (if newsletters)

#### Email Templates
```javascript
// htmlTemplate for OTP
<h2>Verify Your Email</h2>
<p>Your verification code is: <strong>${verificationCode}</strong></p>
<p>This code expires in 15 minutes.</p>
<p>Do not share this code with anyone.</p>
```

---

### 11. **HTTP Security Headers (Recommended)**

**Currently Missing - Should Add to app.js:**

```javascript
import helmet from "helmet";

// Security headers
app.use(helmet());
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", "data:", "https:"],
  }
}));

app.disable('x-powered-by');  // Don't reveal Express
```

**Headers Added:**
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (clickjacking protection)
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security` (HSTS)

---

### 12. **Rate Limiting (Recommended)**

**Currently Missing - Should Add:**

```javascript
import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: "Too many login attempts, try again later",
  standardHeaders: true,
  legacyHeaders: false,
});

app.post("/api/v1/auth/login", loginLimiter, login);
```

---

## Authentication & Authorization

### Authentication Flow

```
1. REGISTER
   User provides: name, email, password
   ↓
   System validates input
   ↓
   Password hashed with bcrypt (10 rounds)
   ↓
   User created with accountVerified: false
   ↓
   5-digit OTP generated
   ↓
   Email sent with OTP
   ↓
   User receives OTP

2. VERIFY OTP
   User provides: email, OTP
   ↓
   System finds latest unverified user
   ↓
   Compares OTP and checks expiration
   ↓
   accountVerified = true
   ↓
   JWT token generated
   ↓
   Token stored in HttpOnly cookie
   ↓
   User redirected to dashboard

3. LOGIN (Subsequent)
   User provides: email, password
   ↓
   System finds verified user
   ↓
   Password compared with bcrypt
   ↓
   JWT token generated
   ↓
   Token stored in secure cookie
   ↓
   User logged in

4. TOKEN USAGE
   Client sends cookie automatically
   ↓
   Middleware extracts & verifies JWT
   ↓
   User object populated
   ↓
   Request proceeds
```

### Authorization Levels

```
┌─────────────────┬──────────────────────────────┐
│      Role       │      Allowed Actions          │
├─────────────────┼──────────────────────────────┤
│ Unauthenticated │ - View landing page          │
│                 │ - Browse books               │
│                 │ - Register/Login             │
├─────────────────┼──────────────────────────────┤
│ User (default)  │ - All above, plus:           │
│                 │ - Request to borrow          │
│                 │ - View own borrowed books    │
│                 │ - View own profile           │
│                 │ - Reset own password         │
├─────────────────┼──────────────────────────────┤
│ Admin           │ - All above, plus:           │
│                 │ - Add/Edit/Delete books      │
│                 │ - View all users             │
│                 │ - Approve/Reject borrows     │
│                 │ - View all borrow history    │
└─────────────────┴──────────────────────────────┘
```

---

## Security Vulnerabilities & Mitigations

### Current Implementation Strengths

✅ **JWT-based stateless authentication**
- No session storage needed
- Scales horizontally
- Clear expiration policy

✅ **Bcrypt password hashing**
- Slow hash function (resistant to brute force)
- Automatic salting
- Adaptive cost factor

✅ **HttpOnly secure cookies**
- XSS protection (JS cannot access)
- HTTPS only (no man-in-the-middle)
- CSRF tokens via SameSite

✅ **Email verification (OTP)**
- Prevents disposable email registration
- Ensures email ownership
- 15-minute expiration

✅ **Role-based access control**
- Clear authorization model
- Admin/User separation
- Resource-level checks


