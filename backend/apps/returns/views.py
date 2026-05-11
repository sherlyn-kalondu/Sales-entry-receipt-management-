from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.roles import ROLE_ADMINISTRATOR, ROLE_CASHIER, user_has_any_role

from .models import SalesReturn
from .serializers import SalesReturnCreateSerializer, SalesReturnSerializer


class SalesReturnListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not user_has_any_role(request.user, [ROLE_CASHIER, ROLE_ADMINISTRATOR]):
            return Response({"detail": "You do not have permission to view returns."}, status=status.HTTP_403_FORBIDDEN)
        returns = SalesReturn.objects.select_related("sale").prefetch_related("items__sale_item__product").all()
        return Response(SalesReturnSerializer(returns, many=True).data)

    def post(self, request):
        if not user_has_any_role(request.user, [ROLE_CASHIER, ROLE_ADMINISTRATOR]):
            return Response({"detail": "You do not have permission to process returns."}, status=status.HTTP_403_FORBIDDEN)
        serializer = SalesReturnCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        sales_return = serializer.save()
        return Response(SalesReturnSerializer(sales_return).data, status=status.HTTP_201_CREATED)


class SalesReturnDetailView(generics.RetrieveAPIView):
    queryset = SalesReturn.objects.select_related("sale").prefetch_related("items__sale_item__product").all()
    serializer_class = SalesReturnSerializer
    permission_classes = [permissions.IsAuthenticated]
