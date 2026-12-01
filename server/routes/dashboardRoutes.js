
import express from 'express'

import User from '../models/User.js'
import Event from '../models/Event.js'
import Room from '../models/Room.js'
import Complaint from '../models/Complaint.js'
import LostFound from '../models/LostFound.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

// Dashboard Statistics
router.get('/stats', protect, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0]

    const [
      totalStudents,
      upcomingEvents,
      roomBookings,
      openComplaints
    ] = await Promise.all([
      User.countDocuments({ role: 'student' }),

      Event.countDocuments({
        date: { $gte: today }
      }),

      Room.countDocuments({
        status: 'Booked'
      }),

      Complaint.countDocuments({
        status: 'Pending'
      })
    ])

    res.json({
      totalStudents,
      upcomingEvents,
      roomBookings,
      openComplaints
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})


// Recent Activities
router.get('/activities', protect, async (req, res) => {
  try {
    const [
      students,
      events,
      bookings,
      complaints,
      lostItems
    ] = await Promise.all([
      User.find({ role: 'student' })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name createdAt'),

      Event.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title createdAt'),

      Room.find({ status: 'Booked' })
        .sort({ updatedAt: -1 })
        .limit(5)
        .select('name building updatedAt'),

      Complaint.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title createdAt'),

      LostFound.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name type createdAt')
    ])

    const activities = [
      ...students.map((item) => ({
        title: 'New student registered',
        description: `${item.name} joined CampusConnect`,
        createdAt: item.createdAt
      })),

      ...events.map((item) => ({
        title: 'New event created',
        description: item.title,
        createdAt: item.createdAt
      })),

      ...bookings.map((item) => ({
        title: 'Room booking updated',
        description: `${item.name} - ${item.building}`,
        createdAt: item.updatedAt
      })),

      ...complaints.map((item) => ({
        title: 'New complaint submitted',
        description: item.title,
        createdAt: item.createdAt
      })),

      ...lostItems.map((item) => ({
        title: `${item.type} item reported`,
        description: item.name,
        createdAt: item.createdAt
      }))
    ]

    activities.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    )

    res.json(activities.slice(0, 8))

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

export default router
