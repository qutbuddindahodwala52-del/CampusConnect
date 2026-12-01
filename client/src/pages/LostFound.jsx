
import { useEffect, useState } from 'react'
import API from '../services/api'

import {
  Search,
  Plus,
  X,
  MapPin,
  CalendarDays,
  Trash2,
  Package,
  ImagePlus
} from 'lucide-react'

function LostFound() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')

  const initialForm = {
    name: '',
    category: 'Personal Items',
    type: 'Lost',
    location: '',
    date: '',
    description: ''
  }

  const [formData, setFormData] = useState(initialForm)

  // Fetch items from MongoDB
  async function fetchItems() {
    try {
      const response = await API.get('/lost-found')
      setItems(response.data)
      setError('')
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load items'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  function handleChange(e) {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // Select and preview image
  function handleImage(e) {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image.')
      e.target.value = ''
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Image must be smaller than 2 MB.')
      e.target.value = ''
      return
    }

    setImageFile(file)

    const reader = new FileReader()

    reader.onload = () => {
      setImagePreview(reader.result)
    }

    reader.readAsDataURL(file)
  }

  // Save item in MongoDB
  async function handleSubmit(e) {
    e.preventDefault()

    try {
      setError('')

      const data = new FormData()

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value)
      })

      if (imageFile) {
        data.append('image', imageFile)
      }

      const response = await API.post('/lost-found', data)

      setItems((prev) => [response.data, ...prev])

      setFormData(initialForm)
      setImageFile(null)
      setImagePreview('')
      setShowModal(false)

    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to submit report'
      )
    }
  }

  // Delete item from MongoDB
  async function deleteItem(id) {
    try {
      await API.delete(`/lost-found/${id}`)

      setItems((prev) =>
        prev.filter((item) => item._id !== id)
      )

    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to delete item'
      )
    }
  }

  // Update item status in MongoDB
  async function updateStatus(id) {
    try {
      const response = await API.put(`/lost-found/${id}`, {
        status: 'Claimed'
      })

      setItems((prev) =>
        prev.map((item) =>
          item._id === id ? response.data : item
        )
      )

    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to update status'
      )
    }
  }

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.location.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h2>Lost & Found</h2>
          <p>Report and find lost items around campus.</p>
        </div>

        <button
          className="report-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={17} />
          Report Item
        </button>
      </div>

      {error && <p className="auth-error">{error}</p>}

      <div className="event-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="events-grid">

        {loading ? (
          <p>Loading items...</p>
        ) : filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div className="event-card" key={item._id}>

              {item.image && (
                <img
                  src={`http://localhost:5000${item.image}`}
                  alt={item.name}
                  className="lost-item-image"
                />
              )}

              <div className="event-card-top">
                <span>{item.category}</span>

                <span className="event-status">
                  {item.type}
                </span>
              </div>

              <h3>{item.name}</h3>

              <p className="complaint-description">
                {item.description}
              </p>

              <div className="event-details">
                <p>
                  <MapPin size={16} />
                  {item.location}
                </p>

                <p>
                  <CalendarDays size={16} />
                  {item.date}
                </p>
              </div>

              <div className="lost-item-actions">

                <span className={
                  item.status === 'Claimed'
                    ? 'claimed-status'
                    : 'open-status'
                }>
                  {item.status}
                </span>

                {item.status === 'Open' && (
                  <button
                    className="claim-btn"
                    onClick={() => updateStatus(item._id)}
                  >
                    Mark Claimed
                  </button>
                )}

              </div>

              <button
                className="event-delete-btn"
                onClick={() => deleteItem(item._id)}
              >
                <Trash2 size={15} />
                Delete Item
              </button>

            </div>
          ))
        ) : (
          <div className="no-events">
            <Package size={35} />
            <h3>No Items Found</h3>
            <p>Try another search.</p>
          </div>
        )}

      </div>

      {showModal && (
        <div className="event-modal-overlay">
          <div className="event-modal">

            <div className="modal-header">
              <h3>Report Lost / Found Item</h3>

              <button
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Item Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter item name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Report Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Lost</option>
                <option>Found</option>
              </select>

              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Personal Items</option>
                <option>Accessories</option>
                <option>Documents</option>
                <option>Electronics</option>
                <option>Books</option>
                <option>Other</option>
              </select>

              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Where was it lost or found?"
                value={formData.location}
                onChange={handleChange}
                required
              />

              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe the item..."
                value={formData.description}
                onChange={handleChange}
                rows="3"
                required
              />

              <label>Item Image (Optional)</label>

              <label className="image-upload-label">
                <ImagePlus size={18} />
                Choose Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                />
              </label>

              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Item preview"
                  className="lost-item-preview"
                />
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="report-btn">
                  Submit Report
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </section>
  )
}

export default LostFound
