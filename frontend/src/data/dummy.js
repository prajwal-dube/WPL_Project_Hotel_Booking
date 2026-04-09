const dummyData = {
  hotel: {
    id: 1,
    name: "Sunset Dunes Luxury Resort",
    location: "Goa, India",
    city: "Goa",
    country: "India",
    description: "Nestled in the golden sands, this resort offers an unparalleled view of the horizon. Our architecture blends seamlessly with the natural landscape, using terracotta and organic textures to create a calming oasis. Perfect for those seeking peace and luxury in a sustainable, earthy environment.",
    price_per_night: 245,
    average_rating: 4.8,
    reviews_count: 124,
    amenities: ["Private Beach", "AI Concierge", "Infinity Pool", "Yoga Shala", "Gourmet Dining", "Spa & Wellness", "Free WiFi", "Gym"],
    images: [
      '/hotels/hotel1.png',
      '/hotels/interior1.png',
      '/hotels/interior2.png',
      '/hotels/interior3.png',
      '/hotels/interior4.png'
    ],
    room_types: [
      { id: 1, name: "Standard Dune Room", price: 245, features: ["1 King Bed", "25 m²", "Mountain View"] },
      { id: 2, name: "Deluxe Sage Suite", price: 385, features: ["1 Queen Bed", "35 m²", "Private Balcony", "Soaking Tub"] },
      { id: 3, name: "Terracotta Executive Suite", price: 550, features: ["1 King Bed", "55 m²", "Living Area", "Desert View"] }
    ],
    reviews: [
      { id: 1, user: "Elena M.", rating: 5, date: "October 2025", comment: "Absolutely breathtaking! The attention to detail in the Dune rooms is incredible." },
      { id: 2, user: "Marcus G.", rating: 4, date: "November 2025", comment: "Stunning design and very peaceful. The spa was a highlight." },
      { id: 3, user: "Sarah K.", rating: 5, date: "December 2025", comment: "An earthy oasis. We'll definitely be back next season!" }
    ],
    cancellation_policy: "Free cancellation for 48 hours. After that, cancel up to 7 days before check-in and get a 50% refund."
  }
};

export default dummyData;
