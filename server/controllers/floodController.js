import FloodData from '../models/FloodData.js'
import axios from 'axios'

export const getFloodData = async (req, res) => {
  try {
    const data = await FloodData.find().sort({ timestamp: -1 }).limit(10)
    res.json({ success: true, data })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const predictFlood = async (req, res) => {
  try {
    const { location, rainfall } = req.body
    
    const mlResponse = await axios.post('http://localhost:8000/predict', {
      rainfall,
      location
    })

    const riskLevel = mlResponse.data.risk
    
    const floodData = new FloodData({
      location,
      latitude: req.body.latitude || 28.6139,
      longitude: req.body.longitude || 77.2090,
      rainfall,
      riskLevel,
      prediction: mlResponse.data.prediction
    })

    await floodData.save()
    res.json({ success: true, data: floodData })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const sendAlert = async (req, res) => {
  try {
    const { location, riskLevel, message } = req.body
    // Integrate Twilio or Firebase for SMS/Push notifications
    res.json({ success: true, message: 'Alert sent successfully' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
