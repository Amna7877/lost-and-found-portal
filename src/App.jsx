import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import Dashboard from './pages/Dashboard';
import LostFound from './pages/LostFound';
import Complaints from './pages/Complaints';
import Volunteer from './pages/Volunteer';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Lost & Found Components
import PostItem from './components/LostFound/PostItem';
import MyItems from './components/LostFound/MyItems';

// Complaints Components
import SubmitComplaint from './components/Complaints/SubmitComplaint';
import MyComplaints from './components/Complaints/MyComplaints';

// Volunteer Components
import VolunteerForm from './components/Volunteer/VolunteerForm';
import VolunteerList from './components/Volunteer/VolunteerList';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <Router>
      <AuthProvider>
        <div className="d-flex flex-column min-vh-100">
          <Navbar isDark={isDark} toggleTheme={toggleTheme} />
          <main className="flex-grow-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home isDark={isDark} />} />
              <Route path="/login" element={<Login isDark={isDark} />} />
              <Route path="/signup" element={<Signup isDark={isDark} />} />
              
              {/* Protected Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard isDark={isDark} />
                </ProtectedRoute>
              } />
              
              {/* Lost & Found Routes */}
              <Route path="/lost-found" element={
                <ProtectedRoute>
                  <LostFound isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/lost-found/post" element={
                <ProtectedRoute>
                  <PostItem isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/lost-found/my-items" element={
                <ProtectedRoute>
                  <MyItems isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/lost-found/:id" element={
                <ProtectedRoute>
                  <LostFound isDark={isDark} />
                </ProtectedRoute>
              } />
              
              {/* Complaints Routes */}
              <Route path="/complaints" element={
                <ProtectedRoute>
                  <Complaints isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/complaints/new" element={
                <ProtectedRoute>
                  <SubmitComplaint isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/complaints/my-complaints" element={
                <ProtectedRoute>
                  <MyComplaints isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/complaints/:id" element={
                <ProtectedRoute>
                  <Complaints isDark={isDark} />
                </ProtectedRoute>
              } />
              
              {/* Volunteer Routes */}
              <Route path="/volunteer" element={
                <ProtectedRoute>
                  <Volunteer isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/volunteer/register" element={
                <ProtectedRoute>
                  <VolunteerForm isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/volunteer/list" element={
                <ProtectedRoute>
                  <VolunteerList isDark={isDark} />
                </ProtectedRoute>
              } />
              <Route path="/volunteer/:id" element={
                <ProtectedRoute>
                  <Volunteer isDark={isDark} />
                </ProtectedRoute>
              } />
              
              {/* 404 Route */}
              <Route path="*" element={
                <div className="container py-5 text-center">
                  <h1 className="display-1 fw-bold">404</h1>
                  <p className="lead">Page not found</p>
                  <a href="/" className="btn btn-green">Go Home</a>
                </div>
              } />
            </Routes>
          </main>
          <Footer isDark={isDark} />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
