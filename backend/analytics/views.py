import csv
import os
import json
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from django.http import HttpResponse
from django.conf import settings
from bookings.models import Booking
from hotels.models import Hotel
import subprocess

class ExportCSVView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="bookings_data.csv"'
        
        writer = csv.writer(response)
        writer.writerow(['booking_id', 'hotel_name', 'location', 'check_in', 'check_out', 'total_price', 'status', 'booking_date'])
        
        bookings = Booking.objects.all()
        for b in bookings:
            writer.writerow([b.id, b.hotel.name, b.hotel.location, b.check_in_date, b.check_out_date, b.total_price, b.status, b.booking_date.strftime('%Y-%m-%d')])
        
        # Also save to data folder for ML
        data_path = os.path.join(settings.BASE_DIR, '..', 'data', 'bookings_data.csv')
        os.makedirs(os.path.dirname(data_path), exist_ok=True)
        with open(data_path, 'w', newline='') as f:
            csv_writer = csv.writer(f)
            csv_writer.writerow(['booking_id', 'hotel_name', 'location', 'check_in', 'check_out', 'total_price', 'status', 'booking_month', 'booking_year'])
            for b in bookings:
                csv_writer.writerow([b.id, b.hotel.name, b.hotel.location, b.check_in_date, b.check_out_date, b.total_price, b.status, b.booking_date.month, b.booking_date.year])
        
        return response

class RunMLView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def post(self, request):
        # Trigger the ML script in ml-models/
        ml_script_path = os.path.join(settings.BASE_DIR, '..', 'ml-models', 'analytics.py')
        try:
            # We run it as a subprocess
            result = subprocess.run(['python', ml_script_path], capture_output=True, text=True)
            if result.returncode == 0:
                return Response({"message": "ML analysis completed successfully.", "details": result.stdout})
            return Response({"error": "ML processing failed.", "details": result.stderr}, status=400)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

class DashboardInsightsView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        insights_path = os.path.join(settings.BASE_DIR, '..', 'data', 'insights.json')
        if os.path.exists(insights_path):
            with open(insights_path, 'r') as f:
                data = json.load(f)
            return Response(data)
        return Response({"error": "No insights available. Please run ML analysis first."}, status=404)
