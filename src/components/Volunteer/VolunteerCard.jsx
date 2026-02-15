import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaClock, FaMapMarkerAlt, FaUsers, FaHandsHelping, FaCheckCircle, FaSpinner } from 'react-icons/fa';

const VolunteerCard = ({ event, isDark }) => {
  const getStatusBadge = (status) => {
    switch(status) {
      case 'upcoming': return 'bg-info text-white';
      case 'full': return 'bg-warning text-dark';
      case 'completed': return 'bg-success text-white';
      default: return 'bg-secondary text-white';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'upcoming': return <FaClock className="me-1" />;
      case 'full': return <FaSpinner className="me-1" />;
      case 'completed': return <FaCheckCircle className="me-1" />;
      default: return null;
    }
  };

  const progress = (event.registered / event.slots) * 100;

  return (
    <div className={`card border-0 shadow-sm h-100 ${isDark ? 'bg-dark-card' : ''}`}>
      <div className="card-body p-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="feature-icon bg-green bg-opacity-10">
            <FaHandsHelping className="green" />
          </div>
          <span className={`badge ${getStatusBadge(event.status)} d-flex align-items-center`}>
            {getStatusIcon(event.status)}
            {event.status}
          </span>
        </div>

        {/* Title */}
        <h5 className="fw-bold mb-2">{event.title}</h5>
        <p className="small text-secondary mb-3">{event.description}</p>

        {/* Details */}
        <div className="d-flex flex-column gap-2 mb-3">
          <div className="d-flex align-items-center">
            <FaCalendar className="green me-2" size={14} />
            <span className="small">{event.date}</span>
          </div>
          <div className="d-flex align-items-center">
            <FaClock className="blue me-2" size={14} />
            <span className="small">{event.time}</span>
          </div>
          <div className="d-flex align-items-center">
            <FaMapMarkerAlt className="green me-2" size={14} />
            <span className="small">{event.location}</span>
          </div>
          <div className="d-flex align-items-center">
            <FaUsers className="blue me-2" size={14} />
            <span className="small">{event.role}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <small className="text-secondary">Registration</small>
            <small className="fw-semibold">{event.registered}/{event.slots}</small>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div 
              className="progress-bar bg-green" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Button */}
        <Link to={`/volunteer/${event.id}`} className="btn btn-outline-green w-100">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default VolunteerCard;