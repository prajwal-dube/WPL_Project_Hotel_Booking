import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Calendar, Home, CreditCard } from 'lucide-react';
import axios from 'axios';

function Booking() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const token = localStorage.getItem('access_token');
        const res = await axios.get(`http://localhost:8000/api/bookings/bookings/${id}/`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBooking(res.data);
      } catch (err) {
        console.error("Failed to fetch booking", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id]);

  if (loading) return <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>Finalizing your stay...</div>;

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '80px' }}>
      <div className="glass" style={{ padding: '60px', borderRadius: 'var(--radius)', textAlign: 'center', width: '100%', maxWidth: '700px', animation: 'fadeIn 0.8s ease' }}>
        <CheckCircle size={80} color="var(--sage-dark)" style={{ marginBottom: '30px' }} />
        <h1 style={{ marginBottom: '10px', fontSize: '36px' }}>Reservation Confirmed!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '18px' }}>
          Pack your bags, {booking?.username}! You're going to <b>{booking?.hotel_name}</b>.
        </p>
        
        <div style={{ backgroundColor: 'var(--bg)', padding: '30px', borderRadius: '20px', marginBottom: '40px', textAlign: 'left', border: '1px solid #eee' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calendar size={20} color="var(--primary)" /> Booking #00{id}LXX
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '25px' }}>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Check-in</span>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>{booking?.check_in_date}</div>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Check-out</span>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>{booking?.check_out_date}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #ddd' }}>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Guests</span>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>{booking?.guests || 1} Guests</div>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Contact Phone</span>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>{booking?.contact_phone || 'N/A'}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #ddd' }}>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Status</span>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--primary)' }}>{booking?.status}</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: 'var(--text-main)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CreditCard size={16} /> Total Paid</span>
            <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)' }}>${booking?.total_price}</span>
          </div>
          
          <div style={{ display: 'flex', gap: '8px', padding: '15px', backgroundColor: 'var(--white)', borderRadius: '12px', fontSize: '13px', marginTop: '10px' }}>
             <Home size={16} color="var(--sage-dark)" />
             <span>A confirmation email has been sent to your primary address.</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/hotels" className="btn-secondary" style={{ flex: 1, padding: '15px' }}>Explore More Stays</Link>
          <Link to="/" className="btn-primary" style={{ flex: 1, padding: '15px' }}>Go to Dashboard</Link>
        </div>
      </div>
    </div>
  );
}

export default Booking;
