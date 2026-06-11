const mongoose = require('mongoose')

const certificationSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    issuer:      { type: String, required: true, trim: true },
    year:        { type: String, required: true },
    certificate: mongoose.Schema.Types.Mixed, // string or array of strings
    color:       { type: String, default: 'text-violet-500' },
    border:      { type: String, default: 'border-violet-500/20 hover:border-violet-500/50' },
    order:       { type: Number, default: 0 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Certification', certificationSchema)
