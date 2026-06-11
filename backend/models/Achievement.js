const mongoose = require('mongoose')

const achievementSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    org:         { type: String, required: true, trim: true },
    year:        { type: String, required: true },
    desc:        { type: String, required: true },
    certificate: { type: String, default: '' },
    icon:        { type: String, default: 'FaTrophy' },
    color:       { type: String, default: 'yellow' },
    order:       { type: Number, default: 0 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Achievement', achievementSchema)
