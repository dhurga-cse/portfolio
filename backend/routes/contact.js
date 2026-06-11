const express = require('express')
const { sendMessage, getMessages, markRead, deleteMessage } = require('../controllers/contactController')
const { protect } = require('../middleware/auth')

const router = express.Router()
router.post('/', sendMessage)
router.get('/', protect, getMessages)
router.put('/:id/read', protect, markRead)
router.delete('/:id', protect, deleteMessage)
module.exports = router
