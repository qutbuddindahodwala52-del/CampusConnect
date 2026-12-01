import { Megaphone, CalendarDays } from 'lucide-react'

function Announcements() {

  const announcements = [
    {
      title: 'Annual Tech Fest 2026',
      description: 'Registrations are now open for the annual college tech fest.',
      date: 'Nov 28, 2026',
      type: 'Event'
    },
    {
      title: 'Library Timing Update',
      description: 'The library will remain open until 8 PM this week.',
      date: 'Nov 27, 2026',
      type: 'Notice'
    },
    {
      title: 'Project Submission',
      description: 'Final year project submissions are due next week.',
      date: 'Nov 26, 2026',
      type: 'Important'
    }
  ]

  return (
    <div className="announcements-card">

      <h5>Latest Announcements</h5>

      {announcements.map((item, index) => (
        <div className="announcement-item" key={index}>

          <div className="announcement-icon">
            <Megaphone size={20} />
          </div>

          <div className="announcement-info">
            <strong>{item.title}</strong>
            <p>{item.description}</p>

            <small>
              <CalendarDays size={13} />
              {item.date} · {item.type}
            </small>
          </div>

        </div>
      ))}

    </div>
  )
}

export default Announcements