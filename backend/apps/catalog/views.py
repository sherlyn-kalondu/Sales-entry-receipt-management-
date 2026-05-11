from django.db.models import Q
from rest_framework import generics, permissions

from apps.core.permissions import IsAdministrator

from .models import Category, Product, TaxRate
from .serializers import CategorySerializer, ProductSerializer, TaxRateSerializer


class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAuthenticated]


class TaxRateListView(generics.ListAPIView):
    queryset = TaxRate.objects.filter(is_active=True)
    serializer_class = TaxRateSerializer
    permission_classes = [permissions.IsAuthenticated]


class ProductListCreateView(generics.ListCreateAPIView):
    queryset = Product.objects.select_related("category", "tax_rate").all()
    serializer_class = ProductSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [permissions.IsAuthenticated(), IsAdministrator()]
        return [permissions.IsAuthenticated()]


class ProductDetailView(generics.RetrieveUpdateAPIView):
    queryset = Product.objects.select_related("category", "tax_rate").all()
    serializer_class = ProductSerializer

    def get_permissions(self):
        if self.request.method in ["PATCH", "PUT"]:
            return [permissions.IsAuthenticated(), IsAdministrator()]
        return [permissions.IsAuthenticated()]


class ProductSearchView(generics.ListAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        query = self.request.query_params.get("q", "").strip()
        queryset = Product.objects.select_related("category", "tax_rate").filter(is_active=True)
        if not query:
            return queryset.none()
        return queryset.filter(
            Q(sku__icontains=query)
            | Q(barcode__icontains=query)
            | Q(name__icontains=query)
        )
