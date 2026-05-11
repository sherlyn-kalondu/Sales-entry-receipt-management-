from decimal import Decimal
from uuid import uuid4

from django.db import transaction
from rest_framework import serializers

from apps.audit.services import log_audit_event
from apps.core.utils import quantize_money
from apps.sales.models import Sale, SaleItem

from .models import SalesReturn, SalesReturnItem


class SalesReturnItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="sale_item.product.name", read_only=True)

    class Meta:
        model = SalesReturnItem
        fields = "__all__"


class SalesReturnSerializer(serializers.ModelSerializer):
    items = SalesReturnItemSerializer(many=True, read_only=True)
    sale_number = serializers.CharField(source="sale.sale_number", read_only=True)

    class Meta:
        model = SalesReturn
        fields = "__all__"


class ReturnItemInputSerializer(serializers.Serializer):
    sale_item_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)


class SalesReturnCreateSerializer(serializers.Serializer):
    sale_id = serializers.IntegerField()
    reason = serializers.CharField()
    items = ReturnItemInputSerializer(many=True)

    @transaction.atomic
    def create(self, validated_data):
        sale = Sale.objects.get(pk=validated_data["sale_id"])
        total_refund = Decimal("0.00")
        created_items = []

        for item in validated_data["items"]:
            sale_item = SaleItem.objects.select_related("product").get(pk=item["sale_item_id"], sale=sale)
            quantity = item["quantity"]
            returned_quantity = sum(return_item.quantity for return_item in sale_item.return_items.all())
            available_to_return = sale_item.quantity - returned_quantity
            if quantity > available_to_return:
                raise serializers.ValidationError({"items": f"Return quantity exceeds sold quantity for item {sale_item.id}."})

            prorated_refund = quantize_money((sale_item.line_total / sale_item.quantity) * quantity)
            total_refund += prorated_refund
            created_items.append(
                {"sale_item": sale_item, "quantity": quantity, "refund_amount": prorated_refund}
            )

        sales_return = SalesReturn.objects.create(
            return_number=f"RTN-{uuid4().hex[:8].upper()}",
            sale=sale,
            reason=validated_data["reason"],
            total_refund=quantize_money(total_refund),
            processed_by="system",
        )

        for item in created_items:
            SalesReturnItem.objects.create(sales_return=sales_return, **item)
            product = item["sale_item"].product
            product.stock_quantity += item["quantity"]
            product.save(update_fields=["stock_quantity", "updated_at"])

        sale.refresh_from_db()
        if all(
            sum(return_item.quantity for return_item in sale_item.return_items.all()) >= sale_item.quantity
            for sale_item in sale.items.all()
        ):
            sale.status = Sale.Status.RETURNED
            sale.save(update_fields=["status", "updated_at"])

        log_audit_event(
            action="sale_return_processed",
            entity_type="sales_return",
            entity_id=sales_return.id,
            description=f"Return {sales_return.return_number} processed.",
            metadata={"sale_id": sale.id, "total_refund": str(sales_return.total_refund)},
        )
        return sales_return
