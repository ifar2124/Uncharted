const router   = require('express').Router()
const Order    = require('../models/Order')
const MenuItem = require('../models/MenuItem')

const isBadId = err => err.name === 'CastError' && err.kind === 'ObjectId'

// GET /api/orders — all orders (newest first)
router.get('/', async (req, res) => {
  try {
    const { status, limit = 50 } = req.query
    const filter = status ? { status } : {}
    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .limit(Number(limit))
    res.json({ success: true, count: orders.length, data: orders })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/orders/:id — single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' })
    res.json({ success: true, data: order })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid order ID' })
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/orders — place a new order
router.post('/', async (req, res) => {
  try {
    const { items, customerNote } = req.body
    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: 'Order must contain at least one item' })
    }

    // Look up current prices from DB — never trust client-supplied prices
    const menuItems = await MenuItem.find({ _id: { $in: items.map(i => i.menuItemId) }, available: true })
    const byId = Object.fromEntries(menuItems.map(m => [m._id.toString(), m]))
    if (items.some(i => !byId[i.menuItemId])) {
      return res.status(400).json({ success: false, message: 'One or more menu items are unavailable or not found' })
    }

    const resolvedItems = items.map(i => ({
      menuItemId: i.menuItemId,
      name: byId[i.menuItemId].name,
      price: byId[i.menuItemId].price,
      qty: i.qty,
    }))
    const total = resolvedItems.reduce((sum, i) => sum + i.price * i.qty, 0)
    const order = await Order.create({ items: resolvedItems, total, customerNote })
    res.status(201).json({ success: true, data: order })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid menu item ID' })
    res.status(400).json({ success: false, message: err.message })
  }
})

// PATCH /api/orders/:id — update status or note
router.patch('/:id', async (req, res) => {
  try {
    const allowed = ['status', 'customerNote']
    const updates = {}
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k] })

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    )
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' })
    res.json({ success: true, data: order })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid order ID' })
    res.status(400).json({ success: false, message: err.message })
  }
})

// PUT /api/orders/:id — replace items (cart update → re-submit)
router.put('/:id', async (req, res) => {
  try {
    const { items, customerNote } = req.body
    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: 'Items required' })
    }

    // Look up current prices from DB — never trust client-supplied prices
    const menuItems = await MenuItem.find({ _id: { $in: items.map(i => i.menuItemId) }, available: true })
    const byId = Object.fromEntries(menuItems.map(m => [m._id.toString(), m]))
    if (items.some(i => !byId[i.menuItemId])) {
      return res.status(400).json({ success: false, message: 'One or more menu items are unavailable or not found' })
    }

    const resolvedItems = items.map(i => ({
      menuItemId: i.menuItemId,
      name: byId[i.menuItemId].name,
      price: byId[i.menuItemId].price,
      qty: i.qty,
    }))
    const total = resolvedItems.reduce((sum, i) => sum + i.price * i.qty, 0)
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { items: resolvedItems, total, customerNote },
      { new: true, runValidators: true }
    )
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' })
    res.json({ success: true, data: order })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid ID' })
    res.status(400).json({ success: false, message: err.message })
  }
})

// DELETE /api/orders/:id — cancel/remove order
router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' })
    res.json({ success: true, message: 'Order deleted', data: order })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid order ID' })
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
