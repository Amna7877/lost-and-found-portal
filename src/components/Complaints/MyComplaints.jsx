import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaClock, FaSpinner, FaCheckCircle, FaEye } from 'react-icons/fa';

const MyComplaints = ({ isDark }) => {
  const [complaints] = useState([
    { id: 1, title: 'Slow Internet', category: 'internet', status: 'in-progress', date: '2024-02-15', priority: 'high' },
    { id: 2, title: 'AC Not Working', category: 'maintenance', status: 'resolved', date: '2024-02-12', priority: 'medium' },
    { id: 3, title: 'Water Leakage', category: 'water', status: 'pending', date: '2024-02-10', priority: 'high' }
  ]);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending': return 'bg-warning text-dark';
      case 'in-progress': return 'bg-info text-white';
      case 'resolved': return 'bg-success text-white';
      default: return 'bg-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <FaClock />;
      case 'in-progress': return <FaSpinner className="spinner" />;
      case 'resolved': return <FaCheckCircle />;
      default: return null;
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">My Complaints</h4>
        <Link to="/complaints/new" className="btn btn-blue">New Complaint</Link>
      </div>

      <div className="row g-3">
        {complaints.map(complaint => (
          <div className="col-12" key={complaint.id}>
            <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="fw-bold mb-1">{complaint.title}</h6>
                    <small className="text-secondary">{complaint.category} • {complaint.date}</small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className={`badge ${getStatusBadge(complaint.status)} d-flex align-items-center gap-1 p-2`}>
                      {getStatusIcon(complaint.status)}
                      {complaint.status}
                    </span>
                    <Link to={`/complaints/${complaint.id}`} className="btn btn-sm btn-outline-green">
                      <FaEye />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyComplaints;