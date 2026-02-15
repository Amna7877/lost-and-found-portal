import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaGoogle, FaFacebookF, FaGithub } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';  // Fixed path
import SaylaniLogo from '../../assets/Saylani_logo.png';  // Fixed path

const Signup = ({ isDark }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const result = await signup(formData.username, formData.email, formData.password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleSocialSignup = (provider) => {
    alert(`${provider} signup would be implemented here with proper OAuth`);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className={`card border-0 shadow-lg ${isDark ? 'bg-dark-card' : ''}`}>
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <img 
                  src={SaylaniLogo} 
                  alt="Saylani Logo" 
                  className="logo-animation mb-3"
                  style={{ height: '70px', width: 'auto' }}
                />
                <h3 className="fw-bold">Create Account</h3>
                <p className="text-secondary">Join Saylani Mass IT Hub</p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Username</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent">
                      <FaUser className="green" />
                    </span>
                    <input
                      type="text"
                      name="username"
                      className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Enter your username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent">
                      <FaEnvelope className="blue" />
                    </span>
                    <input
                      type="email"
                      name="email"
                      className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent">
                      <FaLock className="green" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="input-group-text bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Confirm Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent">
                      <FaLock className="blue" />
                    </span>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="input-group-text bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="form-check">
                    <input type="checkbox" className="form-check-input" id="terms" required />
                    <label className="form-check-label" htmlFor="terms">
                      I agree to the <Link to="/terms" className="green">Terms of Service</Link> and{' '}
                      <Link to="/privacy" className="blue">Privacy Policy</Link>
                    </label>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-green w-100 py-2 mb-3"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-2"></span>
                  ) : null}
                  Sign Up
                </button>
              </form>

              <div className="text-center mb-4">
                <p className="text-secondary mb-3">Or sign up with</p>
                <div className="d-flex justify-content-center gap-3">
                  <button 
                    onClick={() => handleSocialSignup('Google')}
                    className="btn btn-outline-danger rounded-circle p-3"
                    style={{ width: '50px', height: '50px' }}
                  >
                    <FaGoogle />
                  </button>
                  <button 
                    onClick={() => handleSocialSignup('Facebook')}
                    className="btn btn-outline-primary rounded-circle p-3"
                    style={{ width: '50px', height: '50px' }}
                  >
                    <FaFacebookF />
                  </button>
                  <button 
                    onClick={() => handleSocialSignup('GitHub')}
                    className="btn btn-outline-secondary rounded-circle p-3"
                    style={{ width: '50px', height: '50px' }}
                  >
                    <FaGithub />
                  </button>
                </div>
              </div>

              <div className="text-center">
                <p className="mb-0">
                  Already have an account?{' '}
                  <Link to="/login" className="green fw-semibold text-decoration-none">
                    Login
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;