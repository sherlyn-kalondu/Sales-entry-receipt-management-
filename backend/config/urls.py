from django.contrib import admin
from django.urls import include, path
from rest_framework.response import Response
from rest_framework.views import APIView


class HealthCheckView(APIView):
    permission_classes = []

    def get(self, request):
        return Response({"status": "ok"})


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/health/", HealthCheckView.as_view(), name="health-check"),
    path("api/v1/auth/", include("apps.accounts.urls")),
    path("api/v1/customers/", include("apps.customers.urls")),
    path("api/v1/", include("apps.catalog.urls")),
    path("api/v1/sales/", include("apps.sales.urls")),
    path("api/v1/returns/", include("apps.returns.urls")),
    path("api/v1/reports/", include("apps.reports.urls")),
    path("api/v1/audit-logs/", include("apps.audit.urls")),
]
