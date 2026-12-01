
import { useEffect, useState } from 'react'
import API from '../services/api'

import DashboardSections from '../components/DashboardSections'
import Announcements from '../components/Announcements'

import {
  Users,
  CalendarDays,
  DoorOpen,
  MessageSquare
} from 'lucide-react'

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    upcomingEvents: 0,
    roomBookings: 0,
    openComplaints: 0
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await API.get('/dashboard/stats')
        setStats(response.data)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load dashboard'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: Users
    },
    {
      title: 'Upcoming Events',
      value: stats.upcomingEvents,
      icon: CalendarDays
    },
    {
      title: 'Room Bookings',
      value: stats.roomBookings,
      icon: DoorOpen
    },
    {
      title: 'Open Complaints',
      value: stats.openComplaints,
      icon: MessageSquare
    }
  ]

  function downloadReport() {
    const report = [
      'CampusConnect - Campus Overview',
      `Generated: ${new Date().toLocaleString()}`,
      '',
      `Total Students: ${stats.totalStudents}`,
      `Upcoming Events: ${stats.upcomingEvents}`,
      `Room Bookings: ${stats.roomBookings}`,
      `Open Complaints: ${stats.openComplaints}`
    ].join('\n')

    const blob = new Blob([report], {
      type: 'text/plain'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'CampusConnect-Report.txt'
    link.click()

    URL.revokeObjectURL(url)
  }

  return (
    <section className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h2>Campus Overview</h2>
          <p>Here's what's happening on your campus today.</p>
        </div>

        <button
          className="report-btn"
          onClick={downloadReport}
          disabled={loading}
        >
          Download Report
        </button>
      </div>

      {error && <p className="auth-error">{error}</p>}

      <div className="stats-grid">

        {statCards.map((item) => {
          const Icon = item.icon

          return (
            <div className="stat-card" key={item.title}>

              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={21} />
                </div>
              </div>

              <h3>{loading ? '...' : item.value}</h3>
              <p>{item.title}</p>

            </div>
          )
        })}

      </div>

      <DashboardSections />
      <Announcements />

    </section>
  )
}

export default Dashboard
