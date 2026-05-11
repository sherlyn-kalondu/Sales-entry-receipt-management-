ROLE_CASHIER = "cashier"
ROLE_ACCOUNTANT = "accountant"
ROLE_ADMINISTRATOR = "administrator"

SYSTEM_ROLES = [ROLE_CASHIER, ROLE_ACCOUNTANT, ROLE_ADMINISTRATOR]


def get_user_role_names(user):
    if not user or not user.is_authenticated:
        return []
    return list(user.groups.values_list("name", flat=True))


def user_has_any_role(user, role_names):
    if not user or not user.is_authenticated:
        return False
    if user.is_superuser:
        return True
    return user.groups.filter(name__in=role_names).exists()

