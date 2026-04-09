from rest_framework import serializers
from .models import Booking

class BookingSerializer(serializers.ModelSerializer):
    username = serializers.ReadOnlyField(source='user.username')
    hotel_name = serializers.ReadOnlyField(source='room.hotel.name')

    class Meta:
        model = Booking
        fields = ('id', 'username', 'room', 'hotel_name', 'check_in_date', 
                  'check_out_date', 'total_price', 'contact_phone', 'guests', 'status', 'booking_date')
        read_only_fields = ('user', 'total_price', 'status')
