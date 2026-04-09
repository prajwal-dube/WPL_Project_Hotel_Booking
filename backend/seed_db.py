import os
import django
import random
from datetime import datetime, timedelta

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'hotel_booking.settings')
django.setup()

from hotels.models import Hotel, Room, Review
from bookings.models import Booking
from django.contrib.auth import get_user_model

User = get_user_model()

def seed_data():
    print("Seeding database...")
    
    # 1. Create Admin and Users
    admin, created = User.objects.get_or_create(
        username='admin',
        is_staff=True,
        is_superuser=True,
        is_hotel_admin=True
    )
    if created:
        admin.set_password('admin123')
        admin.save()
        print("- Created Admin (admin/admin123)")

    dummy_names = ['Emily', 'Michael', 'Sarah', 'David', 'Jessica', 'James', 'Ashley', 'Robert', 'Amanda', 'John', 'Melissa', 'William', 'Stephanie', 'Richard', 'Nicole']
    dummy_users = []
    for name in dummy_names:
        u, _ = User.objects.get_or_create(username=name.lower())
        u.set_password('user123')
        u.save()
        dummy_users.append(u)

    print("Clearing old hotel data...")
    Hotel.objects.all().delete()
    
    # 2. Create Hotels and Rooms
    hotels_data = [
        {"name": "Sunset Dunes Resort", "location": "Goa", "amenities": ["WiFi", "Pool", "Beach Access", "Spa"]},
        {"name": "Mountain Mist Retreat", "location": "Manali", "amenities": ["WiFi", "Gym", "Heater", "Cafe"]},
        {"name": "Urban Oasis Hub", "location": "Bangalore", "amenities": ["WiFi", "Pool", "Gym", "Conference Room"]},
        {"name": "Royal Palace Stay", "location": "Jaipur", "amenities": ["Spa", "Pool", "Historical Tour", "WiFi"]},
        {"name": "Emerald Lake Lodge", "location": "Kerala", "amenities": ["Boating", "Spa", "WiFi", "Organic Garden"]},
        {"name": "Neon Tokyo Penthouse", "location": "Tokyo", "amenities": ["WiFi", "City View", "Smart Devices", "Jacuzzi"]},
        {"name": "Swiss Alps Chalet", "location": "Zermatt", "amenities": ["Ski In/Out", "Fireplace", "Hot Tub", "Heater", "WiFi"]},
        {"name": "Amazon Canopy Treehouse", "location": "Manaus", "amenities": ["Eco-friendly", "Guided Tours", "Hammocks", "Organic Meals"]},
        {"name": "Sahara Desert Eco-Camp", "location": "Merzouga", "amenities": ["Camel Ride", "Star Gazing", "Bonfire", "Luxury Tent"]},
        {"name": "Maldives Underwater Suite", "location": "Male", "amenities": ["Glass Walls", "Scuba Diving", "Private Chef", "Spa", "WiFi"]},
    ]

    room_types_data = [
        {"type": "STANDARD", "price": 1.0, "capacity": 2, "features": ["1 King Bed", "AC"]},
        {"type": "DELUXE", "price": 1.5, "capacity": 3, "features": ["1 Queen Bed", "Balcony", "Fridge"]},
        {"type": "SUITE", "price": 2.5, "capacity": 4, "features": ["2 King Beds", "Living Area", "Mini Bar"]},
    ]

    rooms_list = []
    for h in hotels_data:
        hotel, _ = Hotel.objects.get_or_create(
            name=h['name'],
            defaults={
                "location": h['location'],
                "amenities": h['amenities'],
                "description": f"Experience luxury at {h['name']} in the heart of {h['location']}."
            }
        )
        # Create rooms for each hotel
        base_price = random.randint(80, 200)
        for rt in room_types_data:
            room = Room.objects.create(
                hotel=hotel,
                room_type=rt['type'],
                price_per_night=base_price * rt['price'],
                capacity=rt['capacity'],
                features=rt['features'],
                total_rooms=random.randint(5, 15)
            )
            rooms_list.append(room)
    
    print(f"- Created {len(hotels_data)} Hotels with {len(rooms_list)} Room Types")

    # 3. Create Reviews
    review_comments = [
        "Amazing stay! Highly recommended.",
        "The views were breathtaking and the staff was so polite.",
        "A true luxury experience. I'll be back!",
        "Rooms were spotless. The amenities made our trip.",
        "Exceeded our expectations in every way.",
        "Comfortable and serene. The absolute perfect escape."
    ]
    
    for hotel in Hotel.objects.all():
        hotel_rooms = Room.objects.filter(hotel=hotel)
        for _ in range(random.randint(5, 12)):
            random_user = random.choice(dummy_users)
            
            # Create a "completed" booking for this user to validate review policies
            if hotel_rooms.exists():
                Booking.objects.create(
                    user=random_user,
                    room=random.choice(hotel_rooms),
                    check_in_date=(datetime.now() - timedelta(days=20)).date(),
                    check_out_date=(datetime.now() - timedelta(days=15)).date(),
                    total_price=500.00,
                    status='CONFIRMED', # Or COMPLETED logically
                )
            
            Review.objects.create(
                hotel=hotel,
                user=random_user,
                rating=random.randint(3, 5),
                comment=random.choice(review_comments)
            )

    # 4. Create dummy Bookings for ML
    print("- Creating 150+ dummy bookings for ML...")
    start_date = datetime(2025, 1, 1)
    for i in range(160):
        room = random.choice(rooms_list)
        booking_date = start_date + timedelta(days=random.randint(0, 450))
        check_in = booking_date + timedelta(days=random.randint(1, 10))
        check_out = check_in + timedelta(days=random.randint(1, 5))
        
        nights = (check_out - check_in).days
        total_price = nights * room.price_per_night
        
        Booking.objects.create(
            user=random.choice(dummy_users),
            room=room,
            check_in_date=check_in.date(),
            check_out_date=check_out.date(),
            total_price=total_price,
            status='CONFIRMED',
            booking_date=booking_date
        )

    print("Seeding complete!")

if __name__ == "__main__":
    seed_data()
