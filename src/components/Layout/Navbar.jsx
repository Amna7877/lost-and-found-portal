import { Link } from 'react-router-dom';
import { FaSun, FaMoon, FaUser, FaSignOutAlt, FaBars } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import SaylaniLogo from '../../assets/Saylani_logo.png';

const Navbar = ({ isDark, toggleTheme }) => {
  const { user, logout } = useAuth();

  return (
    <nav className={`navbar navbar-expand-lg ${isDark ? 'navbar-dark bg-dark' : 'navbar-light bg-white'} py-3 shadow-sm sticky-top`}>
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img 
            src={SaylaniLogo} 
            alt="Saylani Logo" 
            className="logo-animation me-2"
            style={{ height: '50px', width: 'auto' }}
          />
         
        </Link>

        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarMain"
        >
          <FaBars className={isDark ? 'text-white' : 'text-dark'} size={20} />
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/" className="nav-link px-3 fw-semibold">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/lost-found" className="nav-link px-3 fw-semibold">Lost & Found</Link>
            </li>
            <li className="nav-item">
              <Link to="/complaints" className="nav-link px-3 fw-semibold">Complaints</Link>
            </li>
            <li className="nav-item">
              <Link to="/volunteer" className="nav-link px-3 fw-semibold">Volunteer</Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard" className="nav-link px-3 fw-semibold">Dashboard</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="btn btn-link text-decoration-none p-2"
              style={{ color: isDark ? '#fff' : '#000' }}
            >
              {isDark ? <FaSun size={20} className="text-warning" /> : <FaMoon size={20} />}
            </button>

            {user ? (
              <div className="dropdown">
                <button 
                  className="btn btn-link dropdown-toggle text-decoration-none p-2" 
                  type="button" 
                  data-bs-toggle="dropdown"
                >
                  <FaUser size={20} className={isDark ? 'text-white' : 'text-dark'} />
                  <span className="ms-2 d-none d-lg-inline">{user.username}</span>
                </button>
                <ul className={`dropdown-menu dropdown-menu-end ${isDark ? 'dropdown-menu-dark' : ''}`}>
                  <li><Link to="/profile" className="dropdown-item">Profile</Link></li>
                  <li><Link to="/settings" className="dropdown-item">Settings</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button onClick={logout} className="dropdown-item text-danger">
                      <FaSignOutAlt className="me-2" /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-green px-4">Login</Link>
                <Link to="/signup" className="btn btn-blue px-4">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;