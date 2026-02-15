import React from 'react';

const StatsCard = ({ icon, title, value, subtitle, color, isDark }) => {
  return (
    <div className={`card border-0 shadow-sm h-100 ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div 
            className={`feature-icon bg-${color} bg-opacity-10 d-flex align-items-center justify-content-center`} 
            style={{ width: '50px', height: '50px', borderRadius: '12px' }}
          >
            <span className={color} style={{ fontSize: '24px' }}>{icon}</span>
          </div>
          <span className={`badge bg-${color} bg-opacity-10 text-${color} px-3 py-2 rounded-pill`}>
            {subtitle}
          </span>
        </div>
        <h3 className="fw-bold mb-1">{value}</h3>
        <p className="text-secondary mb-0">{title}</p>
      </div>
    </div>
  );
};

export default StatsCard;
