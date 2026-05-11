from django.urls import path

from .views import SalesReturnDetailView, SalesReturnListCreateView

urlpatterns = [
    path("", SalesReturnListCreateView.as_view(), name="sales-return-list-create"),
    path("<int:pk>/", SalesReturnDetailView.as_view(), name="sales-return-detail"),
]

