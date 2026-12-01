
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Search,
  MessageSquare,
  Settings,
  GraduationCap,
  Info
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <GraduationCap size={30} />
        <h4>CampusConnect</h4>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav className="sidebar-menu">

        <NavLink to="/" end className="menu-item">
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/events" className="menu-item">
          <CalendarDays size={19} />
          Events
        </NavLink>

        <NavLink to="/bookings" className="menu-item">
          <BookOpen size={19} />
          Room Booking
        </NavLink>

        <NavLink to="/lost-found" className="menu-item">
          <Search size={19} />
          Lost & Found
        </NavLink>

        <NavLink to="/complaints" className="menu-item">
          <MessageSquare size={19} />
          Complaints
        </NavLink>

        <NavLink to="/about" className="menu-item">
          <Info size={19} />
          About Us
        </NavLink>

      </nav>

      <div className="sidebar-bottom">

        <NavLink to="/settings" className="menu-item">
          <Settings size={19} />
          Settings
        </NavLink>

      </div>

    </aside>
  )
}

export default Sidebar
