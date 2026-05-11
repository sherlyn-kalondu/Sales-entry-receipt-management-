# MySQL Schema Design

## Core tables

### `customers`

- `id` PK
- `account_reference` unique
- `name`
- `phone`
- `email`
- `address`
- `is_active`
- timestamps

### `categories`

- `id` PK
- `name` unique
- `description`
- timestamps

### `tax_rates`

- `id` PK
- `name`
- `rate`
- `is_active`
- timestamps

### `products`

- `id` PK
- `category_id` FK -> `categories.id`
- `tax_rate_id` FK -> `tax_rates.id`
- `sku` unique
- `barcode` unique nullable
- `name`
- `description`
- `unit_price`
- `stock_quantity`
- `is_active`
- timestamps

### `sales`

- `id` PK
- `sale_number` unique
- `customer_id` FK -> `customers.id` nullable
- `sale_date`
- `status`
- `subtotal`
- `discount_total`
- `tax_total`
- `grand_total`
- `cash_received`
- `change_given`
- `created_by`
- timestamps

### `sale_items`

- `id` PK
- `sale_id` FK -> `sales.id`
- `product_id` FK -> `products.id`
- `quantity`
- `unit_price`
- `discount_amount`
- `tax_amount`
- `line_total`
- timestamps

### `payments`

- `id` PK
- `sale_id` FK -> `sales.id`
- `payment_method`
- `amount`
- `reference`
- timestamps

### `receipts`

- `id` PK
- `sale_id` one-to-one FK -> `sales.id`
- `receipt_number` unique
- `issued_at`
- `notes`
- timestamps

### `sales_returns`

- `id` PK
- `return_number` unique
- `sale_id` FK -> `sales.id`
- `reason`
- `total_refund`
- `status`
- `processed_by`
- timestamps

### `sales_return_items`

- `id` PK
- `sales_return_id` FK -> `sales_returns.id`
- `sale_item_id` FK -> `sale_items.id`
- `quantity`
- `refund_amount`
- timestamps

### `audit_logs`

- `id` PK
- `actor`
- `action`
- `entity_type`
- `entity_id`
- `description`
- `metadata` JSON
- `created_at`

## Normalization notes

- Product category and tax configuration are separated from product rows.
- Sales header, line items, payment, and receipt are separated to avoid repeating totals and payment data.
- Returns reference original sale items to preserve traceability and support audit reporting.

