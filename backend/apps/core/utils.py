from decimal import Decimal


def quantize_money(value):
    return Decimal(value).quantize(Decimal("0.01"))

