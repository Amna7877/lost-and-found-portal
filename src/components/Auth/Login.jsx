import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaGoogle, FaFacebookF, FaGithub } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext'; 
import SaylaniLogo from '../../assets/Saylani_logo.png';  

const Login = ({ isDark }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleSocialLogin = (provider) => {
    // Simulate social login - in real app, you'd implement OAuth
    alert(`${provider} login would be implemented here with proper OAuth`);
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
                <h3 className="fw-bold">Welcome Back</h3>
                <p className="text-secondary">Login to your account</p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent">
                      <FaEnvelope className="green" />
                    </span>
                    <input
                      type="email"
                      className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent">
                      <FaLock className="blue" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className={`form-control ${isDark ? 'bg-dark text-white' : ''}`}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input type="checkbox" className="form-check-input" id="remember" />
                    <label className="form-check-label" htmlFor="remember">Remember me</label>
                  </div>
                  <Link to="/forgot-password" className="green text-decoration-none">
                    Forgot Password?
                  </Link>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-blue w-100 py-2 mb-3"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-2"></span>
                  ) : null}
                  Login
                </button>
              </form>

              <div className="text-center mb-4">
                <p className="text-secondary mb-3">Or login with</p>
                <div className="d-flex justify-content-center gap-3">
                  <button 
                    onClick={() => handleSocialLogin('Google')}
                    className="btn btn-outline-danger rounded-circle p-3"
                    style={{ width: '50px', height: '50px' }}
                  >
                    <FaGoogle />
                  </button>
                  <button 
                    onClick={() => handleSocialLogin('Facebook')}
                    className="btn btn-outline-primary rounded-circle p-3"
                    style={{ width: '50px', height: '50px' }}
                  >
                    <FaFacebookF />
                  </button>
                  <button 
                    onClick={() => handleSocialLogin('GitHub')}
                    className="btn btn-outline-secondary rounded-circle p-3"
                    style={{ width: '50px', height: '50px' }}
                  >
                    <FaGithub />
                  </button>
                </div>
              </div>

              <div className="text-center">
                <p className="mb-0">
                  Don't have an account?{' '}
                  <Link to="/signup" className="green fw-semibold text-decoration-none">
                    Sign Up
                  </Link>
                </p>
              </div>

              <div className="text-center mt-3">
                <button 
                  onClick={() => {
                    setEmail('demo@saylani.com');
                    setPassword('demo123');
                  }}
                  className="btn btn-link green text-decoration-none"
                >
                  Use Demo Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;