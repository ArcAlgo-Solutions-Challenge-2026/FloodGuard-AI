import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from './models/User.js'

dotenv.config()

const dummyUsers = [
  {
    name: 'John Doe',
    email: 'user@test.com',
    phone: '+1234567890',
    password: 'password123',
    userType: 'user'
  },
  {
    name: 'Admin User',
    email: 'admin@test.com',
    phone: '+1234567891',
    password: 'admin123',
    userType: 'admin'
  },
  {
    name: 'Jane Smith',
    email: 'jane@test.com',
    phone: '+1234567892',
    password: 'password123',
    userType: 'user'
  }
]

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/floodwarning')
    console.log('✅ MongoDB Connected')

    await User.deleteMany({})
    console.log('🗑️  Cleared existing users')

    await User.insertMany(dummyUsers)
    console.log('✅ Dummy users created successfully!')
    
    console.log('\n📋 Login Credentials:')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('👤 Regular User:')
    console.log('   Email: user@test.com')
    console.log('   Password: password123')
    console.log('\n👤 Another User:')
    console.log('   Email: jane@test.com')
    console.log('   Password: password123')
    console.log('\n👑 Admin User:')
    console.log('   Email: admin@test.com')
    console.log('   Password: admin123')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

seedDatabase()
