
import mongoose from 'mongoose'

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  building: { type: String, required: true },
  capacity: { type: Number, required: true },
  type: { type: String, required: true },
  status: {
    type: String,
    enum: ['Available', 'Booked'],
    default: 'Available'
  },
  bookingDate: { type: String, default: '' },
  bookingTime: { type: String, default: '' },
  bookedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  }
}, { timestamps: true })

export default mongoose.model('Room', roomSchema)
