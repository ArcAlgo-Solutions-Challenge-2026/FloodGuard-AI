import mongoose from 'mongoose'

const floodDataSchema = new mongoose.Schema({
  location: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  rainfall: { type: Number, required: true },
  riskLevel: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'], required: true },
  prediction: { type: Number },
  timestamp: { type: Date, default: Date.now }
})

export default mongoose.model('FloodData', floodDataSchema)
