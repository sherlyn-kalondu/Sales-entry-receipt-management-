# Architecture Overview

## Why this architecture

This project is split into independent backend apps and frontend feature modules so the team can expand into a wider ERP without rewriting the sales domain. The current design keeps the sales workflow centered around reusable domain models and clear API boundaries.

## Backend design

- `config`: Django project configuration and environment-driven settings
- `apps.core`: shared base models, utilities, and global API helpers
- `apps.customers`: customer master data and search
- `apps.catalog`: products, categories, and tax setup
- `apps.sales`: cart checkout persistence, receipts, payments, and transaction history
- `apps.returns`: sales return workflow
- `apps.reports`: summary endpoints for dashboards and reports
- `apps.audit`: audit trail records for sensitive actions

## Frontend design

- `app`: global routing and app shell
- `components`: reusable UI building blocks
- `features`: domain-specific state and API integration
- `pages`: route-level screens
- `services`: Axios client and utilities

## ERP workflow

1. Cashier searches customer and product records.
2. Selected items are added to a cart with quantities and discounts.
3. Backend calculates tax, totals, payment, and change server-side.
4. The finalized sale generates a receipt and transaction record.
5. Returns reference the original sale for traceability.
6. Dashboard and reports consume aggregated reporting endpoints.
7. Audit entries capture sales creation, returns, and receipt activity.

## Scalability notes

- Product, customer, and sales domains are isolated for future modules such as stock control, invoicing, procurement, and accounting.
- Authentication is not fully implemented, but all models include `created_by` placeholders and the API structure is permission-ready.
- Reporting is separated from transactional write endpoints to support future caching or BI integration.

