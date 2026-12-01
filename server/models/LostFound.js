
import mongoose from 'mongoose'

const lostFoundSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  type: {
    type: String,
    enum: ['Lost', 'Found'],
    required: true
  },
  location: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: '' },
  status: {
    type: String,
    enum: ['Open', 'Claimed'],
    default: 'Open'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true })

export default mongoose.model('LostFound', lostFoundSchema)
