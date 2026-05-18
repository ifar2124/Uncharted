const mongoose = require('mongoose')

const menuItemSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    price:    { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: ['starters', 'mains', 'desserts', 'drinks'],
    },
    origin:   { type: String, required: true },
    flag:     { type: String, default: '' },
    desc:     { type: String, required: true },
    img:      { type: String, default: '' },
    tag:      { type: String, default: null },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
)

module.exports = mongoose.model('MenuItem', menuItemSchema)
