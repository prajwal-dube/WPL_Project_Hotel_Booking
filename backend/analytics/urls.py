from django.urls import path
from .views import ExportCSVView, RunMLView, DashboardInsightsView

urlpatterns = [
    path('export-csv/', ExportCSVView.as_view(), name='export_csv'),
    path('run-ml/', RunMLView.as_view(), name='run_ml'),
    path('insights/', DashboardInsightsView.as_view(), name='insights'),
]
