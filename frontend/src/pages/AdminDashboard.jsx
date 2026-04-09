import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Play, Download, Database, TrendingUp, MapPin, DollarSign } from 'lucide-react';
import axios from 'axios';

function AdminDashboard() {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState(null);
  
  // Add Hotel State
  const [newHotel, setNewHotel] = useState({ name: '', location: '', description: '', amenities: '' });
  const [addMsg, setAddMsg] = useState('');
  const [addLoading, setAddLoading] = useState(false);

  // Add Room State
  const [hotelsList, setHotelsList] = useState([]);
  const [newRoom, setNewRoom] = useState({ hotel: '', room_type: 'STANDARD', price_per_night: '', capacity: 2, total_rooms: 5, features: '' });
  const [roomMsg, setRoomMsg] = useState('');
  const [roomLoading, setRoomLoading] = useState(false);

  useEffect(() => {
    // Fetch hotels for the select dropdown
    axios.get('http://localhost:8000/api/hotels/hotels/').then(res => setHotelsList(res.data)).catch(err => console.log(err));
  }, []);

  const handleAddHotel = async (e) => {
    e.preventDefault();
    setAddLoading(true);
    setAddMsg('');
    try {
      const amenitiesList = newHotel.amenities.split(',').map(a => a.trim()).filter(a => a);
      const res = await axios.post('http://localhost:8000/api/hotels/hotels/', {
        ...newHotel,
        amenities: amenitiesList
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
      });
      setAddMsg("Success: Hotel properly registered into the Database!");
      setNewHotel({ name: '', location: '', description: '', amenities: '' });
      setHotelsList([...hotelsList, res.data]); // Update dropdown instantly
    } catch (err) {
      setAddMsg("Error: " + (err.response?.data?.detail || "Failed to create property. Ensure you are an Admin."));
    } finally {
      setAddLoading(false);
    }
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    setRoomLoading(true);
    setRoomMsg('');
    try {
      const featuresList = newRoom.features.split(',').map(f => f.trim()).filter(f => f);
      await axios.post('http://localhost:8000/api/hotels/rooms/', {
        ...newRoom,
        features: featuresList
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
      });
      setRoomMsg("Success: Room Type permanently added to Hotel!");
      setNewRoom({ ...newRoom, price_per_night: '', features: '' });
    } catch (err) {
      setRoomMsg("Error: " + (err.response?.data?.detail || "Failed to add room. Ensure you are an Admin."));
    } finally {
      setRoomLoading(false);
    }
  };

  const fetchInsights = async () => {
    try {
      // For demo, we'll use placeholder if backend isn't running
      const res = await axios.get('http://localhost:8000/api/analytics/insights/', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setInsights(res.data);
    } catch (err) {
      console.log("Could not fetch insights, using demo data.");
      // Demo Data
      setInsights({
        demand_trends: {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          actual: [30, 45, 60, 40, 55, 80, 95, 85, 65, 50, 40, 70],
          predicted: [35, 48, 62, 45, 60, 85, 100, 90, 70, 55, 45, 75]
        },
        location_popularity: [
          { name: "Goa", bookings: 450, tier: "High" },
          { name: "Jaipur", bookings: 320, tier: "High" },
          { name: "Manali", bookings: 210, tier: "Regular" },
          { name: "Kerala", bookings: 180, tier: "Regular" }
        ],
        pricing_model: [
          { month: "Jan", multiplier: 0.9, suggested_price_adjustment: "-10%" },
          { month: "Jun", multiplier: 1.2, suggested_price_adjustment: "+20%" }
        ]
      });
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const runML = async () => {
    setLoading(true);
    try {
      await axios.post('http://localhost:8000/api/analytics/run-ml/', {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      alert("ML Analysis successful!");
      fetchInsights();
    } catch (err) {
      alert("Error running ML: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCSV = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/bookings/bookings/', {
        headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
      });
      const bookings = res.data;
      
      // ML Optimized Features (No PII)
      const headers = ["Hotel_Location", "Check_In_Date", "Check_Out_Date", "Length_of_Stay", "Party_Size", "Booking_Revenue", "Transaction_Date"];
      const rows = bookings.map(b => {
        const inDate = new Date(b.check_in_date);
        const outDate = new Date(b.check_out_date);
        const nights = Math.max(1, Math.ceil((outDate - inDate) / (1000 * 60 * 60 * 24)));
        
        return [
          `"${b.hotel_name || 'Generic Hotel'}"`,
          b.check_in_date,
          b.check_out_date,
          nights,
          b.guests || 1,
          b.total_price,
          b.booking_date ? b.booking_date.split('T')[0] : b.check_in_date
        ];
      });
      
      const csvContent = headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");
        
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", "staylux_ml_dataset.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Failed to download CSV.");
      console.log(err);
    }
  };

  const chartData = insights ? insights.demand_trends.labels.map((label, i) => ({
    name: label,
    actual: insights.demand_trends.actual[i],
    predicted: insights.demand_trends.predicted[i],
  })) : [];

  return (
    <div className="container" style={{ paddingTop: '50px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '36px', color: 'var(--text-main)' }}>Admin <span style={{ color: 'var(--primary)' }}>Analytics</span></h1>
          <p style={{ color: 'var(--text-muted)' }}>ML-powered business intelligence & demand forecasting.</p>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button onClick={runML} disabled={loading} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Play size={18} /> {loading ? 'Running...' : 'Run ML Analysis'}
          </button>
          <button onClick={handleDownloadCSV} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Download size={18} /> Download CSV
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
        {[
          { icon: <TrendingUp />, label: "Total Bookings", val: "1.2k", trend: "+12%" },
          { icon: <MapPin />, label: "Top Location", val: "Goa", trend: "High Demand" },
          { icon: <DollarSign />, label: "Revenue", val: "$45.2k", trend: "+8%" },
          { icon: <Database />, label: "Data Points", val: "5.4k", trend: "Synced" },
        ].map((s, i) => (
          <div key={i} className="glass" style={{ padding: '25px', borderRadius: 'var(--radius)', borderBottom: `4px solid ${i % 2 === 0 ? 'var(--primary)' : 'var(--sage-dark)'}` }}>
            <div style={{ color: 'var(--primary)', marginBottom: '10px' }}>{s.icon}</div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</div>
            <div style={{ fontSize: '28px', fontWeight: 800, margin: '5px 0' }}>{s.val}</div>
            <div style={{ fontSize: '12px', color: 'var(--sage-dark)', fontWeight: 700 }}>{s.trend}</div>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius)' }}>
          <h3 style={{ marginBottom: '25px' }}>Demand Forecasting (Monthly)</h3>
          <div style={{ height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="actual" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
                <Area type="monotone" dataKey="predicted" stroke="var(--sage-dark)" strokeDasharray="5 5" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '20px', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'var(--primary)' }}></div> Actual Bookings
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', border: '2px dashed var(--sage-dark)' }}></div> Predicted Trend
            </div>
          </div>
        </div>

        <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius)' }}>
          <h3 style={{ marginBottom: '25px' }}>Location Tiering</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {insights?.location_popularity.map((loc, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', backgroundColor: 'rgba(255,255,255,0.5)', borderRadius: '12px' }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{loc.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{loc.bookings} bookings</div>
                </div>
                <div style={{ 
                  padding: '4px 12px', 
                  borderRadius: '50px', 
                  fontSize: '11px', 
                  fontWeight: 800,
                  backgroundColor: loc.tier === 'High' ? 'var(--primary)' : 'var(--sage-light)',
                  color: loc.tier === 'High' ? 'var(--white)' : 'var(--sage-dark)'
                }}>
                  {loc.tier}
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '40px', padding: '20px', backgroundColor: 'var(--sage-light)', borderRadius: '15px' }}>
            <h4 style={{ color: 'var(--sage-dark)', marginBottom: '10px' }}>Dynamic Pricing</h4>
            <p style={{ fontSize: '13px', color: 'var(--sage-dark)' }}>
              ML suggests a <b>+15% increase</b> for June based on holiday peak projections in Goa.
            </p>
          </div>
        </div>
      </div>

      {/* Add New Hotel Section */}
      <h2 style={{ marginTop: '60px', marginBottom: '25px', fontSize: '28px' }}>Launch New Property</h2>
      <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius)', marginBottom: '60px' }}>
        <form onSubmit={handleAddHotel} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Property Name</label>
            <input 
              type="text" 
              value={newHotel.name} 
              onChange={e => setNewHotel({...newHotel, name: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
              placeholder="e.g. Kyoto Zen Retreat"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Location/City Node</label>
            <input 
              type="text" 
              value={newHotel.location} 
              onChange={e => setNewHotel({...newHotel, location: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
              placeholder="e.g. Kyoto, Japan"
            />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Amenities (Comma Separated)</label>
            <input 
              type="text" 
              value={newHotel.amenities} 
              onChange={e => setNewHotel({...newHotel, amenities: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
              placeholder="e.g. WiFi, Pool, Spa, Private Chef"
            />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Rich Description</label>
            <textarea 
              value={newHotel.description} 
              onChange={e => setNewHotel({...newHotel, description: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd', minHeight: '150px', resize: 'vertical' }}
              placeholder="Sell the vibe of this location to the automated ML tracking system..."
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #eee', paddingTop: '25px' }}>
            <div style={{ color: addMsg.includes('Error') ? '#c62828' : 'var(--primary)', fontWeight: 600 }}>
              {addMsg}
            </div>
            <button type="submit" disabled={addLoading} className="btn-primary" style={{ padding: '15px 40px', fontSize: '16px' }}>
              {addLoading ? 'Registering...' : 'Add Hotel to Network'}
            </button>
          </div>
        </form>
      </div>

      {/* Add New Room Section */}
      <h2 style={{ marginBottom: '25px', fontSize: '24px' }}>Add Room Configuration</h2>
      <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius)', marginBottom: '80px' }}>
        <form onSubmit={handleAddRoom} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '30px' }}>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Select Target Hotel</label>
            <select 
              value={newRoom.hotel} 
              onChange={e => setNewRoom({...newRoom, hotel: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
            >
              <option value="" disabled>-- Select a Property --</option>
              {hotelsList.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Room Type</label>
            <select 
              value={newRoom.room_type} 
              onChange={e => setNewRoom({...newRoom, room_type: e.target.value})} 
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
            >
              <option value="STANDARD">Standard</option>
              <option value="DELUXE">Deluxe</option>
              <option value="SUITE">Suite</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Price per Night ($)</label>
            <input 
              type="number" 
              value={newRoom.price_per_night} 
              onChange={e => setNewRoom({...newRoom, price_per_night: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
              placeholder="e.g. 150"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Max Capacity (Guests)</label>
            <input 
              type="number" 
              value={newRoom.capacity} 
              onChange={e => setNewRoom({...newRoom, capacity: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
          </div>

          <div style={{ gridColumn: '1 / span 2' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Room Features (Comma Separated)</label>
            <input 
              type="text" 
              value={newRoom.features} 
              onChange={e => setNewRoom({...newRoom, features: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
              placeholder="e.g. Ocean View, King Bed, Mini Fridge"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Total Units Available</label>
            <input 
              type="number" 
              value={newRoom.total_rooms} 
              onChange={e => setNewRoom({...newRoom, total_rooms: e.target.value})} 
              required
              style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #eee', paddingTop: '25px' }}>
            <div style={{ color: roomMsg.includes('Error') ? '#c62828' : 'var(--primary)', fontWeight: 600 }}>
              {roomMsg}
            </div>
            <button type="submit" disabled={roomLoading} className="btn-primary" style={{ padding: '15px 40px', fontSize: '16px', backgroundColor: 'var(--sage-dark)' }}>
              {roomLoading ? 'Saving...' : 'Add Room to Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminDashboard;
