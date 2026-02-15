import { useState } from 'react';
import { FaBell, FaCheckCircle, FaExclamationTriangle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const NotificationBell = ({ notifications, isDark }) => {
  const [showAll, setShowAll] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'success': return <FaCheckCircle className="text-success" />;
      case 'warning': return <FaExclamationTriangle className="text-warning" />;
      case 'info': return <FaInfoCircle className="text-info" />;
      default: return <FaBell className="text-secondary" />;
    }
  };

  const markAsRead = (id) => {
    console.log('Mark as read:', id);
  };

  const markAllAsRead = () => {
    console.log('Mark all as read');
  };

  return (
    <div className="dropdown">
      <button
        className="btn btn-link position-relative p-2"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <FaBell size={24} className={isDark ? 'text-white' : 'text-dark'} />
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
      
      <ul className={`dropdown-menu dropdown-menu-end p-0 shadow-lg ${isDark ? 'dropdown-menu-dark' : ''}`} style={{ width: '350px', maxWidth: '100%' }}>
        {/* Header */}
        <li className="dropdown-header d-flex justify-content-between align-items-center py-3 px-3">
          <span className="fw-bold">Notifications</span>
          {unreadCount > 0 && (
            <button 
              onClick={markAllAsRead}
              className="btn btn-sm btn-link green text-decoration-none p-0"
            >
              Mark all as read
            </button>
          )}
        </li>
        
        <li><hr className="dropdown-divider m-0" /></li>
        
        {/* Notifications List */}
        {notifications.length > 0 ? (
          <>
            {(showAll ? notifications : notifications.slice(0, 5)).map(notification => (
              <li key={notification.id}>
                <div className={`dropdown-item-text py-3 px-3 ${!notification.read ? 'bg-green bg-opacity-10' : ''}`}>
                  <div className="d-flex">
                    <div className="me-3 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-grow-1">
                      <p className="small mb-1">{notification.message}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-secondary">
                          <FaBell className="me-1" size={8} /> {notification.time}
                        </small>
                        {!notification.read && (
                          <button 
                            onClick={() => markAsRead(notification.id)}
                            className="btn btn-sm btn-link text-decoration-none p-0"
                            style={{ fontSize: '0.7rem' }}
                          >
                            <FaTimes />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
            
            {notifications.length > 5 && !showAll && (
              <li>
                <button 
                  onClick={() => setShowAll(true)}
                  className="dropdown-item text-center py-2 text-secondary"
                >
                  View {notifications.length - 5} more notifications
                </button>
              </li>
            )}
          </>
        ) : (
          <li className="dropdown-item-text text-center py-4 text-secondary">
            <FaBell size={30} className="mb-2 opacity-50" />
            <p className="mb-0">No notifications</p>
          </li>
        )}
        
        {/* Footer */}
        <li><hr className="dropdown-divider m-0" /></li>
        <li>
          <button className="dropdown-item text-center py-2 green">
            View All Notifications
          </button>
        </li>
      </ul>
    </div>
  );
};

export default NotificationBell;