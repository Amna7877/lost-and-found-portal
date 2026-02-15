import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/Auth/ProtectedRoute';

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
              <Route path="/" element={<Home isDark={isDark} />} />
              <Route path="/login" element={<Login isDark={isDark} />} />
              <Route path="/signup" element={<Signup isDark={isDark} />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard isDark={isDark} />
                </ProtectedRoute>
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