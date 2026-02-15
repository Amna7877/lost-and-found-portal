import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHandsHelping, FaUser, FaEnvelope, FaPhone, FaCalendar, FaCheckCircle, FaClock, FaSpinner } from 'react-icons/fa';

const VolunteerList = ({ isDark }) => {
  const [volunteers, setVolunteers] = useState([
    {
      id: 1,
      fullName: 'Ali Raza',
      email: 'ali.raza@example.com',
      phone: '0300-1234567',
      event: 'Tech Conference 2024',
      role: 'Registration Desk',
      availability: 'Full-time',
      status: 'approved',
      registeredDate: '2024-02-10'
    },
    {
      id: 2,
      fullName: 'Sara Khan',
      email: 'sara.khan@example.com',
      phone: '0312-9876543',
      event: 'Career Fair',
      role: 'Student Guide',
      availability: 'Weekends',
      status: 'pending',
      registeredDate: '2024-02-12'
    },
    {
      id: 3,
      fullName: 'Ahmed Malik',
      email: 'ahmed.malik@example.com',
      phone: '0333-5555555',
      event: 'Workshop on AI',
      role: 'Technical Support',
      availability: 'Evenings',
      status: 'approved',
      registeredDate: '2024-02-09'
    },
    {
      id: 4,
      fullName: 'Fatima Ahmed',
      email: 'fatima.ahmed@example.com',
      phone: '0345-1112223',
      event: 'Orientation Day',
      role: 'Event Management',
      availability: 'Full-time',
      status: 'rejected',
      registeredDate: '2024-02-08'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusBadge = (status) => {
    switch(status) {
      case 'approved': return 'bg-success text-white';
      case 'pending': return 'bg-warning text-dark';
      case 'rejected': return 'bg-danger text-white';
      default: return 'bg-secondary text-white';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'approved': return <FaCheckCircle className="me-1" />;
      case 'pending': return <FaClock className="me-1" />;
      case 'rejected': return <FaSpinner className="me-1" />;
      default: return null;
    }
  };

  const filteredVolunteers = volunteers.filter(v => {
    const matchesSearch = v.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.event.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || v.status === filter;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: volunteers.length,
    approved: volunteers.filter(v => v.status === 'approved').length,
    pending: volunteers.filter(v => v.status === 'pending').length,
    rejected: volunteers.filter(v => v.status === 'rejected').length
  };

  const handleStatusChange = (id, newStatus) => {
    setVolunteers(volunteers.map(v => 
      v.id === id ? { ...v, status: newStatus } : v
    ));
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <h4 className="fw-bold">Volunteer List</h4>
          <p className="text-secondary">Manage volunteer registrations</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3 text-center">
              <h5 className="fw-bold mb-0">{stats.total}</h5>
              <small className="text-secondary">Total</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3 text-center">
              <h5 className="fw-bold mb-0 text-success">{stats.approved}</h5>
              <small className="text-secondary">Approved</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3 text-center">
              <h5 className="fw-bold mb-0 text-warning">{stats.pending}</h5>
              <small className="text-secondary">Pending</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3 text-center">
              <h5 className="fw-bold mb-0 text-danger">{stats.rejected}</h5>
              <small className="text-secondary">Rejected</small>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="row mb-4 g-3">
        <div className="col-md-6">
          <input
            type="text"
            className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
            placeholder="Search by name, email or event..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <div className="d-flex gap-2 flex-wrap">
            <button
              className={`btn ${filter === 'all' ? 'btn-green' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`btn ${filter === 'approved' ? 'btn-success' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('approved')}
            >
              Approved
            </button>
            <button
              className={`btn ${filter === 'pending' ? 'btn-warning' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button
              className={`btn ${filter === 'rejected' ? 'btn-danger' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('rejected')}
            >
              Rejected
            </button>
          </div>
        </div>
      </div>

      {/* Volunteers Table */}
      <div className="table-responsive">
        <table className={`table table-hover align-middle ${isDark ? 'table-dark' : ''}`}>
          <thead className={isDark ? 'table-dark' : 'bg-light'}>
            <tr>
              <th>Volunteer</th>
              <th>Event & Role</th>
              <th>Contact</th>
              <th>Availability</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredVolunteers.length > 0 ? (
              filteredVolunteers.map(v => (
                <tr key={v.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="feature-icon bg-green bg-opacity-10 me-2">
                        <FaUser className="green" />
                      </div>
                      <div>
                        <div className="fw-semibold">{v.fullName}</div>
                        <small className="text-secondary">Registered: {v.registeredDate}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="fw-semibold">{v.event}</div>
                    <small className="text-secondary">{v.role}</small>
                  </td>
                  <td>
                    <div><FaEnvelope className="me-1" size={12} /> {v.email}</div>
                    <div><FaPhone className="me-1" size={12} /> {v.phone}</div>
                  </td>
                  <td>
                    <span className="badge bg-info bg-opacity-10 text-info p-2">
                      {v.availability}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${getStatusBadge(v.status)} d-flex align-items-center p-2`}>
                      {getStatusIcon(v.status)}
                      {v.status}
                    </span>
                  </td>
                  <td>
                    <div className="dropdown">
                      <button className="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
                        Actions
                      </button>
                      <ul className="dropdown-menu">
                        <li><button className="dropdown-item" onClick={() => handleStatusChange(v.id, 'approved')}>Approve</button></li>
                        <li><button className="dropdown-item" onClick={() => handleStatusChange(v.id, 'pending')}>Mark Pending</button></li>
                        <li><button className="dropdown-item text-danger" onClick={() => handleStatusChange(v.id, 'rejected')}>Reject</button></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li><Link to={`/volunteer/${v.id}`} className="dropdown-item">View Details</Link></li>
                      </ul>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-5">
                  <FaHandsHelping size={40} className="text-secondary mb-3" />
                  <h6>No volunteers found</h6>
                  <p className="text-secondary small">Try adjusting your search or filter</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VolunteerList;