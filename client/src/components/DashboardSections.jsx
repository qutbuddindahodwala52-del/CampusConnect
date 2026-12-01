
import { useEffect, useState } from 'react'
import {
  CalendarDays,
  Clock,
  MapPin
} from 'lucide-react'

import API from '../services/api'

function DashboardSections() {
  const [events, setEvents] = useState([])
  const [activities, setActivities] = useState([])

  const [eventsLoading, setEventsLoading] = useState(true)
  const [activitiesLoading, setActivitiesLoading] = useState(true)

  const [eventError, setEventError] = useState('')
  const [activityError, setActivityError] = useState('')

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await API.get('/events')

        const today = new Date().toISOString().split('T')[0]

        const upcoming = response.data
          .filter((event) => event.date >= today)
          .sort((a, b) => a.date.localeCompare(b.date))

        setEvents(upcoming)

      } catch (err) {
        setEventError(
          err.response?.data?.message || 'Failed to load events'
        )
      } finally {
        setEventsLoading(false)
      }
    }

    async function fetchActivities() {
      try {
        const response = await API.get('/dashboard/activities')
        setActivities(response.data)

      } catch (err) {
        setActivityError(
          err.response?.data?.message || 'Failed to load activities'
        )
      } finally {
        setActivitiesLoading(false)
      }
    }

    fetchEvents()
    fetchActivities()
  }, [])

  function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }
    )
  }

  function timeAgo(date) {
    const seconds = Math.floor(
      (Date.now() - new Date(date).getTime()) / 1000
    )

    if (!Number.isFinite(seconds)) return 'Recently'

    if (seconds < 60) return 'Just now'

    const minutes = Math.floor(seconds / 60)

    if (minutes < 60) {
      return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`
    }

    const hours = Math.floor(minutes / 60)

    if (hours < 24) {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
    }

    const days = Math.floor(hours / 24)

    if (days < 30) {
      return `${days} ${days === 1 ? 'day' : 'days'} ago`
    }

    return new Date(date).toLocaleDateString('en-IN')
  }

  return (
    <div className="dashboard-sections">

      {/* Recent Activities */}

      <section className="section-card activities-card">

        <h5>Recent Activities</h5>

        {activitiesLoading ? (
          <p>Loading activities...</p>
        ) : activityError ? (
          <p>{activityError}</p>
        ) : activities.length > 0 ? (
          activities.map((activity, index) => (
            <div className="activity-item" key={index}>

              <div className="activity-dot"></div>

              <div className="activity-info">
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
                <small>{timeAgo(activity.createdAt)}</small>
              </div>

            </div>
          ))
        ) : (
          <p>No recent activities available.</p>
        )}

      </section>


      {/* Upcoming Events */}

      <section className="section-card upcoming-events-card">

        <h5>Upcoming Events</h5>

        {eventsLoading ? (
          <p>Loading events...</p>
        ) : eventError ? (
          <p>{eventError}</p>
        ) : events.length > 0 ? (
          events.map((event) => (
            <div className="event-item" key={event._id}>

              <div className="event-icon">
                <CalendarDays size={20} />
              </div>

              <div className="event-info">
                <strong>{event.title}</strong>

                <p>
                  <Clock size={13} />
                  {formatDate(event.date)} · {event.time}
                </p>

                <p>
                  <MapPin size={13} />
                  {event.location}
                </p>
              </div>

            </div>
          ))
        ) : (
          <p>No upcoming events available.</p>
        )}

      </section>

    </div>
  )
}

export default DashboardSections
