import os
import django
from datetime import date, timedelta

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'hotel_booking.settings')
django.setup()

from bookings.serializers import BookingSerializer
from hotels.models import Room
from django.contrib.auth import get_user_model

User = get_user_model()
admin = User.objects.get(username='admin')
room = Room.objects.first()

data = {
    'room': room.id,
    'check_in_date': str(date.today() + timedelta(days=1)),
    'check_out_date': str(date.today() + timedelta(days=3)),
    'contact_phone': '1234567890'
}

serializer = BookingSerializer(data=data)
if serializer.is_valid():
    print("Serializer is valid!")
else:
    print("Serializer errors:", serializer.errors)
