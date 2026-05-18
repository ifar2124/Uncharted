const router   = require('express').Router()
const MenuItem = require('../models/MenuItem')

const isBadId = err => err.name === 'CastError' && err.kind === 'ObjectId'

// GET /api/menu — all available items, optionally filtered by ?category=
router.get('/', async (req, res) => {
  try {
    const filter = { available: true }
    if (req.query.category) filter.category = req.query.category
    const items = await MenuItem.find(filter).sort({ category: 1, name: 1 })
    res.json({ success: true, data: items })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/menu/:id — single item
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id)
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' })
    res.json({ success: true, data: item })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid item ID' })
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/menu — create new menu item
router.post('/', async (req, res) => {
  try {
    const item = await MenuItem.create(req.body)
    res.status(201).json({ success: true, data: item })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
})

// PUT /api/menu/:id — full update
router.put('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' })
    res.json({ success: true, data: item })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid item ID' })
    res.status(400).json({ success: false, message: err.message })
  }
})

// PATCH /api/menu/:id — partial update (e.g. toggle availability)
router.patch('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    )
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' })
    res.json({ success: true, data: item })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid item ID' })
    res.status(400).json({ success: false, message: err.message })
  }
})

// DELETE /api/menu/:id — remove item
router.delete('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' })
    res.json({ success: true, message: 'Menu item deleted', data: item })
  } catch (err) {
    if (isBadId(err)) return res.status(400).json({ success: false, message: 'Invalid item ID' })
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
