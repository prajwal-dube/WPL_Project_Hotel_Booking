import React from 'react';
import { Search, MapPin, Calendar, Star } from 'lucide-react';
import { motion } from 'framer-motion';

function Home() {
  const featuredHotels = [
    { id: 1, name: "Sunset Dunes Resort", loc: "Goa", price: 120, rating: 4.8 },
    { id: 2, name: "Mountain Mist Retreat", loc: "Manali", price: 85, rating: 4.5 },
    { id: 3, name: "Urban Oasis Hub", loc: "Bangalore", price: 150, rating: 4.7 }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        height: '80vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        background: 'linear-gradient(135deg, var(--bg) 0%, #F5E8D8 100%)',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '72px', color: 'var(--text-main)', marginBottom: '20px', fontWeight: 800 }}
        >
          Find your perfect <span style={{ color: 'var(--primary)' }}>escape</span>
        </motion.h1>
        <p style={{ fontSize: '20px', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px' }}>
          Explore earthy, premium stays with AI-powered demand insights for the smartest bookings.
        </p>

        {/* Search Bar */}
        <div className="glass" style={{ 
          padding: '10px', 
          borderRadius: '100px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '15px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '800px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, paddingLeft: '20px' }}>
            <MapPin color="var(--primary)" size={20} />
            <input type="text" placeholder="Where are you going?" style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '16px' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, borderLeft: '1px solid #ddd', paddingLeft: '20px' }}>
            <Calendar color="var(--primary)" size={20} />
            <input type="text" placeholder="Check in - Out" style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '16px' }} />
          </div>
          <button className="btn-primary">Search</button>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container" style={{ marginTop: '100px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '50px' }}>
          <div>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>Featured</span>
            <h2 style={{ fontSize: '42px', marginTop: '10px' }}>Upcoming Trends</h2>
          </div>
          <button style={{ color: 'var(--primary)', fontWeight: 600 }}>View All {'>'}</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {featuredHotels.map(h => (
            <div key={h.id} style={{ 
              backgroundColor: 'var(--white)', 
              borderRadius: 'var(--radius)', 
              overflow: 'hidden',
              boxShadow: 'var(--shadow)',
              transition: 'var(--transition)'
            }}>
              <div style={{ height: '250px', overflow: 'hidden' }}>
                <img src={`/hotels/hotel${h.id}.png`} alt={h.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ backgroundColor: 'var(--sage-light)', color: 'var(--sage-dark)', padding: '5px 12px', borderRadius: '50px', fontSize: '12px', fontWeight: 700 }}>Eco Resort</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', fontWeight: 600 }}>
                    <Star size={16} fill="var(--primary)" color="var(--primary)" /> {h.rating}
                  </div>
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '5px' }}>{h.name}</h3>
                <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '20px' }}>
                  <MapPin size={16} /> {h.loc}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--primary)' }}>${h.price}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}> / night</span>
                  </div>
                  <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '14px' }}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
