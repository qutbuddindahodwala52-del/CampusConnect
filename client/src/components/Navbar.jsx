
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  LogOut
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar({ openSidebar }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="navbar-top">

      <div className="navbar-left">

        <button
          className="menu-button"
          onClick={openSidebar}
        >
          <Menu size={22} />
        </button>

        <div>
          <h5>Dashboard</h5>
          <p>Welcome back! Here's what's happening on campus.</p>
        </div>

      </div>

      <div className="navbar-actions">

        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
          <span></span>
        </button>

        <div className="profile">

          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          <div className="profile-info">
            <strong>{user?.name || 'User'}</strong>
            <small>{user?.role || 'Student'}</small>
          </div>

          <ChevronDown size={16} />

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut size={17} />
          Logout
        </button>

      </div>

    </header>
  )
}

export default Navbar
