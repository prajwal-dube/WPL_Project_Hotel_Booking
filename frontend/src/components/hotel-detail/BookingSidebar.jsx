import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

function BookingSidebar({ hotel, selectedRoom }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  // Use selected room price if available, otherwise lowest from hotel
  const basePrice = selectedRoom 
    ? parseFloat(selectedRoom.price_per_night) 
    : (hotel?.rooms?.length > 0 ? Math.min(...hotel.rooms.map(r => r.price_per_night)) : 120);
  
  const taxes = 25;
  const nights = (checkIn && checkOut) ? Math.max(1, (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) : 3;

  const handleBookingClick = async () => {
    if (!isAuthenticated) {
      alert("Please login to proceed with your booking.");
      navigate('/login');
      return;
    }
    
    if (!selectedRoom) {
      alert("Please select a room type first.");
      const roomSection = document.getElementById('room-selection-anchor');
      if (roomSection) roomSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (!checkIn || !checkOut) {
      alert("Please select your stay dates.");
      return;
    }

    if (!phone) {
      alert("Please provide a contact phone number.");
      return;
    }

    setLoading(true);
    const parsedGuests = parseInt(guests) || 1;
    try {
      const token = localStorage.getItem('access_token');
      const res = await axios.post('http://localhost:8000/api/bookings/bookings/', {
        room: selectedRoom.id,
        check_in_date: checkIn,
        check_out_date: checkOut,
        contact_phone: phone,
        guests: parsedGuests,
        total_price: (basePrice * nights * parsedGuests) + taxes 
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      navigate(`/booking/${res.data.id}`);
    } catch (err) {
      console.error("Booking failed", err);
      alert("Something went wrong with your reservation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass" style={{ 
      padding: '30px', 
      borderRadius: 'var(--radius)', 
      position: 'sticky', 
      top: '100px',
      boxShadow: 'var(--shadow)',
      border: '1px solid rgba(192, 96, 58, 0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
        <div>
          <span style={{ fontSize: '28px', fontWeight: 800, color: 'var(--primary)' }}>${basePrice}</span>
          <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}> / night</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', fontWeight: 600 }}>
          <Star size={16} fill="var(--primary)" color="var(--primary)" /> {hotel?.average_rating || 4.8}
        </div>
      </div>

      {selectedRoom && (
        <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: 'var(--sage-light)', borderRadius: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--sage-dark)' }}>
          Selected: {selectedRoom.room_type} Room
        </div>
      )}

      {/* Date Selectors */}
      <div style={{ border: '1px solid #ddd', borderRadius: '12px', overflow: 'hidden', marginBottom: '20px' }}>
        {/* ... existing date selector content ... */}
        <div style={{ display: 'flex' }}>
          <div style={{ flex: 1, padding: '10px 15px', borderRight: '1px solid #ddd' }}>
            <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', display: 'block' }}>Check-in</label>
            <input 
              type="date" 
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              style={{ border: 'none', width: '100%', outline: 'none', fontSize: '14px', background: 'transparent' }} 
            />
          </div>
          <div style={{ flex: 1, padding: '10px 15px' }}>
            <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', display: 'block' }}>Check-out</label>
            <input 
              type="date" 
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              style={{ border: 'none', width: '100%', outline: 'none', fontSize: '14px', background: 'transparent' }} 
            />
          </div>
        </div>
        <div style={{ padding: '10px 15px', borderTop: '1px solid #ddd' }}>
          <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', display: 'block' }}>Guests</label>
          <select 
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            style={{ border: 'none', width: '100%', outline: 'none', fontSize: '14px', background: 'transparent', cursor: 'pointer' }}
          >
            {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
          </select>
        </div>
        <div style={{ padding: '10px 15px', borderTop: '1px solid #ddd', backgroundColor: 'var(--white)' }}>
          <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', display: 'block' }}>Contact Phone</label>
          <input 
            type="tel" 
            placeholder="e.g. +1 555-555-5555" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ border: 'none', width: '100%', outline: 'none', fontSize: '14px', background: 'transparent', color: 'black', padding: '5px 0' }} 
          />
        </div>
      </div>

      <button 
        className="btn-primary" 
        onClick={handleBookingClick}
        disabled={loading}
        style={{ width: '100%', padding: '15px', fontSize: '18px', marginBottom: '20px', opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Processing..." : (selectedRoom ? "Reserve Now" : "Select a Room")}
      </button>

      <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>
        You won't be charged yet
      </p>

      {/* Pricing Breakdown */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ textDecoration: 'underline' }}>${basePrice} x {nights} nights x {parseInt(guests) || 1} guests</span>
          <span>${Math.round(basePrice * nights * (parseInt(guests) || 1))}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ textDecoration: 'underline' }}>Taxes & Occupation</span>
          <span>${taxes}</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '10px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '18px' }}>
          <span>Total</span>
          <span>${Math.round(basePrice * nights * (parseInt(guests) || 1) + taxes)}</span>
        </div>
      </div>

      <div style={{ marginTop: '30px', display: 'flex', gap: '10px', padding: '15px', backgroundColor: 'var(--bg)', borderRadius: '12px', fontSize: '13px' }}>
        <ShieldCheck color="var(--sage-dark)" />
        <span><b>StayLux Guarantee</b>. We cover every booking against common issues.</span>
      </div>
    </div>
  );
}

export default BookingSidebar;
