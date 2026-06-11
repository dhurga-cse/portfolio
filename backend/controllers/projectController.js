const Project = require('../models/Project')

const getProjects = async (req, res) => {
  const { tech, search } = req.query
  let query = {}
  if (tech) query.tech = { $in: [new RegExp(tech, 'i')] }
  if (search) query.$or = [
    { title: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } },
  ]
  const projects = await Project.find(query).sort({ order: 1, createdAt: -1 })
  res.json({ success: true, data: projects })
}

const createProject = async (req, res) => {
  const project = await Project.create(req.body)
  res.status(201).json({ success: true, data: project })
}

const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' })
  res.json({ success: true, data: project })
}

const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id)
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' })
  res.json({ success: true, message: 'Project deleted' })
}

module.exports = { getProjects, createProject, updateProject, deleteProject }
