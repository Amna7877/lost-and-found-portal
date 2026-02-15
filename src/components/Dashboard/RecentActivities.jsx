import React from 'react';
import { FaBox, FaExclamationTriangle, FaHandsHelping, FaSearch, FaClock, FaCheckCircle, FaSpinner } from 'react-icons/fa';

const RecentActivities = ({ activities, isDark }) => {
  const getActivityIcon = (type) => {
    switch(type) {
      case 'lost': 
        return <div className="bg-danger bg-opacity-10 p-2 rounded"><FaBox className="text-danger" /></div>;
      case 'found': 
        return <div className="bg-success bg-opacity-10 p-2 rounded"><FaSearch className="text-success" /></div>;
      case 'complaint': 
        return <div className="bg-warning bg-opacity-10 p-2 rounded"><FaExclamationTriangle className="text-warning" /></div>;
      case 'volunteer': 
        return <div className="bg-info bg-opacity-10 p-2 rounded"><FaHandsHelping className="text-info" /></div>;
      default: 
        return <div className="bg-secondary bg-opacity-10 p-2 rounded"><FaClock className="text-secondary" /></div>;
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending': return <span className="badge bg-warning text-dark"><FaClock className="me-1" /> Pending</span>;
      case 'in-progress': return <span className="badge bg-info"><FaSpinner className="me-1 spinner" /> In Progress</span>;
      case 'found': return <span className="badge bg-success"><FaCheckCircle className="me-1" /> Found</span>;
      case 'registered': return <span className="badge bg-primary"><FaCheckCircle className="me-1" /> Registered</span>;
      case 'resolved': return <span className="badge bg-success"><FaCheckCircle className="me-1" /> Resolved</span>;
      default: return <span className="badge bg-secondary">{status}</span>;
    }
  };

  return (
    <div className={`card border-0 shadow-sm h-100 ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold mb-0">Recent Activities</h5>
          <span className="badge bg-green bg-opacity-10 text-green px-3 py-2">
            {activities.length} new
          </span>
        </div>
        
        <div className="timeline position-relative">
          {activities.map((activity) => (
            <div key={activity.id} className="d-flex mb-4 position-relative">
              <div className="me-3">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-start mb-1">
                  <div>
                    <h6 className="fw-semibold mb-1">{activity.title}</h6>
                    <p className="small text-secondary mb-1">by {activity.user}</p>
                  </div>
                  {getStatusBadge(activity.status)}
                </div>
                <small className="text-secondary">
                  <FaClock className="me-1" size={10} /> {activity.time}
                </small>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-3">
          <button className="btn btn-link green text-decoration-none">
            View All Activities <FaArrowRight className="ms-1" size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentActivities;