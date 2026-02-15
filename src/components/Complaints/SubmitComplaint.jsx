import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaExclamationTriangle, FaWifi, FaBolt, FaWater, FaTools, FaAlignLeft, FaMapMarkerAlt } from 'react-icons/fa';

const SubmitComplaint = ({ isDark }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    priority: 'medium'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = [
    { value: 'internet', label: 'Internet Issue', icon: <FaWifi /> },
    { value: 'electricity', label: 'Electricity Issue', icon: <FaBolt /> },
    { value: 'water', label: 'Water Issue', icon: <FaWater /> },
    { value: 'maintenance', label: 'Maintenance', icon: <FaTools /> },
    { value: 'other', label: 'Other', icon: <FaExclamationTriangle /> }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.title || !formData.category || !formData.description || !formData.location) {
        throw new Error('Please fill all required fields');
      }

      console.log('Submitting complaint:', formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate('/complaints');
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
              <div className="text-center mb-4">
                <div className="feature-icon bg-blue bg-opacity-10 mx-auto mb-3" style={{ width: '70px', height: '70px' }}>
                  <FaExclamationTriangle size={30} className="blue" />
                </div>
                <h3 className="fw-bold">Submit Complaint</h3>
                <p className="text-secondary">Report an issue you're facing</p>
              </div>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Category *</label>
                  <select
                    name="category"
                    className={`form-select ${isDark ? 'bg-dark text-white' : ''}`}
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Title *</label>
                  <input
                    type="text"
                    name="title"
                    className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                    placeholder="Brief title of complaint"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description *</label>
                  <textarea
                    name="description"
                    rows="4"
                    className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                    placeholder="Describe the issue in detail"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Location *</label>
                  <input
                    type="text"
                    name="location"
                    className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                    placeholder="e.g., Lab 3, Room 202"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Priority</label>
                  <select
                    name="priority"
                    className={`form-select ${isDark ? 'bg-dark text-white' : ''}`}
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-blue w-100 py-2 mb-2" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Complaint'}
                </button>
                <button type="button" onClick={() => navigate('/complaints')} className="btn btn-link w-100">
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

export default SubmitComplaint;