require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')

const connectDB = require('./config/db')
const errorHandler = require('./middleware/errorHandler')

const authRoutes         = require('./routes/auth')
const projectRoutes      = require('./routes/projects')
const skillRoutes        = require('./routes/skills')
const achievementRoutes  = require('./routes/achievements')
const certRoutes         = require('./routes/certifications')
const contactRoutes      = require('./routes/contact')
const analyticsRoutes    = require('./routes/analytics')

connectDB()
const app = express()

// Security
app.use(helmet())
app.use(cors({
  origin: [
    process.env.CLIENT_URL,
    'http://localhost:5173',
    'https://portfolio-pi-snowy-25.vercel.app',
  ],
  credentials: true,
}))

// Rate limiting
app.use('/api/contact', rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: 'Too many messages, try again later.' }))
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }))

app.use(express.json())
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'))

// Routes
app.use('/api/auth',          authRoutes)
app.use('/api/projects',      projectRoutes)
app.use('/api/skills',        skillRoutes)
app.use('/api/achievements',  achievementRoutes)
app.use('/api/certifications', certRoutes)
app.use('/api/contact',       contactRoutes)
app.use('/api/analytics',     analyticsRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok', env: process.env.NODE_ENV }))

app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
