import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaSpinner, FaCheckCircle, FaMapMarkerAlt, FaExclamationTriangle } from 'react-icons/fa';

const ComplaintCard = ({ complaint, isDark, getCategoryIcon }) => {
  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending': return 'bg-warning text-dark';
      case 'submitted': return 'bg-secondary text-white';
      case 'in-progress': return 'bg-info text-white';
      case 'resolved': return 'bg-success text-white';
      default: return 'bg-secondary text-white';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending':
      case 'submitted':
        return <FaClock className="me-1" />;
      case 'in-progress':
        return <FaSpinner className="me-1 spinner" />;
      case 'resolved':
        return <FaCheckCircle className="me-1" />;
      default:
        return null;
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'text-danger';
      case 'medium': return 'text-warning';
      case 'low': return 'text-info';
      default: return 'text-secondary';
    }
  };

  return (
    <div className={`card border-0 shadow-sm h-100 ${isDark ? 'bg-dark-card' : ''}`}>
      <div className="card-body p-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="d-flex align-items-center">
            <div className="feature-icon me-2">
              {getCategoryIcon(complaint.category)}
            </div>
            <h6 className="fw-bold mb-0">{complaint.title}</h6>
          </div>
          <span className={`badge ${getStatusBadge(complaint.status)}`}>
            {getStatusIcon(complaint.status)}
            {complaint.status}
          </span>
        </div>
        
        <p className="small text-secondary mb-2">{complaint.description.substring(0, 60)}...</p>
        
        <div className="d-flex justify-content-between align-items-center mb-2">
          <small className="text-secondary">
            <FaMapMarkerAlt className="me-1" /> {complaint.location}
          </small>
          <small className={getPriorityColor(complaint.priority)}>
            <FaExclamationTriangle className="me-1" /> {complaint.priority}
          </small>
        </div>
        
        <small className="text-secondary">{complaint.date}</small>
        
        <Link to={`/complaints/${complaint.id}`} className="btn btn-outline-blue w-100 mt-3">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ComplaintCard;
