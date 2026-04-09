import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Hotel, Search, Calendar, User, LayoutDashboard, MessageCircle } from 'lucide-react';
import Home from './pages/Home';
import Hotels from './pages/Hotels';
import HotelDetail from './pages/HotelDetail';
import Booking from './pages/Booking';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Chatbot from './components/Chatbot';

import { useAuth, AuthProvider } from './context/AuthContext';

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 1000, padding: '15px 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '24px', fontWeight: 800, color: 'var(--primary)' }}>
          <Hotel size={32} />
          <span>StayLux</span>
        </Link>
        <div style={{ display: 'flex', gap: '30px', fontWeight: 500 }}>
          <Link to="/">Home</Link>
          <Link to="/hotels">Hotels</Link>
          {user?.is_hotel_admin && <Link to="/admin-dashboard">Analytics</Link>}
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          {isAuthenticated ? (
            <>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)', marginRight: '10px' }}>Hi, {user.username}</span>
              <Link to="/profile" className="btn-secondary" style={{ padding: '8px 20px', backgroundColor: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)' }}>My Bookings</Link>
              <button onClick={logout} className="btn-secondary" style={{ padding: '8px 20px' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary" style={{ padding: '8px 20px' }}>Login</Link>
              <Link to="/register" className="btn-primary" style={{ padding: '8px 20px' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <main style={{ minHeight: 'calc(100vh - 80px)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/hotel/:id" element={<HotelDetail />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
        <Chatbot />
        <footer style={{ backgroundColor: 'var(--text-main)', color: 'var(--bg)', padding: '60px 0', marginTop: '100px' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 style={{ marginBottom: '20px' }}>StayLux Hotels</h2>
            <p style={{ opacity: 0.7 }}>Premium stays, AI insights, and earthy comfort.</p>
          </div>
        </footer>
      </Router>
    </AuthProvider>
  );
}

export default App;
