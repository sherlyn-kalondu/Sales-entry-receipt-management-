from django.core.management.base import BaseCommand

from apps.catalog.models import Category, Product, TaxRate
from apps.customers.models import Customer


class Command(BaseCommand):
    help = "Seed demo customers and products for local development."

    def handle(self, *args, **options):
        retail_category, _ = Category.objects.get_or_create(
            name="Retail Items",
            defaults={"description": "General retail stock for demo use."},
        )
        tax_rate, _ = TaxRate.objects.get_or_create(
            name="VAT 16%",
            defaults={"rate": 16.00, "is_active": True},
        )

        demo_products = [
            {
                "sku": "SKU-001",
                "barcode": "100000000001",
                "name": "Wireless Mouse",
                "description": "2.4G office mouse",
                "unit_price": 1200.00,
                "stock_quantity": 40,
            },
            {
                "sku": "SKU-002",
                "barcode": "100000000002",
                "name": "USB Keyboard",
                "description": "Full size keyboard",
                "unit_price": 1800.00,
                "stock_quantity": 25,
            },
            {
                "sku": "SKU-003",
                "barcode": "100000000003",
                "name": "Thermal Receipt Roll",
                "description": "80mm POS receipt paper",
                "unit_price": 250.00,
                "stock_quantity": 100,
            },
        ]

        for product in demo_products:
            Product.objects.get_or_create(
                sku=product["sku"],
                defaults={**product, "category": retail_category, "tax_rate": tax_rate, "is_active": True},
            )

        demo_customers = [
            {"account_reference": "CUST-001", "name": "Mary Wanjiku", "phone": "0712345678", "email": "mary@example.com"},
            {"account_reference": "CUST-002", "name": "John Otieno", "phone": "0722334455", "email": "john@example.com"},
            {"account_reference": "CUST-003", "name": "Amina Hassan", "phone": "0733445566", "email": "amina@example.com"},
        ]

        for customer in demo_customers:
            Customer.objects.get_or_create(account_reference=customer["account_reference"], defaults=customer)

        self.stdout.write(self.style.SUCCESS("Demo products and customers created or already present."))
