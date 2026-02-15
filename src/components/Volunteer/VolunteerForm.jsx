import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHandsHelping, FaUser, FaEnvelope, FaPhone, FaCalendar, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const VolunteerForm = ({ isDark }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    event: '',
    role: '',
    availability: '',
    experience: '',
    comments: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const events = [
    'Tech Conference 2024',
    'Career Fair',
    'Workshop on AI',
    'Orientation Day',
    'Sports Gala',
    'Alumni Meetup'
  ];

  const roles = [
    'Registration Desk',
    'Student Guide',
    'Technical Support',
    'Event Management',
    'Photography',
    'Social Media'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validation
      if (!formData.fullName || !formData.email || !formData.event || !formData.role) {
        throw new Error('Please fill all required fields');
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error('Please enter a valid email');
      }

      // Here you would submit to Supabase
      console.log('Submitting volunteer:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      navigate('/volunteer');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className={`card border-0 shadow-lg ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-4 p-lg-5">
              {/* Header */}
              <div className="text-center mb-4">
                <div className="feature-icon bg-green bg-opacity-10 mx-auto mb-3" style={{ width: '70px', height: '70px' }}>
                  <FaHandsHelping size={30} className="green" />
                </div>
                <h3 className="fw-bold">Volunteer Registration</h3>
                <p className="text-secondary">Join us in making a difference</p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaUser className="green" />
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaEnvelope className="blue" />
                    </span>
                    <input
                      type="email"
                      name="email"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaPhone className="green" />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Event Selection */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Select Event *</label>
                  <select
                    name="event"
                    className={`form-select ${isDark ? 'bg-dark text-white' : ''}`}
                    value={formData.event}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose an event...</option>
                    {events.map(event => (
                      <option key={event} value={event}>{event}</option>
                    ))}
                  </select>
                </div>

                {/* Role Selection */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Preferred Role *</label>
                  <select
                    name="role"
                    className={`form-select ${isDark ? 'bg-dark text-white' : ''}`}
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose a role...</option>
                    {roles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>

                {/* Availability */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Availability</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaClock className="blue" />
                    </span>
                    <input
                      type="text"
                      name="availability"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="e.g., Weekends, Evenings, Full-time"
                      value={formData.availability}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Experience */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Previous Experience</label>
                  <textarea
                    name="experience"
                    rows="3"
                    className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                    placeholder="Tell us about any relevant experience..."
                    value={formData.experience}
                    onChange={handleChange}
                  />
                </div>

                {/* Comments */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Additional Comments</label>
                  <textarea
                    name="comments"
                    rows="2"
                    className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                    placeholder="Any questions or special requirements?"
                    value={formData.comments}
                    onChange={handleChange}
                  />
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className="btn btn-green w-100 py-2 mb-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Registering...
                    </>
                  ) : 'Register as Volunteer'}
                </button>

                <button 
                  type="button" 
                  onClick={() => navigate('/volunteer')}
                  className="btn btn-link w-100 text-secondary"
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerForm;