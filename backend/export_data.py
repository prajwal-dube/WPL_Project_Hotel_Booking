import os
import django
import csv

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'hotel_booking.settings')
django.setup()

from bookings.models import Booking
from django.conf import settings

def export_for_ml():
    data_path = os.path.join(settings.BASE_DIR, '..', 'data', 'bookings_data.csv')
    os.makedirs(os.path.dirname(data_path), exist_ok=True)
    
    bookings = Booking.objects.all()
    with open(data_path, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['booking_id', 'hotel_name', 'location', 'check_in', 'check_out', 'total_price', 'status', 'booking_month', 'booking_year'])
        for b in bookings:
            writer.writerow([
                b.id, 
                b.hotel.name, 
                b.hotel.location, 
                b.check_in_date, 
                b.check_out_date, 
                b.total_price, 
                b.status, 
                b.booking_date.month, 
                b.booking_date.year
            ])
    print(f"Exported {bookings.count()} bookings to {data_path}")

if __name__ == "__main__":
    export_for_ml()
