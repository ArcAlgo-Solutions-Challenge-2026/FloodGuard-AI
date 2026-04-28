# 🔐 Dummy Login Credentials

## Regular User Account
- **Email:** user@test.com
- **Password:** password123
- **User Type:** User

## Another User Account
- **Email:** jane@test.com
- **Password:** password123
- **User Type:** User

## Admin Account
- **Email:** admin@test.com
- **Password:** admin123
- **User Type:** Admin

---

## How to Seed Database

Run this command in the `server` folder:
```bash
node seedUsers.js
```

This will:
1. Clear existing users
2. Create the dummy users above
3. Display the credentials in the console

---

## Quick Test
1. Start the backend server: `npm run dev`
2. Navigate to http://localhost:3000/login
3. Use any of the credentials above to login
