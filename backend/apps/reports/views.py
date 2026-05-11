from django.db.models import Count, Sum
from django.utils.dateparse import parse_date
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.permissions import IsAccountant
from apps.returns.models import SalesReturn
from apps.sales.models import Sale


class DashboardSummaryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        sales = Sale.objects.all()
        returns = SalesReturn.objects.all()
        return Response(
            {
                "sales_count": sales.count(),
                "gross_sales": sales.aggregate(total=Sum("grand_total"))["total"] or 0,
                "returns_count": returns.count(),
                "refund_total": returns.aggregate(total=Sum("total_refund"))["total"] or 0,
            }
        )


class DailySalesSummaryView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsAccountant]

    def get(self, request):
        date_param = request.query_params.get("date")
        selected_date = parse_date(date_param) if date_param else None
        sales = Sale.objects.all()
        if selected_date:
            sales = sales.filter(sale_date__date=selected_date)

        summary = sales.aggregate(
            transaction_count=Count("id"),
            subtotal=Sum("subtotal"),
            discount_total=Sum("discount_total"),
            tax_total=Sum("tax_total"),
            grand_total=Sum("grand_total"),
        )
        return Response(summary)
