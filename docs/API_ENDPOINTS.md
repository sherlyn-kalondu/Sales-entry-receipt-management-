# API Endpoints

Base path: `/api/v1/`

## Health

- `GET /health/` - API health check

## Customers

- `GET /customers/` - list customers
- `GET /customers/search/?q=` - search by name, phone, or account reference
- `POST /customers/` - create customer
- `GET /customers/{id}/` - retrieve customer
- `PATCH /customers/{id}/` - update customer

## Catalog

- `GET /products/` - list products
- `GET /products/search/?q=` - search by SKU, barcode, or name
- `POST /products/` - create product
- `GET /products/{id}/` - retrieve product
- `PATCH /products/{id}/` - update product
- `GET /categories/` - list categories
- `GET /tax-rates/` - list tax rates

## Sales

- `GET /sales/` - transaction history
- `POST /sales/` - create sale with line items and payment
- `GET /sales/{id}/` - retrieve sale
- `GET /sales/{id}/receipt/` - get receipt preview payload

## Returns

- `GET /returns/` - list returns
- `POST /returns/` - create return against an original sale
- `GET /returns/{id}/` - retrieve return

## Reports

- `GET /reports/dashboard/` - dashboard summary metrics
- `GET /reports/daily-sales/?date=YYYY-MM-DD` - daily sales summary

## Audit

- `GET /audit-logs/` - audit trail list

