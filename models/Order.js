const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema(
  {
    menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    name:  { type: String, required: true },
    price: { type: Number, required: true },
    qty:   { type: Number, required: true, min: 1 },
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    items:       { type: [orderItemSchema], required: true },
    total:       { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
      default: 'pending',
    },
    customerNote: { type: String, default: '' },
  },
  { timestamps: true }
)

// Virtual: item count
orderSchema.virtual('itemCount').get(function () {
  return this.items.reduce((s, i) => s + i.qty, 0)
})

module.exports = mongoose.model('Order', orderSchema)
