from django.urls import path

from .views import (
    CategoryListView,
    ProductDetailView,
    ProductListCreateView,
    ProductSearchView,
    TaxRateListView,
)

urlpatterns = [
    path("products/", ProductListCreateView.as_view(), name="product-list-create"),
    path("products/search/", ProductSearchView.as_view(), name="product-search"),
    path("products/<int:pk>/", ProductDetailView.as_view(), name="product-detail"),
    path("categories/", CategoryListView.as_view(), name="category-list"),
    path("tax-rates/", TaxRateListView.as_view(), name="tax-rate-list"),
]

