from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.roles import ROLE_ACCOUNTANT, ROLE_ADMINISTRATOR, ROLE_CASHIER, user_has_any_role

from .models import Sale
from .serializers import SaleCreateSerializer, SaleSerializer


class SaleListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def _can_list(self, user):
        return user_has_any_role(user, [ROLE_ACCOUNTANT, ROLE_CASHIER, ROLE_ADMINISTRATOR])

    def _can_create(self, user):
        return user_has_any_role(user, [ROLE_CASHIER, ROLE_ADMINISTRATOR])

    def get(self, request):
        if not self._can_list(request.user):
            return Response({"detail": "You do not have permission to view transaction history."}, status=status.HTTP_403_FORBIDDEN)
        sales = Sale.objects.select_related("customer").prefetch_related("items", "payments").all()
        serializer = SaleSerializer(sales, many=True)
        return Response(serializer.data)

    def post(self, request):
        if not self._can_create(request.user):
            return Response({"detail": "You do not have permission to process sales."}, status=status.HTTP_403_FORBIDDEN)
        serializer = SaleCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        sale = serializer.save()
        return Response(SaleSerializer(sale).data, status=status.HTTP_201_CREATED)


class SaleDetailView(generics.RetrieveAPIView):
    queryset = Sale.objects.select_related("customer", "receipt").prefetch_related("items", "payments").all()
    serializer_class = SaleSerializer
    permission_classes = [permissions.IsAuthenticated]


class ReceiptPreviewView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        if not user_has_any_role(request.user, [ROLE_CASHIER, ROLE_ACCOUNTANT, ROLE_ADMINISTRATOR]):
            return Response({"detail": "You do not have permission to view receipts."}, status=status.HTTP_403_FORBIDDEN)
        sale = Sale.objects.select_related("customer", "receipt").prefetch_related("items__product").get(pk=pk)
        data = SaleSerializer(sale).data
        return Response({"receipt": data})
