from decimal import Decimal
from uuid import uuid4

from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from apps.audit.services import log_audit_event
from apps.catalog.models import Product
from apps.core.utils import quantize_money

from .models import Payment, Receipt, Sale, SaleItem


class SaleItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)

    class Meta:
        model = SaleItem
        fields = "__all__"


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = "__all__"


class ReceiptSerializer(serializers.ModelSerializer):
    class Meta:
        model = Receipt
        fields = "__all__"


class SaleSerializer(serializers.ModelSerializer):
    items = SaleItemSerializer(many=True, read_only=True)
    payments = PaymentSerializer(many=True, read_only=True)
    receipt = ReceiptSerializer(read_only=True)
    customer_name = serializers.CharField(source="customer.name", read_only=True)

    class Meta:
        model = Sale
        fields = "__all__"


class SaleItemInputSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)
    discount_amount = serializers.DecimalField(max_digits=12, decimal_places=2, required=False, default=Decimal("0.00"))


class SaleCreateSerializer(serializers.Serializer):
    customer_id = serializers.IntegerField(required=False, allow_null=True)
    cash_received = serializers.DecimalField(max_digits=12, decimal_places=2)
    items = SaleItemInputSerializer(many=True)
    notes = serializers.CharField(required=False, allow_blank=True, default="")

    def validate(self, attrs):
        items = attrs.get("items", [])
        if not items:
            raise serializers.ValidationError("At least one cart item is required.")
        for item in items:
            product = Product.objects.filter(pk=item["product_id"], is_active=True).first()
            if not product:
                raise serializers.ValidationError({"items": f"Product {item['product_id']} is invalid or inactive."})
            if item["quantity"] > product.stock_quantity:
                raise serializers.ValidationError({"items": f"Insufficient stock for product {product.name}."})
            gross = quantize_money(product.unit_price * item["quantity"])
            discount_amount = quantize_money(item.get("discount_amount", 0))
            if discount_amount > gross:
                raise serializers.ValidationError({"items": f"Discount exceeds line gross for product {product.name}."})
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data["items"]
        cash_received = quantize_money(validated_data["cash_received"])
        customer = None
        customer_id = validated_data.get("customer_id")
        if customer_id:
            from apps.customers.models import Customer

            customer = Customer.objects.filter(pk=customer_id).first()

        subtotal = Decimal("0.00")
        discount_total = Decimal("0.00")
        tax_total = Decimal("0.00")
        sale_items = []

        for item in items_data:
            product = Product.objects.select_related("tax_rate").get(pk=item["product_id"])
            quantity = item["quantity"]
            discount_amount = quantize_money(item.get("discount_amount", 0))
            gross = quantize_money(product.unit_price * quantity)
            taxable_base = gross - discount_amount
            item_tax = quantize_money(taxable_base * (product.tax_rate.rate / Decimal("100")))
            line_total = taxable_base + item_tax

            subtotal += gross
            discount_total += discount_amount
            tax_total += item_tax

            sale_items.append(
                {
                    "product": product,
                    "quantity": quantity,
                    "unit_price": product.unit_price,
                    "discount_amount": discount_amount,
                    "tax_amount": item_tax,
                    "line_total": quantize_money(line_total),
                }
            )

        grand_total = quantize_money(subtotal - discount_total + tax_total)
        if cash_received < grand_total:
            raise serializers.ValidationError({"cash_received": "Cash received cannot be less than the grand total."})

        sale = Sale.objects.create(
            sale_number=f"SAL-{timezone.now().strftime('%Y%m%d')}-{uuid4().hex[:6].upper()}",
            customer=customer,
            sale_date=timezone.now(),
            subtotal=quantize_money(subtotal),
            discount_total=quantize_money(discount_total),
            tax_total=quantize_money(tax_total),
            grand_total=grand_total,
            cash_received=cash_received,
            change_given=quantize_money(cash_received - grand_total),
            created_by="system",
        )

        for item in sale_items:
            SaleItem.objects.create(sale=sale, **item)
            product = item["product"]
            product.stock_quantity -= item["quantity"]
            product.save(update_fields=["stock_quantity", "updated_at"])

        Payment.objects.create(
            sale=sale,
            payment_method=Payment.Method.CASH,
            amount=cash_received,
        )

        Receipt.objects.create(
            sale=sale,
            receipt_number=f"RCT-{timezone.now().strftime('%Y%m%d')}-{uuid4().hex[:6].upper()}",
            issued_at=timezone.now(),
            notes=validated_data.get("notes", ""),
        )

        log_audit_event(
            action="sale_created",
            entity_type="sale",
            entity_id=sale.id,
            description=f"Sale {sale.sale_number} created.",
            metadata={"grand_total": str(sale.grand_total)},
        )
        return sale
