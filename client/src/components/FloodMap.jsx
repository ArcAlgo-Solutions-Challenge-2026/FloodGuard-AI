import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

export default function FloodMap({ locations }) {
  const center = [28.6139, 77.2090] // Delhi

  const getRiskColor = (risk) => {
    return risk === 'HIGH' ? '#ef4444' : risk === 'MEDIUM' ? '#f59e0b' : '#22c55e'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="h-[450px] rounded-2xl overflow-hidden border-2 border-white/30 shadow-xl"
    >
      <MapContainer center={center} zoom={11} className="h-full">
        <TileLayer 
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {locations.map((loc, idx) => (
          <Circle
            key={idx}
            center={[loc.lat, loc.lng]}
            radius={loc.radius}
            pathOptions={{ 
              color: getRiskColor(loc.risk), 
              fillColor: getRiskColor(loc.risk), 
              fillOpacity: 0.3,
              weight: 3
            }}
          >
            <Popup>
              <div className="text-sm p-2">
                <strong className="text-dark-900 text-base">{loc.name}</strong>
                <p className="text-dark-600 mt-1">Risk Level: <span className="font-semibold">{loc.risk}</span></p>
                <p className="text-dark-600">Rainfall: <span className="font-semibold">{loc.rainfall}mm</span></p>
              </div>
            </Popup>
          </Circle>
        ))}
      </MapContainer>
    </motion.div>
  )
}
