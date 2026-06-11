const mongoose = require('mongoose')

const visitorSchema = new mongoose.Schema(
  {
    date:         { type: String, required: true, unique: true }, // YYYY-MM-DD
    count:        { type: Number, default: 1 },
    uniqueVisits: { type: Number, default: 1 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Visitor', visitorSchema)
