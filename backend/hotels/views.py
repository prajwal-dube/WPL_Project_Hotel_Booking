from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Hotel, Review
from .serializers import HotelSerializer, ReviewSerializer

class HotelViewSet(viewsets.ModelViewSet):
    queryset = Hotel.objects.all()
    serializer_class = HotelSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['location']
    search_fields = ['name', 'location', 'amenities']

    def get_queryset(self):
        return Hotel.objects.all()

    def perform_create(self, serializer):
        if not self.request.user.is_hotel_admin:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("Only Hotel Administrators can add new properties.")
        serializer.save()

from bookings.models import Booking
from rest_framework.exceptions import ValidationError

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        hotel = serializer.validated_data.get('hotel')
        
        # Check if the user has at least one booking at this hotel
        user_has_booked = Booking.objects.filter(
            user=self.request.user,
            room__hotel=hotel
        ).exists()

        if not user_has_booked:
            raise ValidationError("You must complete a past stay at this hotel before leaving a review!")

        serializer.save(user=self.request.user)

from .models import Room
from .serializers import RoomSerializer

class RoomViewSet(viewsets.ModelViewSet):
    queryset = Room.objects.all()
    serializer_class = RoomSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        if not self.request.user.is_hotel_admin:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("Only Hotel Administrators can add rooms.")
        serializer.save()
