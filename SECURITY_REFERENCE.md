# SECURITY REFERENCE GUIDE - DigiLib

## Quick Security Overview

### 🔐 Authentication Methods

| Method | Implementation | Security Level |
|--------|-----------------|-----------------|
| Registration | Email + OTP | High |
| Login | Email + Password | High |
| Password Reset | Email + Token | High |
| Session | JWT in HttpOnly Cookie | High |

---

## 🛡️ Security Layers

### Layer 1: Transport Security
```
HTTPS/TLS → Encrypts data in transit
SameSite Cookies → Prevents CSRF
Secure Flag → HTTPS only
HttpOnly Flag → No JS access
```

### Layer 2: Authentication
```
JWT Tokens → Stateless auth
7-day expiration → Automatic logout
Bcrypt hashing → Resist brute-force
OTP verification → Email validation
```

### Layer 3: Authorization
```
Role-based access (Admin/User)
Request-level middleware checks
Resource ownership validation
Admin-only endpoints protected
```

### Layer 4: Data Protection
```
Password hashing (bcrypt-10)
Sensitive fields excluded (select: false)
Input validation & sanitization
Generic error messages
```

---

## Security Features

### 1. Password Hashing
```javascript
Algorithm: bcrypt
Cost Factor: 10 (2^10 = 1024 iterations)
Time per hash: ~100ms
Storage: Hashed only, never plaintext
```

### 2. Token Management
```javascript
Type: JWT (HS256)
Secret: 32+ characters from .env
Expires: 7 days
Storage: HttpOnly Secure SameSite cookie
Verified: On every authenticated request
```

### 3. Email Verification
```javascript
Method: 5-digit OTP
Expiration: 15 minutes
Sent via: Nodemailer (SMTP)
Required for: Account activation
Prevents: Spam, invalid emails
```

### 4. Password Reset
```javascript
Token: SHA256(40-char random)
Expiration: 30 minutes
Delivery: Email link
One-use: Token cleared after reset
Hashing: One-way hash stored in DB
```

### 5. Account Protection
```javascript
Unverified cleanup: Every 5 minutes
Auto-deletion: Accounts older than 30 minutes without verification
Max attempts: 5 unverified registration attempts per email
Rate limiting: 3 registration attempts per hour per IP
Prevents: Account enumeration, spam, brute-force abuse
```

---

## 📋 Validation Rules

### Password Requirements
- Length: 8-16 characters
- Complexity: At least one uppercase, one lowercase, one digit, and one special character
- Hashing: bcrypt with 10 rounds
- Comparison: Timing-safe comparison
- Reset: Same validation rules plus confirmation matching

### Email Requirements
- Format: Valid email format enforced by request validation
- Case: Auto-lowercase in the database
- Unique: Only one verified account per email
- Delivery: Via SMTP with verification code

### Field Requirements
- Name: Required and trimmed
- Email: Required, lowercase, and unique for verified accounts
- Password: Required, 8-16 chars, hashed before persistence
- Role: Enum (Admin/User), default User

---

## 🔑 Key Security Endpoints

### Open Endpoints (No Auth Required)
```
GET  /api/v1/book/all                  → List all books
POST /api/v1/auth/register             → Register user
POST /api/v1/auth/verify-otp           → Verify OTP
POST /api/v1/auth/login                → Login user
POST /api/v1/auth/password/forgot      → Request password reset
PUT  /api/v1/auth/password/reset/:token → Reset password
```

### Protected Endpoints (Auth Required)
```
GET  /api/v1/auth/me                   → Get current user
GET  /api/v1/auth/logout               → Logout current user
GET  /api/v1/borrow/my-borrowed-books → Get current user's borrowed books
GET  /api/v1/borrow/my-borrow-requests → Get current user's borrow requests
POST /api/v1/borrow/record-borrow-book/:id → Record a borrow (admin/user)
PUT  /api/v1/borrow/return-borrowed-book/:bookId → Return a borrowed book
```

### Admin-Only Endpoints (Auth + Admin Role)
```
POST /api/v1/book/admin/add                  → Add book
PUT  /api/v1/book/update/:id                 → Update book
DELETE /api/v1/book/delete/:id               → Delete book
GET  /api/v1/borrow/pending-requests        → Get pending borrow requests
PUT  /api/v1/borrow/approve-request/:borrowId → Approve borrow
PUT  /api/v1/borrow/reject-request/:borrowId  → Reject borrow
GET  /api/v1/user/all                        → Get all users
POST /api/v1/user/add/new-admin              → Create new admin
```

---

## 📚 Security References

### OWASP Top 10
1. Injection → ✅ Protected (MongoDB)
2. Broken Authentication → ✅ JWT + OTP
3. Sensitive Data Exposure → ✅ HTTPS + Hashing
4. XML External Entities → ✅ Not applicable
5. Broken Access Control → ✅ Role-based
6. Security Misconfiguration → ✅ Helmet, strict CORS, and environment-based config
7. XSS → ✅ HttpOnly cookies and CSP headers
8. Insecure Deserialization → ✅ Not applicable
9. Using Components with Known Vulnerabilities → 🔄 Regular updates
10. Insufficient Logging & Monitoring → ✅ Basic request/error handling plus operational logs

### Standards Compliance
- RFC 7519: JWT (JSON Web Tokens)
- RFC 4648: Base64 encoding
- NIST: Password guidelines

---

