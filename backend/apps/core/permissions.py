from rest_framework.permissions import BasePermission

from .roles import ROLE_ACCOUNTANT, ROLE_ADMINISTRATOR, ROLE_CASHIER, user_has_any_role


class RolePermissionMixin(BasePermission):
    allowed_roles = []

    def has_permission(self, request, view):
        return user_has_any_role(request.user, self.allowed_roles)


class IsCashier(RolePermissionMixin):
    allowed_roles = [ROLE_CASHIER, ROLE_ADMINISTRATOR]


class IsAccountant(RolePermissionMixin):
    allowed_roles = [ROLE_ACCOUNTANT, ROLE_ADMINISTRATOR]


class IsAdministrator(RolePermissionMixin):
    allowed_roles = [ROLE_ADMINISTRATOR]

