import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { createServer } from 'http'
import { Server } from 'socket.io'
import floodRoutes from './routes/floodRoutes.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, { cors: { origin: '*' } })

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/floodwarning')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB error:', err))

app.use('/api/flood', floodRoutes)
app.use('/api/auth', authRoutes)

io.on('connection', (socket) => {
  console.log('Client connected')
  socket.on('disconnect', () => console.log('Client disconnected'))
})

const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))

export { io }
