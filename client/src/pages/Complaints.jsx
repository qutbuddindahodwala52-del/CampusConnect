
import { useEffect, useState } from 'react'
import API from '../services/api'

import {
  Plus,
  Search,
  X,
  Trash2,
  MessageSquare,
  Clock,
  AlertCircle
} from 'lucide-react'

function Complaints() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    category: 'Technical',
    description: '',
    priority: 'Medium'
  })

  // Fetch complaints from MongoDB
  useEffect(() => {
    fetchComplaints()
  }, [])

  async function fetchComplaints() {
    try {
      setLoading(true)
      const response = await API.get('/complaints')
      setComplaints(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load complaints')
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  // Save new complaint in MongoDB
  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await API.post('/complaints', formData)

      setComplaints([response.data, ...complaints])

      setFormData({
        title: '',
        category: 'Technical',
        description: '',
        priority: 'Medium'
      })

      setShowModal(false)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint')
    }
  }

  // Delete complaint from MongoDB
  async function deleteComplaint(id) {
    try {
      await API.delete(`/complaints/${id}`)

      setComplaints(
        complaints.filter((complaint) => complaint._id !== id)
      )
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete complaint')
    }
  }

  // Update complaint status in MongoDB
  async function updateStatus(id, status) {
    try {
      const response = await API.put(`/complaints/${id}`, { status })

      setComplaints(
        complaints.map((complaint) =>
          complaint._id === id ? response.data : complaint
        )
      )
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status')
    }
  }

  const filteredComplaints = complaints.filter((complaint) =>
    complaint.title.toLowerCase().includes(search.toLowerCase()) ||
    complaint.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h2>Complaints Management</h2>
          <p>Submit and track campus complaints.</p>
        </div>

        <button
          className="report-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={17} />
          New Complaint
        </button>
      </div>

      {error && <p className="auth-error">{error}</p>}

      <div className="event-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search complaints..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="events-grid">

        {loading ? (
          <p>Loading complaints...</p>
        ) : filteredComplaints.length > 0 ? (
          filteredComplaints.map((complaint) => (
            <div className="event-card" key={complaint._id}>

              <div className="event-card-top">
                <span>{complaint.category}</span>

                <span className="event-status">
                  {complaint.status}
                </span>
              </div>

              <h3>{complaint.title}</h3>

              <p className="complaint-description">
                {complaint.description}
              </p>

              <div className="event-details">
                <p>
                  <AlertCircle size={16} />
                  Priority: {complaint.priority}
                </p>

                <p>
                  <Clock size={16} />
                  Status: {complaint.status}
                </p>
              </div>

              <label>Update Status</label>

              <select
                className="complaint-status-select"
                value={complaint.status}
                onChange={(e) =>
                  updateStatus(complaint._id, e.target.value)
                }
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>

              <button
                className="event-delete-btn"
                onClick={() => deleteComplaint(complaint._id)}
              >
                <Trash2 size={15} />
                Delete Complaint
              </button>

            </div>
          ))
        ) : (
          <div className="no-events">
            <MessageSquare size={35} />
            <h3>No Complaints Found</h3>
            <p>Try searching with another complaint.</p>
          </div>
        )}

      </div>

      {showModal && (
        <div className="event-modal-overlay">
          <div className="event-modal">

            <div className="modal-header">
              <h3>Submit New Complaint</h3>

              <button
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Complaint Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter complaint title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Technical</option>
                <option>Infrastructure</option>
                <option>Academic</option>
                <option>General</option>
                <option>Other</option>
              </select>

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe your complaint..."
                value={formData.description}
                onChange={handleChange}
                rows="4"
                required
              />

              <label>Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="report-btn">
                  Submit Complaint
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </section>
  )
}

export default Complaints
