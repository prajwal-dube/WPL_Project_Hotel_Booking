from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import HotelViewSet, ReviewViewSet, RoomViewSet

router = DefaultRouter()
router.register(r'hotels', HotelViewSet)
router.register(r'reviews', ReviewViewSet)
router.register(r'rooms', RoomViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
