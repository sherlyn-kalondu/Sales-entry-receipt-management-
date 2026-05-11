from django.urls import path

from .views import CustomerDetailView, CustomerListCreateView, CustomerSearchView

urlpatterns = [
    path("", CustomerListCreateView.as_view(), name="customer-list-create"),
    path("search/", CustomerSearchView.as_view(), name="customer-search"),
    path("<int:pk>/", CustomerDetailView.as_view(), name="customer-detail"),
]

