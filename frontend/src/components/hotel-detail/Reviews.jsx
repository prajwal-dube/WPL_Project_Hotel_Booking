import React, { useState } from 'react';
import { Star, ThumbsUp } from 'lucide-react';
import axios from 'axios';

function Reviews({ reviews, hotelId }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('access_token');
      if (!token) {
        setSubmitError(true);
        setSubmitMessage("You must be logged in to leave a review.");
        return;
      }
      
      const res = await axios.post('http://localhost:8000/api/hotels/reviews/', {
        hotel: hotelId,
        rating: rating,
        comment: comment
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setSubmitError(false);
      setSubmitMessage("Thank you! Your review has been successfully posted.");
      setComment('');
    } catch (err) {
      setSubmitError(true);
      const backendError = err.response && err.response.data && Array.isArray(err.response.data) ? err.response.data[0] : null;
      setSubmitMessage(backendError || "You must complete a past stay at this hotel before leaving a review!");
    }
  };
  // Demo reviews if none provided
  const dummyReviews = reviews && reviews.length > 0 ? reviews : [
    { id: 1, user: "Elena M.", rating: 5, date: "October 2025", comment: "Absolutely breathtaking! The attention to detail in the Dune rooms is incredible. Highly recommend the sunset balcony." },
    { id: 2, user: "Marcus G.", rating: 4, date: "November 2025", comment: "Stunning design and very peaceful. The spa was a highlight. Only minor issue was the wifi in the garden area." },
    { id: 3, user: "Sarah K.", rating: 5, date: "December 2025", comment: "An earthy oasis. The terracotta aesthetic is so calming. We'll definitely be back next season!" }
  ];

  return (
    <div style={{ marginTop: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '40px' }}>
        <h3 style={{ fontSize: '28px' }}>Guest Reviews</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '20px', fontWeight: 700 }}>
          <Star size={24} fill="var(--primary)" color="var(--primary)" /> 4.8 · {dummyReviews.length} reviews
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px' }}>
        {dummyReviews.map((rev, i) => {
          const name = rev.username || rev.user || "Guest";
          return (
            <div key={i} style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--sage-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--sage-dark)' }}>
                  {name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>{name}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{rev.date || 'Review'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '10px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < rev.rating ? "var(--primary)" : "none"} color="var(--primary)" />
                ))}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.6' }}>{rev.comment}</p>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '50px', padding: '30px', backgroundColor: 'var(--white)', borderRadius: '12px', border: '1px solid #ddd' }}>
        <h4 style={{ fontSize: '20px', marginBottom: '20px' }}>Write a Review</h4>
        <form onSubmit={handleSubmit}>
           <div style={{ marginBottom: '15px' }}>
             <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Rating</label>
             <select value={rating} onChange={(e) => setRating(Number(e.target.value))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd', width: '100%', maxWidth: '200px' }}>
               <option value={5}>5 - Excellent</option>
               <option value={4}>4 - Very Good</option>
               <option value={3}>3 - Average</option>
               <option value={2}>2 - Poor</option>
               <option value={1}>1 - Terrible</option>
             </select>
           </div>
           
           <div style={{ marginBottom: '20px' }}>
             <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Your Experience</label>
             <textarea 
               value={comment}
               onChange={(e) => setComment(e.target.value)}
               placeholder="Tell us what you loved about this stay..."
               required
               style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ddd', minHeight: '120px', resize: 'vertical' }}
             />
           </div>

           {submitMessage && (
             <div style={{ padding: '12px', marginBottom: '20px', borderRadius: '8px', backgroundColor: submitError ? '#ffebee' : '#e8eff5', color: submitError ? '#c62828' : 'var(--primary)', fontWeight: 600, fontSize: '14px' }}>
               {submitMessage}
             </div>
           )}

           <button type="submit" className="btn-primary" style={{ padding: '12px 30px' }}>Post Review</button>
        </form>
      </div>
    </div>
  );
}

export default Reviews;
