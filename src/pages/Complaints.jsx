import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaPlus, FaFilter, FaCheckCircle, FaClock, FaSpinner, FaWifi, FaBolt, FaWater, FaTools } from 'react-icons/fa';
import ComplaintCard from '../components/Complaints/ComplaintCard';

const Complaints = ({ isDark }) => {
  const [filter, setFilter] = useState('all');
  // eslint-disable-next-line no-unused-vars
  const [complaints, setComplaints] = useState([
    { id: 1, title: 'Slow Internet Speed', category: 'internet', description: 'Internet is very slow in lab 3', status: 'in-progress', date: '2024-02-15', priority: 'high', location: 'Lab 3' },
    { id: 2, title: 'AC Not Working', category: 'maintenance', description: 'AC in classroom 2 not cooling', status: 'resolved', date: '2024-02-12', priority: 'medium', location: 'Room 202' },
    { id: 3, title: 'Water Leakage', category: 'water', description: 'Water leaking from ceiling in washroom', status: 'submitted', date: '2024-02-10', priority: 'high', location: 'Boys Washroom' },
    { id: 4, title: 'Electricity Issue', category: 'electricity', description: 'Lights flickering in corridor', status: 'pending', date: '2024-02-09', priority: 'medium', location: 'Ground Floor' }
  ]);

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'internet': return <FaWifi className="blue" />;
      case 'electricity': return <FaBolt className="yellow" />;
      case 'water': return <FaWater className="blue" />;
      case 'maintenance': return <FaTools className="green" />;
      default: return <FaExclamationTriangle className="orange" />;
    }
  };

  const filteredComplaints = filter === 'all' ? complaints : complaints.filter(c => c.status === filter);

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'pending' || c.status === 'submitted').length,
    inProgress: complaints.filter(c => c.status === 'in-progress').length,
    resolved: complaints.filter(c => c.status === 'resolved').length
  };

  return (
    <div className="container py-4 py-lg-5">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="display-6 fw-bold">
            <span className="blue">Complaints</span> <span className="green">Management</span>
          </h1>
          <p className="text-secondary">Submit and track your complaints</p>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <h3 className="fw-bold mb-0">{stats.total}</h3>
              <small className="text-secondary">Total Complaints</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <h3 className="fw-bold mb-0 text-warning">{stats.pending}</h3>
              <small className="text-secondary">Pending</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <h3 className="fw-bold mb-0 text-info">{stats.inProgress}</h3>
              <small className="text-secondary">In Progress</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <h3 className="fw-bold mb-0 text-success">{stats.resolved}</h3>
              <small className="text-secondary">Resolved</small>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="row mb-4 g-3">
        <div className="col-md-8">
          <div className="d-flex gap-2 flex-wrap">
            <button
              className={`btn ${filter === 'all' ? 'btn-green' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`btn ${filter === 'pending' ? 'btn-warning' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('pending')}
            >
              <FaClock className="me-1" /> Pending
            </button>
            <button
              className={`btn ${filter === 'in-progress' ? 'btn-info' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('in-progress')}
            >
              <FaSpinner className="me-1" /> In Progress
            </button>
            <button
              className={`btn ${filter === 'resolved' ? 'btn-success' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('resolved')}
            >
              <FaCheckCircle className="me-1" /> Resolved
            </button>
          </div>
        </div>
        <div className="col-md-4">
          <Link to="/complaints/new" className="btn btn-blue w-100">
            <FaPlus className="me-2" /> New Complaint
          </Link>
        </div>
      </div>

      {/* Complaints List */}
      <div className="row g-4">
        {filteredComplaints.map(complaint => (
          <div className="col-md-6 col-lg-4" key={complaint.id}>
            <ComplaintCard complaint={complaint} isDark={isDark} getCategoryIcon={getCategoryIcon} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Complaints;