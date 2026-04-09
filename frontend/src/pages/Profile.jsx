import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, Settings } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

function Profile() {
  const { user, isAuthenticated } = useAuth();

  const [bookingHistory, setBookingHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('access_token');
        const res = await axios.get('http://localhost:8000/api/bookings/bookings/', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookingHistory(res.data);
      } catch (err) {
        console.error("Failed to fetch booking history", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <h1 style={{ marginBottom: '30px' }}>My Profile</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
        {/* Left Column - User Info */}
        <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius)', height: 'fit-content' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ 
              width: '100px', height: '100px', borderRadius: '50%', 
              backgroundColor: 'var(--primary)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '40px', fontWeight: 'bold', margin: '0 auto 15px'
            }}>
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <h2>{user?.username}</h2>
            <p style={{ color: 'var(--text-muted)' }}>Premium Member</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <User size={20} color="var(--primary)" />
              <span>{user?.username}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={20} color="var(--primary)" />
              <span>{user?.username}@example.com</span>
            </div>
          </div>
          
          <button className="btn-secondary" style={{ width: '100%', marginTop: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <Settings size={18} /> Settings
          </button>
        </div>

        {/* Right Column - Bookings */}
        <div>
          <h2 style={{ marginBottom: '20px' }}>{user?.is_hotel_admin ? 'Concierge: Incoming Arrivals (48h)' : 'Booking History'}</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {loading ? (
              <p>Loading your trips...</p>
            ) : (() => {
              let displayBookings = bookingHistory;
              if (user?.is_hotel_admin) {
                 const today = new Date();
                 const tomorrow = new Date();
                 tomorrow.setDate(tomorrow.getDate() + 1);
                 
                 const todayStr = today.toISOString().split('T')[0];
                 const tomorrowStr = tomorrow.toISOString().split('T')[0];
                 
                 // Admins strictly see bookings Checking-in Today or Tomorrow
                 displayBookings = bookingHistory.filter(b => b.check_in_date === todayStr || b.check_in_date === tomorrowStr);
              }

              if (displayBookings.length === 0) {
                return (
                  <div className="glass" style={{ padding: '30px', textAlign: 'center', borderRadius: 'var(--radius)' }}>
                    <p>{user?.is_hotel_admin ? "No new guests arriving today or tomorrow." : "You haven't booked any stays yet."}</p>
                  </div>
                );
              }

              return displayBookings.map(booking => (
                <div key={booking.id} className="glass" style={{ padding: '25px', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: user?.is_hotel_admin ? '4px solid var(--primary)' : 'none' }}>
                  <div>
                    <h3 style={{ marginBottom: '8px' }}>{booking.hotel_name || `Hotel ID: ${booking.room}`}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '14px', marginBottom: '10px' }}>
                      <Calendar size={14} />
                      <span>{booking.check_in_date} to {booking.check_out_date}</span>
                    </div>

                    {user?.is_hotel_admin && (
                       <div style={{ display: 'flex', gap: '15px', marginTop: '15px', backgroundColor: 'rgba(255,255,255,0.4)', padding: '10px', borderRadius: '8px' }}>
                          <div style={{ fontSize: '13px', fontWeight: 600 }}><span style={{ color: 'var(--text-muted)' }}>Guest:</span> {booking.username} ({booking.guests || 1} Pax)</div>
                          <div style={{ fontSize: '13px', fontWeight: 600 }}><span style={{ color: 'var(--text-muted)' }}>Phone:</span> {booking.contact_phone || 'N/A'}</div>
                       </div>
                    )}
                    
                    {!user?.is_hotel_admin && (
                      <span style={{ 
                        padding: '4px 10px', 
                        borderRadius: '20px', 
                        fontSize: '12px', 
                        fontWeight: 600,
                        backgroundColor: booking.status === 'CONFIRMED' ? '#D6E5D0' : (booking.status === 'Completed' ? '#D6E5D0' : '#FFF3CD'),
                        color: booking.status === 'CONFIRMED' ? '#4A7C59' : (booking.status === 'Completed' ? '#4A7C59' : '#856404')
                      }}>
                        {booking.status}
                      </span>
                    )}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--primary)', marginBottom: '10px' }}>${booking.total_price}</div>
                    <button className="btn-secondary" style={{ padding: '6px 15px', fontSize: '14px' }}>{user?.is_hotel_admin ? 'Contact Guest' : 'View Details'}</button>
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
