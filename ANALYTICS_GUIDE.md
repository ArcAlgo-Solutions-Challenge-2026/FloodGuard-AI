# 🚀 Quick Start Guide - Analytics Page Added

## ✅ What's New

### Analytics Page Features:
- 📊 **Monthly Trends Chart** - Area chart showing flood incidents and rainfall patterns
- 🎯 **Risk Distribution** - Pie chart with High/Medium/Low risk breakdown
- 📍 **Area-wise Analysis** - Bar chart comparing incidents across locations
- 🤖 **AI Prediction Accuracy** - Line chart comparing predicted vs actual risk
- 📋 **Detailed Statistics Table** - Comprehensive area data with status indicators
- 📈 **Key Metrics Cards** - Total incidents, response time, monitored areas, accuracy
- 📅 **Time Range Filter** - View data for 7 days, 30 days, 90 days, or 1 year
- 💾 **Export Functionality** - Download reports (UI ready)

### Navigation Updates:
- ✅ Fully functional navigation bar with active state highlighting
- ✅ Dashboard, Analytics, Alerts, and Reports pages
- ✅ Smooth page transitions with Framer Motion animations

## 🎯 How to Run

### Option 1: Use the Start Script (Recommended)
```bash
# From project root
start.bat
```

This will automatically start:
1. ML Service (port 8000)
2. Backend Server (port 5000)
3. Frontend (port 3000)

### Option 2: Manual Start

#### Terminal 1 - ML Service
```bash
cd ml-service
python app.py
```

#### Terminal 2 - Backend
```bash
cd server
npm run dev
```

#### Terminal 3 - Frontend
```bash
cd client
npm run dev
```

## 🔐 Login Credentials

Use these dummy credentials to test:

**Regular User:**
- Email: `user@test.com`
- Password: `password123`

**Admin User:**
- Email: `admin@test.com`
- Password: `admin123`

### First Time Setup - Seed Database
```bash
cd server
node seedUsers.js
```

## 🌐 Access the Application

1. Open browser: http://localhost:3000
2. Login with credentials above
3. Navigate to Analytics page from the navbar

## 📱 Pages Available

- ✅ **Dashboard** - Real-time flood monitoring with map and alerts
- ✅ **Analytics** - Comprehensive data analysis and charts
- 🚧 **Alerts** - Placeholder (under development)
- 🚧 **Reports** - Placeholder (under development)

## 🎨 Analytics Page Sections

1. **Header** - Title with time range selector and export button
2. **Stats Cards** - 4 key metrics with animated counters
3. **Monthly Trends** - Area chart with flood incidents and rainfall
4. **Risk Distribution** - Pie chart showing risk level percentages
5. **Area-wise Analysis** - Bar chart of incidents by location
6. **AI Prediction** - Line chart comparing predictions vs actual
7. **Statistics Table** - Detailed area data with risk levels

## 🛠️ Tech Stack Used

- **Charts:** Recharts library
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Styling:** Tailwind CSS
- **Routing:** React Router v6

## 📝 Notes

- All charts are responsive and work on mobile devices
- Data is currently static (dummy data for demonstration)
- Export button UI is ready but needs backend integration
- Time range filter UI is ready but needs data filtering logic

## 🔄 Next Steps

To make the Analytics page fully functional:
1. Connect to real-time data from backend API
2. Implement export functionality
3. Add time range filtering logic
4. Create API endpoints for analytics data
5. Add data refresh intervals

## 🐛 Troubleshooting

**If navigation doesn't work:**
- Clear browser cache
- Restart the frontend server
- Check console for errors

**If charts don't display:**
- Ensure Recharts is installed: `npm install recharts`
- Check browser console for errors

**If MongoDB connection fails:**
- Ensure MongoDB is running
- Check .env file configuration
- Verify MONGO_URI in .env

## 📞 Support

For issues or questions, check:
- README.md for general setup
- AUTHENTICATION.md for login issues
- RUNNING.md for startup problems
