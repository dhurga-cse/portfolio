const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, required: true },
    tech:        [{ type: String, trim: true }],
    image:       { type: String, default: '' },
    github:      { type: String, default: '#' },
    live:        { type: String, default: '#' },
    color:       { type: String, default: 'from-violet-500/20 to-blue-500/20' },
    year:        { type: String, required: true },
    featured:    { type: Boolean, default: false },
    order:       { type: Number, default: 0 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Project', projectSchema)
