import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/Dashboard/StatsCard';
import RecentActivities from '../components/Dashboard/RecentActivities';
import NotificationBell from '../components/Dashboard/NotificationBell';
import { FaBox, FaExclamationTriangle, FaHandsHelping, FaSearch, FaPlus, FaBell, FaCheckCircle, FaClock, FaSpinner } from 'react-icons/fa';

const Dashboard = ({ isDark }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({
    lostItems: 0,
    foundItems: 0,
    complaints: 0,
    volunteerHours: 0,
    pendingItems: 0,
    resolvedComplaints: 0
  });

  useEffect(() => {
    // Simulate loading data
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStats({
      lostItems: 5,
      foundItems: 3,
      complaints: 7,
      volunteerHours: 24,
      pendingItems: 2,
      resolvedComplaints: 4
    });

    setNotifications([
      { id: 1, message: 'Your lost item "Black Wallet" status updated', read: false, time: '10 min ago', type: 'info' },
      { id: 2, message: 'Complaint #123 is now In Progress', read: false, time: '1 hour ago', type: 'warning' },
      { id: 3, message: 'New volunteer opportunity: Tech Workshop', read: true, time: '2 days ago', type: 'success' }
    ]);
  }, []);

  const myItems = [
    { id: 1, title: 'Black Wallet', category: 'lost', status: 'pending', date: '2024-02-15', location: 'Cafeteria' },
    { id: 2, title: 'iPhone 13', category: 'lost', status: 'found', date: '2024-02-14', location: 'Library' },
    { id: 3, title: 'Library Card', category: 'lost', status: 'pending', date: '2024-02-13', location: 'Main Hall' }
  ];

  const myComplaints = [
    { id: 1, title: 'Slow Internet', category: 'internet', status: 'in-progress', date: '2024-02-15', priority: 'high' },
    { id: 2, title: 'AC Not Working', category: 'maintenance', status: 'resolved', date: '2024-02-12', priority: 'medium' },
    { id: 3, title: 'Water Leakage', category: 'water', status: 'submitted', date: '2024-02-10', priority: 'high' }
  ];

  const myVolunteering = [
    { id: 1, event: 'Tech Conference 2024', role: 'Registration Desk', status: 'upcoming', date: '2024-03-01', hours: 4 },
    { id: 2, event: 'Career Fair', role: 'Student Guide', status: 'completed', date: '2024-02-01', hours: 6 }
  ];

  const recentActivities = [
    { id: 1, type: 'lost', title: 'Lost Wallet', status: 'pending', time: '2 hours ago', user: 'Ali Raza', icon: <FaBox className="green" /> },
    { id: 2, type: 'found', title: 'Found Keys', status: 'found', time: '5 hours ago', user: 'Sara Khan', icon: <FaSearch className="blue" /> },
    { id: 3, type: 'complaint', title: 'Internet Issue', status: 'in-progress', time: '1 day ago', user: 'Ahmed Malik', icon: <FaExclamationTriangle className="orange" /> },
    { id: 4, type: 'volunteer', title: 'Tech Event', status: 'registered', time: '2 days ago', user: 'Fatima Ahmed', icon: <FaHandsHelping className="green" /> }
  ];

  const getStatusBadge = (status) => {
    const badges = {
      'pending': 'bg-warning text-dark',
      'in-progress': 'bg-info text-white',
      'resolved': 'bg-success text-white',
      'found': 'bg-primary text-white',
      'submitted': 'bg-secondary text-white',
      'upcoming': 'bg-info text-white',
      'completed': 'bg-success text-white'
    };
    return badges[status] || 'bg-secondary text-white';
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending':
      case 'submitted':
        return <FaClock className="me-1" />;
      case 'in-progress':
      case 'upcoming':
        return <FaSpinner className="me-1 spinner" />;
      case 'resolved':
      case 'found':
      case 'completed':
        return <FaCheckCircle className="me-1" />;
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      'high': 'badge bg-danger',
      'medium': 'badge bg-warning text-dark',
      'low': 'badge bg-info'
    };
    return badges[priority] || 'badge bg-secondary';
  };

  return (
    <div className="container py-4 py-lg-5">
      {/* Welcome Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <h1 className="display-6 fw-bold">
                Welcome back, <span className="green">{user?.username || 'User'}</span>!
              </h1>
              <p className="text-secondary mb-0">
                <FaBell className="me-2" />
                Here's what's happening with your activities
              </p>
            </div>
            <NotificationBell notifications={notifications} isDark={isDark} />
          </div>
        </div>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-sm-6 col-lg-3">
          <StatsCard
            icon={<FaBox size={24} color={isDark ? "white" : "white"} />}
            title="Lost Items"
            value={stats.lostItems}
            subtitle={`${stats.pendingItems} pending`}
            color="green"
            isDark={isDark}
          />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatsCard
            icon={<FaSearch size={24} color={isDark ? "white" : "white"} />}
            title="Found Items"
            value={stats.foundItems}
            subtitle="3 new matches"
            color="blue"
            isDark={isDark}
          />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatsCard
            icon={<FaExclamationTriangle size={24} color={isDark ? "white" : "white"}/>}
            title="Complaints"
            value={stats.complaints}
            subtitle={`${stats.resolvedComplaints} resolved`}
            color="green"
            isDark={isDark}
          />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatsCard
            icon={<FaHandsHelping size={24} color={isDark ? "white" : "white"} />}
            title="Volunteer Hours"
            value={stats.volunteerHours}
            subtitle="This month"
            color="blue"
            isDark={isDark}
          />
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="mb-4 border-bottom">
        <ul className="nav nav-tabs border-0">
          <li className="nav-item">
            <button
              className={`nav-link border-0 px-4 ${activeTab === 'overview' ? 'active green fw-semibold border-bottom border-2 border-green' : 'text-secondary'}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link border-0 px-4 ${activeTab === 'items' ? 'active green fw-semibold border-bottom border-2 border-green' : 'text-secondary'}`}
              onClick={() => setActiveTab('items')}
            >
              My Items
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link border-0 px-4 ${activeTab === 'complaints' ? 'active green fw-semibold border-bottom border-2 border-green' : 'text-secondary'}`}
              onClick={() => setActiveTab('complaints')}
            >
              My Complaints
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link border-0 px-4 ${activeTab === 'volunteer' ? 'active green fw-semibold border-bottom border-2 border-green' : 'text-secondary'}`}
              onClick={() => setActiveTab('volunteer')}
            >
              My Volunteering
            </button>
          </li>
        </ul>
      </div>

      {/* Tab Content */}
      <div className="row">
        <div className="col-12">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="row g-4">
              <div className="col-lg-8">
                <RecentActivities activities={recentActivities} isDark={isDark} />
              </div>
              <div className="col-lg-4">
                <div className={`card border-0 shadow-sm h-100 ${isDark ? 'bg-dark-card' : ''}`}>
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-4">Quick Actions</h5>
                    <div className="d-grid gap-3">
                      <Link to="/lost-found/post" className="btn btn-outline-green text-start d-flex align-items-center">
                        <FaPlus className="me-2" /> Post Lost Item
                      </Link>
                      <Link to="/lost-found" className="btn btn-outline-blue text-start d-flex align-items-center">
                        <FaSearch className="me-2" /> Browse Found Items
                      </Link>
                      <Link to="/complaints/new" className="btn btn-outline-green text-start d-flex align-items-center">
                        <FaExclamationTriangle className="me-2" /> Submit Complaint
                      </Link>
                      <Link to="/volunteer" className="btn btn-outline-blue text-start d-flex align-items-center">
                        <FaHandsHelping className="me-2" /> Join Volunteer
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* My Items Tab */}
          {activeTab === 'items' && (
            <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
              <div className="card-body p-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
                  <h5 className="fw-bold mb-0">My Lost & Found Items</h5>
                  <Link to="/lost-found/post" className="btn btn-green">
                    <FaPlus className="me-2" /> Post New Item
                  </Link>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className={isDark ? 'table-dark' : 'bg-light'}>
                      <tr>
                        <th>Item</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myItems.map(item => (
                        <tr key={item.id}>
                          <td className="fw-semibold">{item.title}</td>
                          <td>
                            <span className={`badge ${item.category === 'lost' ? 'bg-danger' : 'bg-success'} bg-opacity-10 text-${item.category === 'lost' ? 'danger' : 'success'} p-2`}>
                              {item.category === 'lost' ? 'Lost' : 'Found'}
                            </span>
                          </td>
                          <td>{item.location}</td>
                          <td>
                            <span className={`badge ${getStatusBadge(item.status)} d-inline-flex align-items-center p-2`}>
                              {getStatusIcon(item.status)}
                              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                            </span>
                          </td>
                          <td>{item.date}</td>
                          <td>
                            <Link to={`/lost-found/${item.id}`} className="btn btn-sm btn-link green text-decoration-none p-0">
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* My Complaints Tab */}
          {activeTab === 'complaints' && (
            <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
              <div className="card-body p-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
                  <h5 className="fw-bold mb-0">My Complaints</h5>
                  <Link to="/complaints/new" className="btn btn-blue">
                    <FaPlus className="me-2" /> New Complaint
                  </Link>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className={isDark ? 'table-dark' : 'bg-light'}>
                      <tr>
                        <th>Complaint</th>
                        <th>Category</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myComplaints.map(complaint => (
                        <tr key={complaint.id}>
                          <td className="fw-semibold">{complaint.title}</td>
                          <td>
                            <span className="badge bg-secondary bg-opacity-10 text-secondary p-2">
                              {complaint.category}
                            </span>
                          </td>
                          <td>
                            <span className={`${getPriorityBadge(complaint.priority)} p-2`}>
                              {complaint.priority}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${getStatusBadge(complaint.status)} d-inline-flex align-items-center p-2`}>
                              {getStatusIcon(complaint.status)}
                              {complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}
                            </span>
                          </td>
                          <td>{complaint.date}</td>
                          <td>
                            <Link to={`/complaints/${complaint.id}`} className="btn btn-sm btn-link blue text-decoration-none p-0">
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'volunteer' && (
            <div className={`card border-0 shadow-sm ${isDark ? 'bg-dark-card' : ''}`}>
              <div className="card-body p-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
                  <h5 className="fw-bold mb-0">My Volunteering Activities</h5>
                  <Link to="/volunteer/register" className="btn btn-green">
                    <FaPlus className="me-2" /> Register New
                  </Link>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className={isDark ? 'table-dark' : 'bg-light'}>
                      <tr>
                        <th>Event</th>
                        <th>Role</th>
                        <th>Hours</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myVolunteering.map(item => (
                        <tr key={item.id}>
                          <td className="fw-semibold">{item.event}</td>
                          <td>{item.role}</td>
                          <td>{item.hours} hrs</td>
                          <td>
                            <span className={`badge ${getStatusBadge(item.status)} d-inline-flex align-items-center p-2`}>
                              {getStatusIcon(item.status)}
                              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                            </span>
                          </td>
                          <td>{item.date}</td>
                          <td>
                            <Link to={`/volunteer/${item.id}`} className="btn btn-sm btn-link green text-decoration-none p-0">
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;