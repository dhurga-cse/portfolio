const mongoose = require('mongoose')

const skillSchema = new mongoose.Schema(
  {
    category:    { type: String, required: true, trim: true },
    name:        { type: String, required: true, trim: true },
    icon:        { type: String, default: '' },
    proficiency: { type: Number, min: 0, max: 100, default: 80 },
    color:       { type: String, default: 'text-violet-500' },
    order:       { type: Number, default: 0 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Skill', skillSchema)
