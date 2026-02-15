import { Link } from 'react-router-dom';
import { FaSearch, FaComment, FaHandsHelping, FaBell, FaArrowRight } from 'react-icons/fa';

const Home = ({ isDark }) => {
  const features = [
    {
      icon: <FaSearch className="white" />,
      title: 'Lost & Found',
      description: 'Post lost or found items and help others reunite with their belongings.',
      link: '/lost-found',
      color: 'green'
    },
    {
      icon: <FaComment className="white" />,
      title: 'Complaints',
      description: 'Submit complaints about internet, electricity, water, maintenance, etc.',
      link: '/complaints',
      color: 'blue'
    },
    {
      icon: <FaHandsHelping className="white" />,
      title: 'Volunteer',
      description: 'Sign up as a volunteer for campus events and make a difference.',
      link: '/volunteer',
      color: 'green'
    },
    {
      icon: <FaBell className="white" />,
      title: 'Real-Time Updates',
      description: 'Get instant notifications about status changes and updates.',
      link: '/dashboard',
      color: 'blue'
    }
  ];

  const stats = [
    { number: '500+', label: 'Items Found', color: 'green' },
    { number: '300+', label: 'Complaints Resolved', color: 'blue' },
    { number: '200+', label: 'Active Volunteers', color: 'green' },
    { number: '1000+', label: 'Happy Students', color: 'blue' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section py-5">
        <div className="container">
          <div className="row align-items-center min-vh-50">
            <div className="col-lg-6 fade-in">
              <h1 className="display-4 fw-bold mb-4">
                Welcome to{' '}
                <span className="green">Saylani</span>{' '}
                <span className="blue">Mass IT Hub</span>
              </h1>
              <p className="lead mb-4 text-secondary">
                A multi-functional portal for campus students and staff where every feature serves a single purpose.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/lost-found" className="btn btn-green btn-lg px-4">
                  Get Started <FaArrowRight className="ms-2" />
                </Link>
                <Link to="/about" className="btn btn-outline-green btn-lg px-4">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="col-lg-6 mt-4 mt-lg-0 slide-in">
              <img 
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80" 
                alt="Students learning" 
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Our Modules</h2>
            <p className="text-secondary">Everything you need in one place</p>
          </div>
          <div className="row g-4">
            {features.map((feature, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className={`feature-card h-100 ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
                  <div className={`feature-icon mb-4 bg-${feature.color} bg-opacity-10`}>
                    {feature.icon}
                  </div>
                  <h5 className="feature-title mb-3">{feature.title}</h5>
                  <p className="feature-description mb-4">{feature.description}</p>
                  <Link to={feature.link} className={`btn btn-link ${feature.color} text-decoration-none p-0`}>
                    Learn More <FaArrowRight className="ms-2" size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div className="col-md-3 col-6" key={index}>
                <div className="stat-card text-center">
                  <h3 className={`stat-number ${stat.color}`}>{stat.number}</h3>
                  <p className="stat-label mb-0">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="display-6 fw-bold mb-4">Ready to get started?</h2>
              <p className="lead text-secondary mb-4">
                Join thousands of students and staff using Saylani Mass IT Hub
              </p>
              <Link to="/signup" className="btn btn-blue btn-lg px-5">
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;