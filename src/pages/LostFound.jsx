import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaSearch, 
  FaPlus, 
  FaFilter, 
  FaBox, 
  FaMapMarkerAlt, 
  FaUser, 
  FaClock, 
  FaCheckCircle   // 👈 YEH IMPORT ADD KAREN
} from 'react-icons/fa';
import ItemCard from '../components/LostFound/ItemCard';

const LostFound = ({ isDark }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  // eslint-disable-next-line no-unused-vars
  const [items, setItems] = useState([
    { id: 1, title: 'Black Wallet', category: 'lost', description: 'Black leather wallet with cards', location: 'Cafeteria', date: '2024-02-15', status: 'pending', image: null, user: 'Ali Raza' },
    { id: 2, title: 'iPhone 13', category: 'lost', description: 'iPhone 13 with blue case', location: 'Library', date: '2024-02-14', status: 'found', image: null, user: 'Sara Khan' },
    { id: 3, title: 'Keys', category: 'found', description: 'Set of 3 keys with keychain', location: 'Main Hall', date: '2024-02-13', status: 'pending', image: null, user: 'Ahmed Malik' },
    { id: 4, title: 'Library Card', category: 'lost', description: 'Student library card', location: 'Computer Lab', date: '2024-02-12', status: 'pending', image: null, user: 'Fatima Ahmed' }
  ]);

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || item.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container py-4 py-lg-5">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="display-6 fw-bold">
            <span className="green">Lost</span> & <span className="blue">Found</span>
          </h1>
          <p className="text-secondary">Post lost items or browse found items</p>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="row mb-4 g-3">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text bg-transparent border-end-0">
              <FaSearch className="green" />
            </span>
            <input
              type="text"
              className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
              placeholder="Search items by title, description or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-4">
          <div className="input-group">
            <span className="input-group-text bg-transparent border-end-0">
              <FaFilter className="blue" />
            </span>
            <select
              className={`form-select border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Items</option>
              <option value="lost">Lost Items</option>
              <option value="found">Found Items</option>
            </select>
          </div>
        </div>
        <div className="col-md-2">
          <Link to="/lost-found/post" className="btn btn-green w-100">
            <FaPlus className="me-2" /> Post Item
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="feature-icon bg-green bg-opacity-10 me-3">
                  <FaBox className="green" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">{items.filter(i => i.category === 'lost').length}</h6>
                  <small className="text-secondary">Lost Items</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="feature-icon bg-blue bg-opacity-10 me-3">
                  <FaSearch className="blue" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">{items.filter(i => i.category === 'found').length}</h6>
                  <small className="text-secondary">Found Items</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="feature-icon bg-warning bg-opacity-10 me-3">
                  <FaClock className="text-warning" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">{items.filter(i => i.status === 'pending').length}</h6>
                  <small className="text-secondary">Pending</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div className="feature-icon bg-success bg-opacity-10 me-3">
                  <FaCheckCircle className="text-success" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">{items.filter(i => i.status === 'found' || i.status === 'resolved').length}</h6>
                  <small className="text-secondary">Resolved</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="row g-4">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <div className="col-md-6 col-lg-4 col-xl-3" key={item.id}>
              <ItemCard item={item} isDark={isDark} />
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className={`card border-0 shadow-sm p-5 text-center ${isDark ? 'bg-dark-card' : ''}`}>
              <FaBox size={50} className="text-secondary mb-3 mx-auto" />
              <h5>No items found</h5>
              <p className="text-secondary mb-3">Try adjusting your search or filter</p>
              <Link to="/lost-found/post" className="btn btn-green">
                <FaPlus className="me-2" /> Post an Item
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LostFound;