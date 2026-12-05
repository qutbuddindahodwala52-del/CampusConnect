
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Search,
  MessageSquare,
  Settings,
  GraduationCap,
  Info,
  X
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

function Sidebar({ isOpen, closeSidebar }) {
  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>

        <div className="brand">

          <GraduationCap size={30} />

          <h4>CampusConnect</h4>

          <button
            className="sidebar-close"
            onClick={closeSidebar}
          >
            <X size={20} />
          </button>

        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav className="sidebar-menu">

          <NavLink to="/" end className="menu-item" onClick={closeSidebar}>
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink to="/events" className="menu-item" onClick={closeSidebar}>
            <CalendarDays size={19} />
            Events
          </NavLink>

          <NavLink to="/bookings" className="menu-item" onClick={closeSidebar}>
            <BookOpen size={19} />
            Room Booking
          </NavLink>

          <NavLink to="/lost-found" className="menu-item" onClick={closeSidebar}>
            <Search size={19} />
            Lost & Found
          </NavLink>

          <NavLink to="/complaints" className="menu-item" onClick={closeSidebar}>
            <MessageSquare size={19} />
            Complaints
          </NavLink>

          <NavLink to="/about" className="menu-item" onClick={closeSidebar}>
            <Info size={19} />
            About Us
          </NavLink>

        </nav>

        <div className="sidebar-bottom">

          <NavLink to="/settings" className="menu-item" onClick={closeSidebar}>
            <Settings size={19} />
            Settings
          </NavLink>

        </div>

      </aside>
    </>
  )
}

export default Sidebar
