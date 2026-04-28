import express from 'express'
import { getFloodData, predictFlood, sendAlert } from '../controllers/floodController.js'

const router = express.Router()

router.get('/flood-data', getFloodData)
router.post('/predict', predictFlood)
router.post('/alert', sendAlert)

export default router
