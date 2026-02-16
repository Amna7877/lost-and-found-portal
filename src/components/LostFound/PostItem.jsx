import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBox, FaImage, FaMapMarkerAlt, FaAlignLeft, FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';

const PostItem = ({ isDark }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: 'lost',
    description: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    contactInfo: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, image: null }));
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validation
      if (!formData.title.trim()) {
        throw new Error('Please enter item title');
      }
      if (!formData.description.trim()) {
        throw new Error('Please enter item description');
      }
      if (!formData.location.trim()) {
        throw new Error('Please enter location');
      }

      // Here you would upload to Supabase
      console.log('Submitting item:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      navigate('/lost-found');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4 py-lg-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className={`card border-0 shadow-lg ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-4 p-lg-5">
              {/* Header */}
              <div className="text-center mb-4">
                <div className="feature-icon bg-green bg-opacity-10 mx-auto mb-3" style={{ width: '70px', height: '70px' }}>
                  <FaBox size={30} className="text-white" />
                </div>
                <h3 className="fw-bold">Post {formData.category === 'lost' ? 'Lost' : 'Found'} Item</h3>
                <p className="text-secondary">Help others by posting item details</p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Category Selection */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">I want to post</label>
                  <div className="d-flex gap-3">
                    <div className="form-check flex-grow-1">
                      <input
                        type="radio"
                        className="form-check-input"
                        name="category"
                        id="lost"
                        value="lost"
                        checked={formData.category === 'lost'}
                        onChange={handleChange}
                      />
                      <label className="form-check-label p-2 d-block text-center rounded border" htmlFor="lost">
                        <span className="text-danger fw-semibold">Lost Item</span>
                      </label>
                    </div>
                    <div className="form-check flex-grow-1">
                      <input
                        type="radio"
                        className="form-check-input"
                        name="category"
                        id="found"
                        value="found"
                        checked={formData.category === 'found'}
                        onChange={handleChange}
                      />
                      <label className="form-check-label p-2 d-block text-center rounded border" htmlFor="found">
                        <span className="text-success fw-semibold">Found Item</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Item Title *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaBox className="green" />
                    </span>
                    <input
                      type="text"
                      name="title"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="e.g., Black Wallet, iPhone 13, Keys"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Description *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaAlignLeft className="blue" />
                    </span>
                    <textarea
                      name="description"
                      rows="3"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Describe the item (color, brand, distinctive features...)"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Location *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaMapMarkerAlt className="green" />
                    </span>
                    <input
                      type="text"
                      name="location"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="e.g., Cafeteria, Library, Lab 3"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Date */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Date</label>
                  <input
                    type="date"
                    name="date"
                    className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>

                {/* Contact Info */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Contact Information</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-end-0">
                      <FaPhone className="blue" />
                    </span>
                    <input
                      type="text"
                      name="contactInfo"
                      className={`form-control border-start-0 ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Phone number or email (optional)"
                      value={formData.contactInfo}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Item Image</label>
                  <div className={`border rounded p-3 text-center ${isDark ? 'border-secondary' : ''}`}>
                    {imagePreview ? (
                      <div className="position-relative d-inline-block">
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="rounded" 
                          style={{ maxHeight: '150px', maxWidth: '100%' }}
                        />
                        <button
                          type="button"
                          onClick={removeImage}
                          className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0"
                          style={{ transform: 'translate(50%, -50%)' }}
                        >
                          <FaTimes size={12} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <FaImage size={40} className="text-secondary mb-2" />
                        <p className="mb-2 small text-secondary">Drag and drop or click to upload</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="d-none"
                          id="imageUpload"
                        />
                        <label htmlFor="imageUpload" className="btn btn-outline-green btn-sm">
                          Choose Image
                        </label>
                      </>
                    )}
                  </div>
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
                      Posting...
                    </>
                  ) : 'Post Item'}
                </button>

                {/* Cancel Button */}
                <button 
                  type="button" 
                  onClick={() => navigate('/lost-found')}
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

export default PostItem;
