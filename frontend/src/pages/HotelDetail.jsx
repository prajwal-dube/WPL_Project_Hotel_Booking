import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Star, ShieldCheck, Share2, Heart, Award, Info } from 'lucide-react';
import axios from 'axios';

// Sub-components
import Gallery from '../components/hotel-detail/Gallery';
import BookingSidebar from '../components/hotel-detail/BookingSidebar';
import RoomSelection from '../components/hotel-detail/RoomSelection';
import Reviews from '../components/hotel-detail/Reviews';

import dummyData from '../data/dummy';

function HotelDetail() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/hotels/hotels/${id}/`);
        setHotel(res.data);
      } catch (err) {
        console.error("API error, using demo data", err);
        // Demo Fallback
        setHotel(dummyData.hotel);
      } finally {
        setLoading(false);
      }
    };
    fetchHotel();
  }, [id]);

  if (loading) return (
    <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>
      <div className="spinner" style={{ border: '4px solid var(--sage-light)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', margin: '0 auto', animation: 'spin 1s linear infinite' }}></div>
      <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Loading your escape...</p>
    </div>
  );

  if (error) return (
    <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>
      <h2 style={{ color: 'var(--primary)' }}>Oops!</h2>
      <p>{error}</p>
      <Link to="/hotels" className="btn-secondary" style={{ marginTop: '20px', display: 'inline-block' }}>Back to Listings</Link>
    </div>
  );

  return (
    <div className="container" style={{ paddingTop: '30px', animation: 'fadeIn 0.5s ease' }}>
      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>{hotel.name}</h1>
          <div style={{ display: 'flex', gap: '20px', fontSize: '14px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 700 }}>
              <Star size={16} fill="var(--primary)" color="var(--primary)" /> {hotel.average_rating} · <span style={{ textDecoration: 'underline', cursor: 'pointer' }}>{hotel.reviews?.length || 124} reviews</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)' }}>
              <Award size={16} color="var(--primary)" /> Superhost
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' }}>
              <MapPin size={16} /> {hotel.location}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, borderBottom: '1px solid black', padding: '5px' }}>
            <Share2 size={16} /> Share
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, borderBottom: '1px solid black', padding: '5px' }}>
            <Heart size={16} /> Save
          </button>
        </div>
      </div>

      {/* Hero Gallery */}
      <Gallery images={[
        (() => {
          if (hotel.name.includes("Tokyo")) return "/hotels/hotel6.png";
          if (hotel.name.includes("Alps")) return "/hotels/hotel7.png";
          if (hotel.name.includes("Amazon")) return "/hotels/hotel8.png";
          if (hotel.name.includes("Sahara")) return "/hotels/hotel9.png";
          if (hotel.name.includes("Maldives")) return "/hotels/hotel10.png";
          return `/hotels/hotel${((hotel.id - 1) % 5) + 1}.png`;
        })(), 
        '/hotels/interior1.png', 
        '/hotels/interior2.png', 
        '/hotels/interior3.png', 
        '/hotels/interior4.png'
      ]} />

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '80px', marginTop: '40px' }}>
        {/* Main Content */}
        <div>
          <div style={{ paddingBottom: '30px', borderBottom: '1px solid #eee' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Entire resort hosted by StayLux</h2>
            <p style={{ color: 'var(--text-muted)' }}>10+ guests · 5 bedrooms · 8 beds · 5.5 bathrooms</p>
          </div>

          {/* Description */}
          <div style={{ padding: '40px 0', borderBottom: '1px solid #eee' }}>
            <p style={{ fontSize: '16px', lineHeight: '1.8', color: 'var(--text-main)' }}>
              {hotel.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div style={{ padding: '40px 0', borderBottom: '1px solid #eee' }}>
            <h3 style={{ fontSize: '22px', marginBottom: '25px' }}>What this place offers</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {hotel.amenities.map(a => (
                <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '16px' }}>
                  <ShieldCheck size={24} color="var(--sage-dark)" /> {a}
                </div>
              ))}
            </div>
            <button className="btn-secondary" style={{ marginTop: '30px', padding: '12px 30px' }}>Show all amenities</button>
          </div>

          {/* Room Selection */}
          <div id="room-selection-anchor">
            <RoomSelection 
              rooms={hotel.rooms} 
              selectedRoomId={selectedRoom?.id}
              onSelect={(room) => setSelectedRoom(room)}
            />
          </div>

          {/* Cancellation Policy */}
          <div style={{ marginTop: '60px', padding: '40px', backgroundColor: 'var(--bg)', borderRadius: 'var(--radius)' }}>
            <h3 style={{ fontSize: '22px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Info size={24} color="var(--primary)" /> Cancellation Policy
            </h3>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              <b>Free cancellation</b> for 48 hours. After that, cancel up to 7 days before check-in and get a 50% refund, minus the service fee.
            </p>
          </div>
        </div>

        {/* Sidebar Sticky */}
        <div>
          <BookingSidebar hotel={hotel} selectedRoom={selectedRoom} />
        </div>
      </div>

      {/* Reviews Section */}
      <Reviews reviews={hotel.reviews} hotelId={hotel.id} />

      {/* Map Section */}
      <div style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid #eee' }}>
        <h3 style={{ fontSize: '22px', marginBottom: '25px' }}>Where you'll be</h3>
        <div style={{ height: '480px', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            style={{ border: 0 }}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(hotel.location)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            allowFullScreen
          ></iframe>
        </div>
        <div style={{ marginTop: '20px' }}>
          <h4 style={{ fontSize: '16px', fontWeight: 700 }}>{hotel.location}</h4>
          <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>
            The neighborhood around <b>{hotel.name}</b> in {hotel.location} is highly sought after for its pristine atmosphere. 
            Enjoy local attractions, rich culture, and incredible nearby dining options just minutes away.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HotelDetail;
