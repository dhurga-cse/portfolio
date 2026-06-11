const express = require('express')
const { trackVisitor, getAnalytics } = require('../controllers/analyticsController')
const { protect } = require('../middleware/auth')

const router = express.Router()
router.post('/track', trackVisitor)
router.get('/', protect, getAnalytics)
module.exports = router
