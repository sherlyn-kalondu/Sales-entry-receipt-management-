from django.urls import path

from .views import DailySalesSummaryView, DashboardSummaryView

urlpatterns = [
    path("dashboard/", DashboardSummaryView.as_view(), name="dashboard-summary"),
    path("daily-sales/", DailySalesSummaryView.as_view(), name="daily-sales-summary"),
]

