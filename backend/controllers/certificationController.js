const Certification = require('../models/Certification')

const getCertifications = async (req, res) => {
  const data = await Certification.find().sort({ order: 1, createdAt: -1 })
  res.json({ success: true, data })
}

const createCertification = async (req, res) => {
  const item = await Certification.create(req.body)
  res.status(201).json({ success: true, data: item })
}

const updateCertification = async (req, res) => {
  const item = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!item) return res.status(404).json({ success: false, message: 'Certification not found' })
  res.json({ success: true, data: item })
}

const deleteCertification = async (req, res) => {
  const item = await Certification.findByIdAndDelete(req.params.id)
  if (!item) return res.status(404).json({ success: false, message: 'Certification not found' })
  res.json({ success: true, message: 'Certification deleted' })
}

module.exports = { getCertifications, createCertification, updateCertification, deleteCertification }
