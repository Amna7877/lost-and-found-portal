import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaMapMarkerAlt, 
  FaUser, 
  FaClock, 
  FaEye, 
  FaBox,          // 👈 YEH ADD KAREN
  FaSearch        // 👈 YEH ADD KAREN
} from 'react-icons/fa';

const ItemCard = ({ item, isDark }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-warning';
      case 'found': return 'bg-success';
      case 'resolved': return 'bg-primary';
      default: return 'bg-secondary';
    }
  };

  return (
    <div className={`card border-0 shadow-sm h-100 ${isDark ? 'bg-dark-card' : ''}`}>
      {item.image ? (
        <img src={item.image} className="card-img-top" alt={item.title} style={{ height: '200px', objectFit: 'cover' }} />
      ) : (
        <div className={`card-img-top d-flex align-items-center justify-content-center ${item.category === 'lost' ? 'bg-danger' : 'bg-success'} bg-opacity-10`} style={{ height: '200px' }}>
          {item.category === 'lost' ? 
            <FaBox size={50} className="text-danger opacity-50" /> : 
            <FaSearch size={50} className="text-success opacity-50" />
          }
        </div>
      )}
      <div className="card-body p-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h6 className="fw-bold mb-0">{item.title}</h6>
          <span className={`badge ${getStatusColor(item.status)} text-white`}>
            {item.status}
          </span>
        </div>
        <p className="small text-secondary mb-2">{item.description.substring(0, 60)}...</p>
        <div className="d-flex flex-column gap-2 small">
          <div className="d-flex align-items-center">
            <FaMapMarkerAlt className="green me-2" size={12} />
            <span>{item.location}</span>
          </div>
          <div className="d-flex align-items-center">
            <FaUser className="blue me-2" size={12} />
            <span>{item.user}</span>
          </div>
          <div className="d-flex align-items-center">
            <FaClock className="text-secondary me-2" size={12} />
            <span>{item.date}</span>
          </div>
        </div>
      </div>
      <div className="card-footer bg-transparent border-0 p-3 pt-0">
        <Link to={`/lost-found/${item.id}`} className="btn btn-outline-green w-100">
          <FaEye className="me-2" /> View Details
        </Link>
      </div>
    </div>
  );
};

export default ItemCard;