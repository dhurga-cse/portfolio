const Achievement = require('../models/Achievement')

const getAchievements = async (req, res) => {
  const data = await Achievement.find().sort({ order: 1, createdAt: -1 })
  res.json({ success: true, data })
}

const createAchievement = async (req, res) => {
  const item = await Achievement.create(req.body)
  res.status(201).json({ success: true, data: item })
}

const updateAchievement = async (req, res) => {
  const item = await Achievement.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!item) return res.status(404).json({ success: false, message: 'Achievement not found' })
  res.json({ success: true, data: item })
}

const deleteAchievement = async (req, res) => {
  const item = await Achievement.findByIdAndDelete(req.params.id)
  if (!item) return res.status(404).json({ success: false, message: 'Achievement not found' })
  res.json({ success: true, message: 'Achievement deleted' })
}

module.exports = { getAchievements, createAchievement, updateAchievement, deleteAchievement }
