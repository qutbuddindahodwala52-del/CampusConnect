
import express from 'express'
import Room from '../models/Room.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', protect, async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 })
    res.json(rooms)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.post('/', protect, async (req, res) => {
  try {
    const room = await Room.create(req.body)
    res.status(201).json(room)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.put('/:id/book', protect, async (req, res) => {
  try {
    const { date, time } = req.body

    if (!date || !time) {
      return res.status(400).json({
        message: 'Date and time are required'
      })
    }

    const room = await Room.findOneAndUpdate(
      { _id: req.params.id, status: 'Available' },
      {
        status: 'Booked',
        bookingDate: date,
        bookingTime: time,
        bookedBy: req.user._id
      },
      { new: true }
    )

    if (!room) {
      return res.status(409).json({
        message: 'Room is already booked or does not exist'
      })
    }

    res.json({
      message: 'Room booked successfully',
      room
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const room = await Room.findOneAndUpdate(
      {
        _id: req.params.id,
        bookedBy: req.user._id,
        status: 'Booked'
      },
      {
        status: 'Available',
        bookingDate: '',
        bookingTime: '',
        bookedBy: null
      },
      { new: true }
    )

    if (!room) {
      return res.status(404).json({
        message: 'Your booking was not found'
      })
    }

    res.json({
      message: 'Booking cancelled successfully',
      room
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.delete('/:id', protect, async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id)

    if (!room) {
      return res.status(404).json({ message: 'Room not found' })
    }

    res.json({ message: 'Room deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
