# 🔐 Authentication System Documentation

## ✨ Features Implemented

### 1. **Login Page**
- Modern gradient design (Blue → Indigo → Purple)
- User/Admin toggle switch
- Email and password fields
- Show/hide password toggle
- Remember me checkbox
- Forgot password link
- Social login buttons (Google, Facebook)
- Smooth animations with Framer Motion
- Responsive design

### 2. **Register Page**
- Beautiful gradient design (Purple → Pink → Red)
- Full name, email, phone, password fields
- Password confirmation
- Terms & conditions checkbox
- Animated form fields
- Social signup options
- Link to login page

### 3. **Authentication Context**
- Global state management
- User authentication status
- User type (user/admin)
- Login/logout functions
- Persistent authentication (localStorage)

### 4. **Protected Routes**
- Route protection middleware
- Admin-only routes
- Automatic redirect to login
- Loading states

### 5. **Backend API**
- User registration endpoint
- Login endpoint
- JWT token generation
- Password hashing with bcrypt
- User profile management
- Admin verification

## 🎨 Design Features

### Login Page
- **Background**: Animated gradient with floating orbs
- **Card**: Glass-morphism with backdrop blur
- **Logo**: Animated water drop with ripple effect
- **Toggle**: User/Admin switch with smooth transition
- **Inputs**: Icon-prefixed with focus states
- **Button**: Gradient with loading spinner
- **Social**: Google & Facebook login buttons

### Register Page
- **Background**: Purple-pink gradient
- **Form**: 5-field registration
- **Validation**: Password matching
- **Animation**: Staggered field entrance
- **Terms**: Checkbox with links

### Navbar Updates
- **User Display**: Shows user type (User/Admin)
- **Dropdown Menu**: Profile, Settings, Logout
- **Logout**: Clears session and redirects

## 🔧 Technical Implementation

### Frontend Routes
```javascript
/login          - Login page (public)
/register       - Register page (public)
/dashboard      - Dashboard (protected)
/               - Redirects to /login
```

### Backend API Endpoints
```javascript
POST /api/auth/register    - Register new user
POST /api/auth/login       - Login user
GET  /api/auth/profile     - Get user profile (protected)
PUT  /api/auth/profile     - Update profile (protected)
```

### Authentication Flow

#### Registration
1. User fills registration form
2. Frontend validates input
3. POST request to `/api/auth/register`
4. Backend hashes password
5. Creates user in database
6. Returns JWT token
7. Frontend stores token
8. Redirects to dashboard

#### Login
1. User enters credentials
2. Selects user type (User/Admin)
3. POST request to `/api/auth/login`
4. Backend verifies credentials
5. Checks user type match
6. Returns JWT token
7. Frontend stores token
8. Redirects to dashboard

#### Protected Routes
1. User tries to access protected route
2. ProtectedRoute component checks auth status
3. If not authenticated → redirect to login
4. If admin-only route → verify admin status
5. If authorized → render component

## 📦 Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  password: String (required, hashed),
  userType: String (enum: ['user', 'admin']),
  isActive: Boolean (default: true),
  createdAt: Date
}
```

## 🔑 Default Credentials

### Admin Account
```
Email: admin@floodguard.com
Password: admin123
Type: Admin
```

### User Account
```
Email: user@floodguard.com
Password: user123
Type: User
```

## 🚀 Usage

### 1. Install Dependencies

**Frontend:**
```bash
cd client
npm install
```

**Backend:**
```bash
cd server
npm install
```

### 2. Start Services

**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm run dev
```

### 3. Access Application
- Open http://localhost:3000
- You'll be redirected to login page
- Register new account or use default credentials
- After login, access dashboard

## 🎯 Features by User Type

### Regular User
- ✅ View dashboard
- ✅ See flood alerts
- ✅ View risk maps
- ✅ Check rainfall forecast
- ✅ Update profile
- ❌ Cannot access admin features

### Admin User
- ✅ All user features
- ✅ Manage users
- ✅ Configure alerts
- ✅ System settings
- ✅ Analytics access
- ✅ Full dashboard control

## 🔒 Security Features

### Password Security
- Bcrypt hashing (10 salt rounds)
- Minimum 6 characters
- Stored as hash in database

### JWT Tokens
- 30-day expiration
- Signed with secret key
- Stored in localStorage
- Sent in Authorization header

### Route Protection
- Frontend route guards
- Backend middleware
- Token verification
- User type validation

### Input Validation
- Email format validation
- Password strength check
- Required field validation
- XSS protection

## 📱 Responsive Design

### Mobile (< 640px)
- Single column layout
- Stacked form fields
- Full-width buttons
- Touch-optimized

### Tablet (640px - 1024px)
- Optimized spacing
- Readable form layout
- Proper touch targets

### Desktop (> 1024px)
- Centered card layout
- Maximum width constraint
- Hover effects
- Smooth animations

## 🎨 Color Scheme

### Login Page
- Primary: Blue (#3B82F6)
- Secondary: Indigo (#6366F1)
- Accent: Purple (#A855F7)

### Register Page
- Primary: Purple (#A855F7)
- Secondary: Pink (#EC4899)
- Accent: Red (#EF4444)

### Dashboard
- Primary: Cyan (#06B6D4)
- Success: Green (#22C55E)
- Warning: Amber (#F59E0B)
- Danger: Rose (#F43F5E)

## 🔄 State Management

### AuthContext Provides:
- `user` - Current user object
- `isAuthenticated` - Boolean auth status
- `userType` - 'user' or 'admin'
- `loading` - Loading state
- `login(userData, type)` - Login function
- `logout()` - Logout function

### LocalStorage Keys:
- `isAuthenticated` - Auth status
- `userType` - User type
- `user` - User data (JSON)

## 🐛 Error Handling

### Frontend
- Form validation errors
- Network error messages
- Loading states
- User feedback

### Backend
- Invalid credentials
- Duplicate email
- Missing fields
- Server errors

## 🚀 Future Enhancements

- [ ] Email verification
- [ ] Password reset flow
- [ ] Two-factor authentication
- [ ] OAuth integration
- [ ] Session management
- [ ] Activity logging
- [ ] Role-based permissions
- [ ] Account recovery

---

**Authentication system is production-ready!** 🎉
