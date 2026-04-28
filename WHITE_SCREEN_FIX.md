# 🔧 WHITE SCREEN FIX - Step by Step

## Current Status
You're seeing a white screen when opening http://localhost:3000

## Quick Fix (Try This First)

### Option 1: Use the Fix Script
```bash
fix-and-start.bat
```

### Option 2: Manual Fix
1. **Stop the frontend** (Press Ctrl+C in the terminal)
2. **Clear Vite cache**:
   ```bash
   cd client
   rmdir /s /q node_modules\.vite
   rmdir /s /q dist
   ```
3. **Restart**:
   ```bash
   npm run dev
   ```
4. **Wait 10 seconds** for Vite to compile
5. **Hard reload browser**: Press `Ctrl+F5`

## Diagnostic Steps

### Step 1: Check Browser Console
1. Open browser (http://localhost:3000)
2. Press `F12` to open DevTools
3. Click "Console" tab
4. Look for RED error messages
5. **Share the error message** if you see one

### Step 2: Check Terminal Output
Look for these messages in your terminal:

✅ **GOOD** - You should see:
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

❌ **BAD** - If you see errors like:
- "Cannot find module"
- "Failed to resolve"
- "Syntax error"
- Any RED text

### Step 3: Test with Simple App

1. **Rename files**:
   ```bash
   cd client\src
   ren App.jsx App.full.jsx
   ren App.test.jsx App.jsx
   ```

2. **Restart frontend**:
   ```bash
   npm run dev
   ```

3. **Open browser**: http://localhost:3000

4. **Expected**: You should see a purple page saying "React is Working!"

5. **If it works**: React is fine, the issue is with the full app
   - Restore original: `ren App.jsx App.test.jsx` and `ren App.full.jsx App.jsx`

6. **If still white**: React itself has an issue

## Common Issues & Solutions

### Issue 1: "Cannot find module 'framer-motion'"
**Solution**:
```bash
cd client
npm install framer-motion
npm run dev
```

### Issue 2: "Cannot find module 'react-router-dom'"
**Solution**:
```bash
cd client
npm install react-router-dom
npm run dev
```

### Issue 3: Port 3000 already in use
**Solution**:
```bash
# Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Restart
npm run dev
```

### Issue 4: Vite not compiling
**Solution**:
```bash
cd client
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

## Nuclear Option (Last Resort)

If nothing works, do a complete reinstall:

```bash
# 1. Stop everything
taskkill /F /IM node.exe

# 2. Go to client folder
cd client

# 3. Delete everything
rmdir /s /q node_modules
rmdir /s /q dist
rmdir /s /q node_modules\.vite
del package-lock.json

# 4. Reinstall
npm install

# 5. Start
npm run dev

# 6. Wait 30 seconds

# 7. Open browser
start http://localhost:3000

# 8. Hard reload
Press Ctrl+F5
```

## What to Check in Browser

When you open http://localhost:3000, you should see:

✅ **Login Page** with:
- Blue/purple gradient background
- FloodGuard AI logo (water droplet icon)
- Email input field
- Password input field
- "User Login" / "Admin" toggle
- "Sign In" button
- Social login buttons (Google, Facebook)

❌ **NOT**:
- Blank white page
- "Cannot GET /" message
- Error page
- Loading forever

## Debug Checklist

- [ ] Frontend server is running (`npm run dev` in client folder)
- [ ] Terminal shows "Local: http://localhost:3000"
- [ ] No RED errors in terminal
- [ ] Browser console has no errors (F12)
- [ ] Tried hard reload (Ctrl+F5)
- [ ] Cleared browser cache
- [ ] Tried different browser (Chrome recommended)
- [ ] Waited at least 10 seconds after starting
- [ ] Checked if port 3000 is accessible

## Still Not Working?

### Share This Information:

1. **Terminal Output**: Copy the last 20 lines from your terminal
2. **Browser Console**: Press F12, copy any RED errors
3. **Node Version**: Run `node --version`
4. **NPM Version**: Run `npm --version`
5. **Operating System**: Windows version

### Quick Test Commands:

```bash
# Check if server is responding
curl http://localhost:3000

# Check Node version
node --version

# Check NPM version
npm --version

# Check if Vite is installed
cd client
npm list vite
```

## Expected Behavior

1. Run `npm run dev` in client folder
2. Wait 5-10 seconds
3. Terminal shows "Local: http://localhost:3000"
4. Open browser to http://localhost:3000
5. See Login page immediately
6. No white screen, no errors

## Files to Check

If you want to manually verify files:

1. `client/src/main.jsx` - Entry point
2. `client/src/App.jsx` - Main app component
3. `client/src/index.css` - Styles
4. `client/index.html` - HTML template
5. `client/vite.config.js` - Vite configuration
6. `client/package.json` - Dependencies

All these files have been created and should be correct.

## Contact

If you've tried everything and it still doesn't work:
1. Share the terminal output
2. Share browser console errors
3. Confirm you're in the right directory
4. Confirm Node.js is installed

---

**Most likely fix**: Just restart the frontend server and hard reload the browser!
