
import { useEffect, useState } from 'react'
import API from '../services/api'

import {
  Search,
  Plus,
  MapPin,
  Users,
  Clock,
  X,
  Trash2,
  CalendarDays,
  CheckCircle
} from 'lucide-react'

function Bookings() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(null)

  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    building: '',
    capacity: '',
    type: 'Meeting Room'
  })

  const [bookingData, setBookingData] = useState({
    date: '',
    time: ''
  })

  // Fetch rooms from MongoDB
  useEffect(() => {
    fetchRooms()
  }, [])

  async function fetchRooms() {
    try {
      setLoading(true)

      const response = await API.get('/rooms')
      setRooms(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load rooms')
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

  // Add room to MongoDB
  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await API.post('/rooms', {
        ...formData,
        capacity: Number(formData.capacity)
      })

      setRooms((prev) => [response.data, ...prev])

      setFormData({
        name: '',
        building: '',
        capacity: '',
        type: 'Meeting Room'
      })

      setShowModal(false)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add room')
    }
  }

  // Delete room from MongoDB
  async function deleteRoom(id) {
    try {
      await API.delete(`/rooms/${id}`)

      setRooms((prev) =>
        prev.filter((room) => room._id !== id)
      )

      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete room')
    }
  }

  function openBooking(room) {
    setSelectedRoom(room)

    setBookingData({
      date: '',
      time: ''
    })

    setShowBookingModal(true)
  }

  // Book room in MongoDB
  async function confirmBooking(e) {
    e.preventDefault()

    try {
      const response = await API.put(
        `/rooms/${selectedRoom._id}/book`,
        bookingData
      )

      const updatedRoom = response.data.room

      setRooms((prev) =>
        prev.map((room) =>
          room._id === updatedRoom._id ? updatedRoom : room
        )
      )

      setShowBookingModal(false)
      setSelectedRoom(null)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book room')
    }
  }

  // Cancel booking in MongoDB
  async function cancelBooking(id) {
    try {
      const response = await API.put(`/rooms/${id}/cancel`)

      const updatedRoom = response.data.room

      setRooms((prev) =>
        prev.map((room) =>
          room._id === updatedRoom._id ? updatedRoom : room
        )
      )

      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel booking')
    }
  }

  const filteredRooms = rooms.filter((room) =>
    room.name.toLowerCase().includes(search.toLowerCase()) ||
    room.building.toLowerCase().includes(search.toLowerCase()) ||
    room.type.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h2>Room Booking</h2>
          <p>Manage and explore available campus rooms.</p>
        </div>

        <button
          className="report-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={17} />
          Add Room
        </button>
      </div>

      {error && <p className="auth-error">{error}</p>}

      <div className="event-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search rooms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="events-grid">

        {loading ? (
          <p>Loading rooms...</p>
        ) : filteredRooms.length > 0 ? (
          filteredRooms.map((room) => (
            <div className="event-card" key={room._id}>

              <div className="event-card-top">
                <span>{room.type}</span>

                <span
                  className="event-status"
                  style={{
                    color: room.status === 'Booked'
                      ? '#f0a35a'
                      : '#40d99a'
                  }}
                >
                  {room.status}
                </span>
              </div>

              <h3>{room.name}</h3>

              <div className="event-details">
                <p>
                  <MapPin size={16} />
                  {room.building}
                </p>

                <p>
                  <Users size={16} />
                  Capacity: {room.capacity}
                </p>

                {room.status === 'Booked' ? (
                  <>
                    <p>
                      <CalendarDays size={16} />
                      {room.bookingDate}
                    </p>

                    <p>
                      <Clock size={16} />
                      {room.bookingTime}
                    </p>
                  </>
                ) : (
                  <p>
                    <CheckCircle size={16} />
                    Available for booking
                  </p>
                )}
              </div>

              {room.status === 'Available' ? (
                <button
                  className="report-btn"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => openBooking(room)}
                >
                  Book Room
                </button>
              ) : (
                <button
                  className="cancel-btn"
                  style={{ width: '100%' }}
                  onClick={() => cancelBooking(room._id)}
                >
                  Cancel Booking
                </button>
              )}

              <button
                className="event-delete-btn"
                onClick={() => deleteRoom(room._id)}
              >
                <Trash2 size={15} />
                Delete Room
              </button>

            </div>
          ))
        ) : (
          <div className="no-events">
            <Search size={35} />
            <h3>No Rooms Found</h3>
            <p>Try searching with another room name.</p>
          </div>
        )}

      </div>

      {showModal && (
        <div className="event-modal-overlay">
          <div className="event-modal">

            <div className="modal-header">
              <h3>Add New Room</h3>

              <button
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Room Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter room name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Building</label>
              <input
                type="text"
                name="building"
                placeholder="Enter building name"
                value={formData.building}
                onChange={handleChange}
                required
              />

              <label>Capacity</label>
              <input
                type="number"
                name="capacity"
                placeholder="Enter capacity"
                min="1"
                value={formData.capacity}
                onChange={handleChange}
                required
              />

              <label>Room Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Meeting Room</option>
                <option>Computer Lab</option>
                <option>Auditorium</option>
                <option>Classroom</option>
                <option>Sports Room</option>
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
                  Add Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showBookingModal && selectedRoom && (
        <div className="event-modal-overlay">
          <div className="event-modal">

            <div className="modal-header">
              <h3>Book {selectedRoom.name}</h3>

              <button
                type="button"
                onClick={() => setShowBookingModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={confirmBooking}>
              <label>Booking Date</label>
              <input
                type="date"
                min={new Date().toLocaleDateString('en-CA')}
                value={bookingData.date}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    date: e.target.value
                  })
                }
                required
              />

              <label>Booking Time</label>
              <input
                type="time"
                value={bookingData.time}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    time: e.target.value
                  })
                }
                required
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowBookingModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="report-btn">
                  Confirm Booking
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </section>
  )
}

export default Bookings
