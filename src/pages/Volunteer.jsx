import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHandsHelping, FaPlus, FaCalendar, FaClock, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import VolunteerCard from '../components/Volunteer/VolunteerCard';

const Volunteer = ({ isDark }) => {
  // eslint-disable-next-line no-unused-vars
  const [events, setEvents] = useState([
    { id: 1, title: 'Tech Conference 2024', description: 'Annual tech conference with industry experts', role: 'Registration Desk', date: '2024-03-01', time: '9:00 AM - 5:00 PM', location: 'Main Auditorium', slots: 10, registered: 6, status: 'upcoming' },
    { id: 2, title: 'Career Fair', description: 'Connect students with employers', role: 'Student Guide', date: '2024-03-15', time: '10:00 AM - 4:00 PM', location: 'Exhibition Hall', slots: 15, registered: 8, status: 'upcoming' },
    { id: 3, title: 'Workshop on AI', description: 'Hands-on AI workshop for beginners', role: 'Technical Support', date: '2024-02-28', time: '2:00 PM - 6:00 PM', location: 'Computer Lab', slots: 5, registered: 5, status: 'full' },
    { id: 4, title: 'Orientation Day', description: 'Welcome new students to campus', role: 'Welcome Team', date: '2024-02-20', time: '8:00 AM - 2:00 PM', location: 'Main Gate', slots: 20, registered: 20, status: 'completed' }
  ]);

  const myVolunteering = [
    { id: 1, event: 'Tech Conference 2024', role: 'Registration Desk', status: 'upcoming', date: '2024-03-01', hours: 8 },
    { id: 2, event: 'Career Fair', role: 'Student Guide', status: 'upcoming', date: '2024-03-15', hours: 6 }
  ];

  return (
    <div className="container py-4 py-lg-5">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="display-6 fw-bold">
            <span className="green">Volunteer</span> <span className="blue">Program</span>
          </h1>
          <p className="text-secondary">Make a difference in campus events</p>
        </div>
      </div>

      {/* My Volunteering Section */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold">My Volunteering</h5>
            <Link to="/volunteer/history" className="green text-decoration-none">View All</Link>
          </div>
          <div className="row g-3">
            {myVolunteering.map(item => (
              <div className="col-md-6" key={item.id}>
                <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
                  <div className="card-body p-3">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h6 className="fw-bold mb-0">{item.event}</h6>
                      <span className={`badge ${item.status === 'upcoming' ? 'bg-info' : 'bg-success'} text-white`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="small mb-2">Role: {item.role}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-secondary">
                        <FaCalendar className="me-1" /> {item.date}
                      </small>
                      <small className="text-secondary">
                        <FaClock className="me-1" /> {item.hours} hrs
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Available Events */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="fw-bold">Available Volunteer Opportunities</h5>
            <Link to="/volunteer/register" className="btn btn-green">
              <FaPlus className="me-2" /> Register
            </Link>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {events.map(event => (
          <div className="col-md-6 col-lg-4" key={event.id}>
            <VolunteerCard event={event} isDark={isDark} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Volunteer;