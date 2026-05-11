from rest_framework import serializers

from .models import Category, Product, TaxRate


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


class TaxRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = TaxRate
        fields = "__all__"


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    tax_rate_name = serializers.CharField(source="tax_rate.name", read_only=True)
    tax_rate_value = serializers.DecimalField(source="tax_rate.rate", max_digits=5, decimal_places=2, read_only=True)

    class Meta:
        model = Product
        fields = "__all__"

