from django.urls import path

from .views import ReceiptPreviewView, SaleDetailView, SaleListCreateView

urlpatterns = [
    path("", SaleListCreateView.as_view(), name="sale-list-create"),
    path("<int:pk>/", SaleDetailView.as_view(), name="sale-detail"),
    path("<int:pk>/receipt/", ReceiptPreviewView.as_view(), name="receipt-preview"),
]

