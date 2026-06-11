const Skill = require('../models/Skill')

const getSkills = async (req, res) => {
  const skills = await Skill.find().sort({ order: 1, category: 1 })
  res.json({ success: true, data: skills })
}

const createSkill = async (req, res) => {
  const skill = await Skill.create(req.body)
  res.status(201).json({ success: true, data: skill })
}

const updateSkill = async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!skill) return res.status(404).json({ success: false, message: 'Skill not found' })
  res.json({ success: true, data: skill })
}

const deleteSkill = async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id)
  if (!skill) return res.status(404).json({ success: false, message: 'Skill not found' })
  res.json({ success: true, message: 'Skill deleted' })
}

module.exports = { getSkills, createSkill, updateSkill, deleteSkill }
