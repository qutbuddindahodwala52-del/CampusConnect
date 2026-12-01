
import express from 'express'
import Complaint from '../models/Complaint.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

// Get logged-in user's complaints
router.get('/', protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({
      createdBy: req.user._id
    }).sort({ createdAt: -1 })

    res.json(complaints)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add complaint
router.post('/', protect, async (req, res) => {
  try {
    const complaint = await Complaint.create({
      title: req.body.title,
      category: req.body.category,
      description: req.body.description,
      priority: req.body.priority,
      createdBy: req.user._id
    })

    res.status(201).json(complaint)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update complaint status
router.put('/:id', protect, async (req, res) => {
  try {
    const complaint = await Complaint.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.user._id
      },
      { status: req.body.status },
      { new: true, runValidators: true }
    )

    if (!complaint) {
      return res.status(404).json({
        message: 'Complaint not found'
      })
    }

    res.json(complaint)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete complaint
router.delete('/:id', protect, async (req, res) => {
  try {
    const complaint = await Complaint.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    })

    if (!complaint) {
      return res.status(404).json({
        message: 'Complaint not found'
      })
    }

    res.json({ message: 'Complaint deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
