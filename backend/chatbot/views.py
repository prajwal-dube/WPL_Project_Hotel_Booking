from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from hotels.models import Hotel
from django.db.models import Q

class ChatbotView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        query = request.data.get('message', '').strip()
        lower_query = query.lower()

        # 1. Greetings & Capabilities
        if any(word in lower_query.split() for word in ["hello", "hi", "hey"]):
            return Response({"response": "Hello! I am the StayLux AI Assistant. I can help you find hotels by location, check for specific amenities (like WiFi or Pools), or answer questions about our booking policies!"})
            
        if any(word in lower_query for word in ["help", "what can you", "questions", "how to", "who are you"]):
            return Response({"response": "I can help you with the following:\n1. Search for hotels by city (e.g., 'Do you have hotels in Pune?')\n2. Filter by amenities (e.g., 'Which hotels have a spa?')\n3. Explain cancellation policies (e.g., 'How do I cancel?')\n4. Guide you through booking steps."})

        # 2. Dynamic Location Scanning (Direct DB cross-referencing)
        locations = set(Hotel.objects.values_list('location', flat=True))
        found_location = next((loc for loc in locations if loc.lower() in lower_query), None)
                
        if found_location:
            hotels = Hotel.objects.filter(location__icontains=found_location)
            hotel_names = ", ".join([f"**{h.name}**" for h in hotels])
            return Response({"response": f"We currently have {hotels.count()} premium properties in {found_location.capitalize()}: {hotel_names}."})

        # 3. Dynamic Amenities Scanning
        # Common amenities requested
        amenities_list = ["pool", "wifi", "spa", "gym", "breakfast", "view", "beach"]
        found_amenity = next((a for a in amenities_list if a in lower_query), None)
        
        if found_amenity:
            hotels = Hotel.objects.all()
            matched = [h.name for h in hotels if isinstance(h.amenities, list) and any(found_amenity in str(am).lower() for am in h.amenities)]
            if matched:
                return Response({"response": f"Excellent choice! The following hotels explicitly feature '{found_amenity}': {', '.join(matched)}."})
            return Response({"response": f"At this time, none of our current available listings explicitly advertise a '{found_amenity}'. Would you like me to check a different amenity?"})

        # 4. Standard FAQ Intents
        if "refund" in lower_query or "cancel" in lower_query:
             return Response({"response": "You can seamlessly cancel any booking right from your profile page up to 24 hours before check-in for a full, automatic refund."})
             
        if "book" in lower_query or "steps" in lower_query:
            return Response({"response": "Booking is easy: Head over to our 'Hotels' tab, click on the property that catches your eye, specify your dates & guests, and click 'Book Now'!"})

        # 5. Intelligent Fallback
        return Response({"response": "I'm still learning and I don't quite understand that request yet. Try asking me if we have hotels in a specific city (like 'Kyoto'), or ask about our amenities!"})
