import React from 'react';

function Gallery({ images }) {
  // We expect 5 images for the Airbnb-style grid
  const galleryImages = images && images.length >= 5 ? images : [
    '/hotels/hotel1.png',
    '/hotels/interior1.png',
    '/hotels/interior2.png',
    '/hotels/interior3.png',
    '/hotels/interior4.png'
  ];

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: '2fr 1fr 1fr', 
      gridTemplateRows: 'repeat(2, 200px)', 
      gap: '10px', 
      borderRadius: 'var(--radius)', 
      overflow: 'hidden',
      marginBottom: '40px'
    }}>
      {/* Main Image */}
      <div style={{ gridRow: 'span 2', overflow: 'hidden' }}>
        <img src={galleryImages[0]} alt="Hero" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition)' }} className="hover-zoom" />
      </div>
      {/* Small Images */}
      {galleryImages.slice(1, 5).map((img, i) => (
        <div key={i} style={{ overflow: 'hidden' }}>
          <img src={img} alt={`Gallery ${i+1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} className="hover-zoom" />
        </div>
      ))}
    </div>
  );
}

export default Gallery;
