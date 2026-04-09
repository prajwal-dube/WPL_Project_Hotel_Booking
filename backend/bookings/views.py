from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from .models import Booking
from .serializers import BookingSerializer
from hotels.models import Room
from datetime import datetime

class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_hotel_admin:
            return Booking.objects.all()
        return Booking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        room_id = self.request.data.get('room')
        room = Room.objects.get(id=room_id)
        
        # Simple price calculation: nights * price_per_night * guests
        check_in = datetime.strptime(self.request.data.get('check_in_date'), '%Y-%m-%d')
        check_out = datetime.strptime(self.request.data.get('check_out_date'), '%Y-%m-%d')
        nights = (check_out - check_in).days
        if nights <= 0: nights = 1
        
        guests = int(self.request.data.get('guests', 1))
        total_price = nights * room.price_per_night * guests
        
        serializer.save(user=self.request.user, total_price=total_price, status='CONFIRMED')
