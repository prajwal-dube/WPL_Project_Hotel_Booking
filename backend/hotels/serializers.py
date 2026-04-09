from rest_framework import serializers
from .models import Hotel, Room, Review

class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = ('id', 'room_type', 'price_per_night', 'capacity', 'features', 'total_rooms')

class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Review
        fields = ('id', 'hotel', 'username', 'rating', 'comment', 'created_at')

class HotelSerializer(serializers.ModelSerializer):
    reviews = ReviewSerializer(many=True, read_only=True)
    rooms = RoomSerializer(many=True, read_only=True)
    average_rating = serializers.ReadOnlyField()

    class Meta:
        model = Hotel
        fields = ('id', 'name', 'location', 'description', 'amenities', 'image', 'rooms', 'reviews', 'average_rating')
