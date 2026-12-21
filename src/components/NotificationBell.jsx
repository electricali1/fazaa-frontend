import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import * as notificationService from '../services/notificationService'
import './NotificationBell.css'

function NotificationBell() {
  const [unreadCount, setUnreadCount] = useState(0)
  const location = useLocation()

  useEffect(() => {
    async function loadCount() {
      try {
        const data = await notificationService.index()
        setUnreadCount(data.filter((n) => !n.isRead).length)
      } catch {
        setUnreadCount(0)
      }
    }

    loadCount()
    const timer = setInterval(loadCount, 30000)
    return () => clearInterval(timer)
  }, [location.pathname])

  return (
    <Link to="/notifications" className="bell" aria-label="Notifications">
      🔔
      {unreadCount > 0 && <span className="bell-count">{unreadCount}</span>}
    </Link>
  )
}

export default NotificationBell
