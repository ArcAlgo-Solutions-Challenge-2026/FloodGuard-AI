# 🌊 AI-Powered Urban Flood Early Warning System

A modern, real-time flood monitoring and prediction platform built with MERN stack and AI/ML models.

## ✨ Features

- 🎯 Real-time flood risk monitoring
- 🤖 AI-powered prediction using ML models
- 🗺️ Interactive flood risk visualization map
- 📊 Historical data analysis with charts
- 🚨 Smart alert system with filtering and search
- 📈 Comprehensive analytics dashboard
- 🔔 Real-time alert notifications with severity levels
- 📱 Modern, responsive UI with Tailwind CSS
- 🔄 Real-time updates via Socket.io
- 🎨 Beautiful animations with Framer Motion

## 🛠️ Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, Leaflet.js, Recharts  
**Backend:** Node.js, Express.js, Socket.io  
**Database:** MongoDB  
**ML Service:** Python, Flask, Scikit-learn  

## 📦 Installation

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd "Solutions Challenge 2026"
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```
Frontend runs on: http://localhost:3000

### 3. Backend Setup
```bash
cd server
npm install
npm run dev
```
Backend runs on: http://localhost:5000

### 4. ML Service Setup
```bash
cd ml-service
pip install -r requirements.txt
python app.py
```
ML Service runs on: http://localhost:8000

### 5. Environment Variables
Copy `.env.example` to `.env` and configure:
```
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
WEATHER_API_KEY=your_api_key
```

## 🚀 Usage

1. Start MongoDB (if local)
2. Run ML service: `python ml-service/app.py`
3. Run backend: `npm run dev` in server folder
4. Run frontend: `npm run dev` in client folder
5. Open http://localhost:3000

## 📡 API Endpoints

- `GET /api/flood-data` - Get flood data
- `POST /api/predict` - Predict flood risk
- `POST /api/alert` - Send alerts

## 🎨 UI Components

### Dashboard
- Main monitoring interface
- Real-time risk cards
- Interactive Leaflet map
- 7-day rainfall forecast chart
- Live alert panel
- System status indicators

### Analytics
- Monthly trends (Area chart)
- Risk distribution (Pie chart)
- Area-wise analysis (Bar chart)
- AI prediction accuracy (Line chart)
- Detailed statistics table
- Time range filters
- Export functionality

### Alerts
- Real-time alert notifications
- Smart filtering (All/Active/Monitoring/Resolved)
- Search by location or title
- Color-coded severity levels (CRITICAL/HIGH/MEDIUM/LOW)
- Detailed alert modals
- Affected population tracking
- Status indicators with animations

### Reports (Coming Soon)
- Generate custom reports
- Historical data analysis
- Export to PDF/CSV

## 🔮 Future Enhancements

- Satellite data integration
- Mobile app (React Native)
- Advanced GIS simulation
- Multi-city scalability
- AI-based flood image detection

## 📄 License

MIT License

## 👥 Contributing

Contributions welcome! Please open an issue or submit a PR.
