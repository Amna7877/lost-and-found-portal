import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBox, FaSearch, FaEye, FaEdit, FaTrash, FaClock, FaCheckCircle, FaSpinner, FaMapMarkerAlt } from 'react-icons/fa';

const MyItems = ({ isDark }) => {
  const [items, setItems] = useState([
    { 
      id: 1, 
      title: 'Black Wallet', 
      category: 'lost', 
      description: 'Black leather wallet with cards and cash',
      location: 'Cafeteria', 
      date: '2024-02-15', 
      status: 'pending',
      image: null 
    },
    { 
      id: 2, 
      title: 'iPhone 13', 
      category: 'lost', 
      description: 'iPhone 13 with blue case, screen protector',
      location: 'Library', 
      date: '2024-02-14', 
      status: 'found',
      image: null 
    },
    { 
      id: 3, 
      title: 'Keys', 
      category: 'found', 
      description: 'Set of 3 keys with red keychain',
      location: 'Main Hall', 
      date: '2024-02-13', 
      status: 'pending',
      image: null 
    },
    { 
      id: 4, 
      title: 'Library Card', 
      category: 'lost', 
      description: 'Student library card - Name: Ali Raza',
      location: 'Computer Lab', 
      date: '2024-02-12', 
      status: 'resolved',
      image: null 
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <FaClock className="text-warning" />;
      case 'found': return <FaCheckCircle className="text-success" />;
      case 'resolved': return <FaCheckCircle className="text-primary" />;
      default: return null;
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending': return 'bg-warning text-dark';
      case 'found': return 'bg-success text-white';
      case 'resolved': return 'bg-primary text-white';
      default: return 'bg-secondary text-white';
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const stats = {
    total: items.length,
    pending: items.filter(i => i.status === 'pending').length,
    resolved: items.filter(i => i.status === 'found' || i.status === 'resolved').length
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="fw-bold">My Items</h4>
              <p className="text-secondary">Manage your lost and found items</p>
            </div>
            <Link to="/lost-found/post" className="btn btn-green">
              <FaBox className="me-2" /> Post New Item
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <h5 className="fw-bold mb-0">{stats.total}</h5>
              <small className="text-secondary">Total Items</small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <h5 className="fw-bold mb-0 text-warning">{stats.pending}</h5>
              <small className="text-secondary">Pending</small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <h5 className="fw-bold mb-0 text-success">{stats.resolved}</h5>
              <small className="text-secondary">Resolved</small>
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
            placeholder="Search items..."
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
              className={`btn ${filter === 'pending' ? 'btn-warning' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('pending')}
            >
              <FaClock className="me-1" /> Pending
            </button>
            <button
              className={`btn ${filter === 'found' ? 'btn-success' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('found')}
            >
              <FaCheckCircle className="me-1" /> Found
            </button>
            <button
              className={`btn ${filter === 'resolved' ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setFilter('resolved')}
            >
              <FaCheckCircle className="me-1" /> Resolved
            </button>
          </div>
        </div>
      </div>

      {/* Items List */}
      <div className="row g-3">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <div className="col-12" key={item.id}>
              <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
                <div className="card-body p-3">
                  <div className="d-flex align-items-center">
                    {/* Icon */}
                    <div className={`feature-icon me-3 ${item.category === 'lost' ? 'bg-danger' : 'bg-success'} bg-opacity-10`}>
                      {item.category === 'lost' ? <FaBox className="text-danger" /> : <FaSearch className="text-success" />}
                    </div>

                    {/* Content */}
                    <div className="flex-grow-1">
                      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
                        <div>
                          <h6 className="fw-bold mb-1">{item.title}</h6>
                          <p className="small text-secondary mb-1">{item.description.substring(0, 60)}...</p>
                          <div className="d-flex gap-3 small">
                            <span><FaMapMarkerAlt className="me-1" /> {item.location}</span>
                            <span><FaClock className="me-1" /> {item.date}</span>
                          </div>
                        </div>
                        <div className="d-flex align-items-center gap-2 mt-2 mt-md-0">
                          <span className={`badge ${getStatusBadge(item.status)} d-flex align-items-center p-2`}>
                            {getStatusIcon(item.status)}
                            <span className="ms-1">{item.status}</span>
                          </span>
                          <Link to={`/lost-found/${item.id}`} className="btn btn-sm btn-outline-green">
                            <FaEye />
                          </Link>
                          <Link to={`/lost-found/edit/${item.id}`} className="btn btn-sm btn-outline-blue">
                            <FaEdit />
                          </Link>
                          <button onClick={() => handleDelete(item.id)} className="btn btn-sm btn-outline-danger">
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className={`card border-0 shadow-sm p-5 text-center ${isDark ? 'bg-dark-card' : ''}`}>
              <FaBox size={50} className="text-secondary mb-3 mx-auto" />
              <h5>No items found</h5>
              <p className="text-secondary mb-3">You haven't posted any items yet</p>
              <Link to="/lost-found/post" className="btn btn-green">
                Post an Item
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyItems;