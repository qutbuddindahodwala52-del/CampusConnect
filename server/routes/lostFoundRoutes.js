
import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import LostFound from '../models/LostFound.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

const uploadDir = 'uploads'

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}${path.extname(file.originalname)}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'))
    }
  }
})

router.get('/', protect, async (req, res) => {
  try {
    const items = await LostFound.find().sort({ createdAt: -1 })
    res.json(items)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const item = await LostFound.create({
      ...req.body,
      image: req.file ? `/uploads/${req.file.filename}` : '',
      createdBy: req.user._id
    })

    res.status(201).json(item)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.put('/:id', protect, async (req, res) => {
  try {
    const item = await LostFound.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    )

    if (!item) {
      return res.status(404).json({ message: 'Item not found' })
    }

    res.json(item)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await LostFound.findByIdAndDelete(req.params.id)

    if (!item) {
      return res.status(404).json({ message: 'Item not found' })
    }

    res.json({ message: 'Item deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
