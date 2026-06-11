const Visitor = require('../models/Visitor')
const Project = require('../models/Project')
const Contact = require('../models/Contact')

const trackVisitor = async (req, res) => {
  const today = new Date().toISOString().split('T')[0]
  const record = await Visitor.findOneAndUpdate(
    { date: today },
    { $inc: { count: 1 } },
    { upsert: true, new: true }
  )
  res.json({ success: true, data: record })
}

const getAnalytics = async (req, res) => {
  const visitors = await Visitor.find().sort({ date: -1 }).limit(30)
  const totalVisits = visitors.reduce((sum, v) => sum + v.count, 0)
  const totalProjects = await Project.countDocuments()
  const totalMessages = await Contact.countDocuments()
  const unreadMessages = await Contact.countDocuments({ read: false })
  res.json({
    success: true,
    data: { visitors, totalVisits, totalProjects, totalMessages, unreadMessages },
  })
}

module.exports = { trackVisitor, getAnalytics }
