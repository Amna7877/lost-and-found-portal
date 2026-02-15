import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = ({ isDark }) => {
  return (
    <footer className={`${isDark ? 'bg-dark' : 'bg-dark'} text-white pt-5 pb-4 mt-5`}>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h5 className="mb-4">
              <span className="green">Saylani</span> <span className="blue">Mass IT</span>
            </h5>
            <p className="text-white-50 mb-4">
              Empowering youth with IT education and training programs to build a brighter digital future.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="social-link"><FaFacebookF /></a>
              <a href="#" className="social-link"><FaTwitter /></a>
              <a href="#" className="social-link"><FaInstagram /></a>
              <a href="#" className="social-link"><FaYoutube /></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-4 footer-title">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/about" className="text-white-50 text-decoration-none">About Us</Link></li>
              <li className="mb-2"><Link to="/lost-found" className="text-white-50 text-decoration-none">Lost & Found</Link></li>
              <li className="mb-2"><Link to="/complaints" className="text-white-50 text-decoration-none">Complaints</Link></li>
              <li className="mb-2"><Link to="/volunteer" className="text-white-50 text-decoration-none">Volunteer</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-4 footer-title">Contact Info</h6>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="green" />
                <span className="text-white-50">A-25, Bahadurbaad Chowrangi, Karachi</span>
              </li>
              <li className="mb-3 d-flex align-items-center gap-2">
                <FaPhone className="blue" />
                <span className="text-white-50">+92 21 111 729 526</span>
              </li>
              <li className="mb-3 d-flex align-items-center gap-2">
                <FaEnvelope className="green" />
                <span className="text-white-50">smit@gmail.com</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-4 footer-title">Newsletter</h6>
            <p className="text-white-50 mb-3">Subscribe to get updates</p>
            <div className="input-group">
              <input type="email" className="form-control bg-transparent text-white border-white" placeholder="Email" />
              <button className="btn btn-green" type="button">Subscribe</button>
            </div>
          </div>
        </div>

        <hr className="border-white-50 mt-4" />

        <div className="row">
          <div className="col-12 text-center">
            <p className="text-white-50 mb-0">
              © 2026 <span className="green">Saylani</span> <span className="blue">Mass IT Training</span>. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;