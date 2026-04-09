import React from 'react';
import { Bed, Users, Maximize, Check } from 'lucide-react';

function RoomSelection({ rooms, selectedRoomId, onSelect }) {
  const displayRooms = rooms && rooms.length > 0 ? rooms : [
    {
      id: 1,
      room_type: "STANDARD",
      price_per_night: 120,
      features: ["1 King Bed", "25 m²", "Mountain View"],
      image: "/hotels/hotel1.png"
    }
  ];

  return (
    <div style={{ marginTop: '60px' }}>
      <h3 style={{ fontSize: '28px', marginBottom: '30px' }}>Choose your room</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {displayRooms.map((room, idx) => {
          const isSelected = selectedRoomId === room.id;
          return (
            <div key={room.id} className="glass" style={{ 
              display: 'grid', 
              gridTemplateColumns: '250px 1fr 200px', 
              borderRadius: 'var(--radius)', 
              overflow: 'hidden',
              transition: 'var(--transition)',
              border: isSelected ? '2px solid var(--primary)' : '1px solid transparent',
              boxShadow: isSelected ? '0 10px 30px rgba(192, 96, 58, 0.15)' : 'none',
              transform: isSelected ? 'scale(1.02)' : 'scale(1)'
            }}>
              <div style={{ overflow: 'hidden' }}>
                <img src={`/hotels/interior${(idx % 4) + 1}.png`} alt={room.room_type} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '25px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h4 style={{ fontSize: '20px', marginBottom: '10px', textTransform: 'capitalize' }}>{room.room_type.toLowerCase()} Room</h4>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                  {(room.features || []).map((f, i) => (
                    <span key={i} style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Check size={14} color="var(--sage-dark)" /> {f}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ 
                padding: '25px', 
                backgroundColor: isSelected ? 'rgba(192, 96, 58, 0.1)' : 'rgba(192, 96, 58, 0.05)', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                alignItems: 'center',
                borderLeft: '1px solid rgba(192, 96, 58, 0.1)'
              }}>
                <div style={{ marginBottom: '15px', textAlign: 'center' }}>
                  <span style={{ fontSize: '24px', fontWeight: 800 }}>${room.price_per_night}</span>
                  <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}> / night</span>
                </div>
                <button 
                  className={isSelected ? "btn-primary" : "btn-secondary"} 
                  onClick={() => onSelect(room)}
                  style={{ 
                    padding: '12px 25px', 
                    width: '100%', 
                    fontWeight: 700,
                    backgroundColor: isSelected ? 'var(--primary)' : 'transparent',
                    color: isSelected ? 'white' : 'var(--primary)',
                    border: '2px solid var(--primary)',
                    boxShadow: isSelected ? '0 4px 15px rgba(192, 96, 58, 0.3)' : 'none'
                  }}
                >
                  {isSelected ? "CURRENTLY SELECTED" : "SELECT THIS ROOM"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RoomSelection;
