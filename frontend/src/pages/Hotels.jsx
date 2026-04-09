import React, { useState, useEffect } from 'react';
import { MapPin, Star, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  
  // Active applied filters
  const [activeFilters, setActiveFilters] = useState({ search: "", price: 1000, amenities: [] });
  const [sortOrder, setSortOrder] = useState("");

  const handleAmenityToggle = (amenity) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const applyFilters = () => {
    setActiveFilters({ search: searchTerm, price: maxPrice, amenities: selectedAmenities });
  };

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/hotels/hotels/');
        setHotels(res.data);
      } catch (err) {
        console.log("Error fetching hotels, using demo data");
        setHotels([
          { id: 1, name: "Sunset Dunes Resort", location: "Goa", price_per_night: 120, average_rating: 4.8, amenities: ["WiFi", "Pool"] },
          { id: 2, name: "Mountain Mist Retreat", location: "Manali", price_per_night: 85, average_rating: 4.5, amenities: ["Gym"] },
          { id: 3, name: "Urban Oasis Hub", location: "Bangalore", price_per_night: 150, average_rating: 4.7, amenities: ["WiFi", "Spa"] }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '50px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '40px' }}>
        {/* Sidebar Filters */}
        <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
          <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
              <Filter size={20} color="var(--primary)" />
              <h3 style={{ fontSize: '20px' }}>Filters</h3>
            </div>
            
            <div style={{ marginBottom: '25px' }}>
              <label style={{ fontSize: '14px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Location or Name</label>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search location..." 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '14px' }} 
              />
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ fontSize: '14px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Max Price: ${maxPrice}</label>
              <input 
                type="range" 
                min="50" 
                max="1000" 
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                style={{ width: '100%', accentColor: 'var(--primary)' }} 
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginTop: '5px' }}>
                <span>$50</span>
                <span>$1000</span>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Amenities</label>
              {["WiFi", "Pool", "Spa", "Gym", "Breakfast", "City View"].map(a => (
                <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', fontSize: '14px' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedAmenities.includes(a)}
                    onChange={() => handleAmenityToggle(a)}
                    style={{ accentColor: 'var(--primary)' }} 
                  /> {a}
                </div>
              ))}
            </div>

            <button onClick={applyFilters} className="btn-primary" style={{ width: '100%', marginTop: '30px', padding: '12px' }}>
              Apply Filters
            </button>
          </div>
        </div>

        {/* Hotel Grid */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              {/* Dynamic rendering depends on the filtered list */}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
            {(() => {
              // 1. Filter logic
              let filtered = hotels.filter(h => {
                const term = activeFilters.search.toLowerCase();
                const matchesSearch = term === "" || h.name.toLowerCase().includes(term) || h.location.toLowerCase().includes(term);
                
                const minPrice = h.rooms && h.rooms.length > 0 ? Math.min(...h.rooms.map(r => r.price_per_night)) : 0;
                const matchesPrice = minPrice <= activeFilters.price;
                
                const matchesAmenities = activeFilters.amenities.every(a => h.amenities && h.amenities.includes(a));
                
                return matchesSearch && matchesPrice && matchesAmenities;
              });

              // 2. Sort logic
              if (sortOrder === "Price: Low to High") {
                filtered.sort((a,b) => (a.rooms && a.rooms.length > 0 ? Math.min(...a.rooms.map(r => r.price_per_night)) : 0) - (b.rooms && b.rooms.length > 0 ? Math.min(...b.rooms.map(r => r.price_per_night)) : 0));
              } else if (sortOrder === "Price: High to Low") {
                filtered.sort((a,b) => (b.rooms && b.rooms.length > 0 ? Math.min(...b.rooms.map(r => r.price_per_night)) : 0) - (a.rooms && a.rooms.length > 0 ? Math.min(...a.rooms.map(r => r.price_per_night)) : 0));
              } else if (sortOrder === "Highest Rated") {
                filtered.sort((a,b) => b.average_rating - a.average_rating);
              }

              if (filtered.length === 0) {
                 return <div style={{ fontSize: '18px', color: 'var(--text-muted)' }}>No hotels match those exact filters. Try loosening your criteria!</div>;
              }

              return (
                <React.Fragment>
                  <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h2>{filtered.length} Stays Found</h2>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Sort by:</span>
                      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} style={{ border: 'none', background: 'transparent', fontWeight: 700, color: 'var(--primary)', cursor: 'pointer' }}>
                        <option value="">Recommended</option>
                        <option value="Price: Low to High">Price: Low to High</option>
                        <option value="Price: High to Low">Price: High to Low</option>
                        <option value="Highest Rated">Highest Rated</option>
                      </select>
                    </div>
                  </div>
                  {filtered.map(h => {
                    const getImage = (hotel) => {
                      if (hotel.name.includes("Tokyo")) return "/hotels/hotel6.png";
                      if (hotel.name.includes("Alps")) return "/hotels/hotel7.png";
                      if (hotel.name.includes("Amazon")) return "/hotels/hotel8.png";
                      if (hotel.name.includes("Sahara")) return "/hotels/hotel9.png";
                      if (hotel.name.includes("Maldives")) return "/hotels/hotel10.png";
                      return `/hotels/hotel${((hotel.id - 1) % 5) + 1}.png`;
                    };
                    return (
              <Link to={`/hotel/${h.id}`} key={h.id} style={{ 
                backgroundColor: 'var(--white)', 
                borderRadius: 'var(--radius)', 
                overflow: 'hidden',
                boxShadow: 'var(--shadow)',
                transition: 'var(--transition)'
              }} className="hotel-card">
                <div style={{ height: '220px', overflow: 'hidden' }}>
                    <img src={getImage(h)} alt={h.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '25px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase' }}>{h.location}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', fontWeight: 600 }}>
                      <Star size={16} fill="var(--primary)" color="var(--primary)" /> {h.average_rating}
                    </div>
                  </div>
                  <h3 style={{ fontSize: '22px', marginBottom: '15px' }}>{h.name}</h3>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    {h.amenities?.slice(0, 3).map(a => (
                      <span key={a} style={{ fontSize: '11px', backgroundColor: 'var(--bg)', padding: '4px 10px', borderRadius: '4px' }}>{a}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                    <div>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
                      <span style={{ fontSize: '22px', fontWeight: 800, color: 'var(--primary)' }}>
                        ${h.rooms && h.rooms.length > 0 ? Math.min(...h.rooms.map(r => r.price_per_night)) : 0}
                      </span>
                      <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}> / night</span>
                    </div>
                    <button className="btn-secondary" style={{ padding: '8px 15px', fontSize: '13px' }}>View Stays</button>
                  </div>
                </div>
              </Link>
            );
            })}
                </React.Fragment>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hotels;
