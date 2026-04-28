# 🔧 Troubleshooting Guide - White Screen Fix

## Issue: White Screen on Browser

### Quick Fixes

#### 1. Check Browser Console
Press `F12` or `Ctrl+Shift+I` to open Developer Tools and check for errors.

#### 2. Clear Browser Cache
- Press `Ctrl+Shift+Delete`
- Clear cached images and files
- Reload page with `Ctrl+F5`

#### 3. Restart Frontend Server
```bash
cd client
npm run dev
```

#### 4. Check if Services are Running
- Frontend: http://localhost:3000
- Backend: http://localhost:5000  
- ML Service: http://localhost:8000

### Common Issues

#### Issue: "Cannot find module"
**Solution**: Install dependencies
```bash
cd client
npm install
```

#### Issue: Port already in use
**Solution**: Kill the process
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Then restart
npm run dev
```

#### Issue: Vite not starting
**Solution**: Delete node_modules and reinstall
```bash
cd client
rmdir /s /q node_modules
npm install
npm run dev
```

### Step-by-Step Fix

1. **Stop all running services**
   - Close all terminal windows
   - Check Task Manager for node.exe processes

2. **Clean install**
   ```bash
   cd client
   rmdir /s /q node_modules
   del package-lock.json
   npm install
   ```

3. **Start fresh**
   ```bash
   npm run dev
   ```

4. **Open browser**
   - Go to http://localhost:3000
   - Should see login page

### Expected Behavior

When you open http://localhost:3000, you should see:
- **Login Page** with blue gradient background
- FloodGuard AI logo
- Email and password fields
- User/Admin toggle
- Sign in button

### Test Login

Use these credentials:
- Email: `user@test.com`
- Password: `password123`
- Click "Sign In"
- Should redirect to Dashboard

### If Still White Screen

1. Check terminal for errors
2. Look for red error messages
3. Check if Vite compiled successfully
4. Verify all dependencies installed
5. Try different browser

### Browser Compatibility

Tested on:
- ✅ Chrome (Recommended)
- ✅ Edge
- ✅ Firefox
- ⚠️ Safari (may have issues)

### Quick Test Commands

```bash
# Check if frontend is running
curl http://localhost:3000

# Check if backend is running  
curl http://localhost:5000

# Check if ML service is running
curl http://localhost:8000
```

### Emergency Reset

If nothing works:
```bash
# 1. Stop everything
taskkill /F /IM node.exe
taskkill /F /IM python.exe

# 2. Clean client
cd client
rmdir /s /q node_modules dist
del package-lock.json
npm install

# 3. Start only frontend
npm run dev

# 4. Open http://localhost:3000
```

### Success Indicators

✅ Terminal shows: "Local: http://localhost:3000"  
✅ No red errors in terminal  
✅ Browser shows login page  
✅ No console errors (F12)  

### Still Having Issues?

1. Check `client/package.json` - all dependencies listed
2. Check `client/vite.config.js` - proper configuration
3. Check `client/src/main.jsx` - imports correct
4. Check `client/index.html` - root div exists

### Contact Info

If issue persists:
1. Share terminal output
2. Share browser console errors
3. Share screenshot of white screen
4. Confirm Node.js version: `node --version`
5. Confirm npm version: `npm --version`

### Required Versions

- Node.js: v16+ (Recommended: v18+)
- npm: v8+
- Python: v3.8+ (for ML service)

---

**Most Common Fix**: Just restart the frontend server!
```bash
cd client
npm run dev
```
