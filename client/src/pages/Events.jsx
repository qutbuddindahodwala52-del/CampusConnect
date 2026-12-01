
import { useEffect, useState } from 'react'
import API from '../services/api'

import {
  CalendarDays,
  Search,
  Plus,
  MapPin,
  Clock,
  X,
  Trash2
} from 'lucide-react'

function Events() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    category: 'Technology',
    date: '',
    time: '',
    location: ''
  })

  // Fetch events from MongoDB
  useEffect(() => {
    fetchEvents()
  }, [])

  async function fetchEvents() {
    try {
      setLoading(true)

      const response = await API.get('/events')
      setEvents(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load events')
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

  // Save event in MongoDB
  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await API.post('/events', formData)

      setEvents((prev) => [response.data, ...prev])

      setFormData({
        title: '',
        category: 'Technology',
        date: '',
        time: '',
        location: ''
      })

      setShowModal(false)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event')
    }
  }

  // Delete event from MongoDB
  async function deleteEvent(id) {
    try {
      await API.delete(`/events/${id}`)

      setEvents((prev) =>
        prev.filter((event) => event._id !== id)
      )

      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete event')
    }
  }

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase()) ||
    event.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h2>Campus Events</h2>
          <p>Discover and explore upcoming campus events.</p>
        </div>

        <button
          className="report-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={17} />
          Create Event
        </button>
      </div>

      {error && <p className="auth-error">{error}</p>}

      <div className="event-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="events-grid">

        {loading ? (
          <p>Loading events...</p>
        ) : filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (

            <div className="event-card" key={event._id}>

              <div className="event-card-top">
                <span>{event.category}</span>
                <span className="event-status">
                  {event.status}
                </span>
              </div>

              <h3>{event.title}</h3>

              <div className="event-details">
                <p>
                  <CalendarDays size={16} />
                  {event.date}
                </p>

                <p>
                  <Clock size={16} />
                  {event.time}
                </p>

                <p>
                  <MapPin size={16} />
                  {event.location}
                </p>
              </div>

              <button
                className="event-delete-btn"
                onClick={() => deleteEvent(event._id)}
              >
                <Trash2 size={15} />
                Delete Event
              </button>

            </div>

          ))
        ) : (
          <div className="no-events">
            <CalendarDays size={35} />
            <h3>No Events Found</h3>
            <p>Try another search.</p>
          </div>
        )}

      </div>

      {showModal && (

        <div className="event-modal-overlay">

          <div className="event-modal">

            <div className="modal-header">
              <h3>Create New Event</h3>

              <button
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Event Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter event title"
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
                <option>Technology</option>
                <option>Competition</option>
                <option>Cultural</option>
                <option>Sports</option>
                <option>Workshop</option>
              </select>

              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

              <label>Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />

              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter event location"
                value={formData.location}
                onChange={handleChange}
                required
              />

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="report-btn">
                  Create Event
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </section>
  )
}

export default Events
