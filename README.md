# NEX-ORA — Web ERP Platform

> Retail ERP project by Adarsh.

**Logo:** A ribbon-style letter **N** in deep navy `#0B1F4B` with a turquoise `#00D6C6` accent fold, set beside the wordmark "NEX-ORA" in navy with the tagline "Web ERP Platform" in turquoise. The navy conveys trust and stability; the turquoise ribbon conveys flow, speed and connected operations.

NEX-ORA is a web-based enterprise resource planning platform built for retail businesses in the UAE. It brings point of sale, inventory, purchasing, accounting, customers, HR and reporting together in one modern interface, with support for UAE VAT and e-invoicing.

## Features

- **Login and user management** — secure sign-in, admin panel, roles and permissions (admin, manager, cashier, accountant, storekeeper, HR).
- **Modern UI** — macOS-style liquid glass interface with light and dark modes, frosted panels and smooth transitions.
- **Dashboard** — today's sales, gross profit, low-stock alerts, pending purchase orders, receivables and VAT summary at a glance.
- **Point of sale (POS)** — fast checkout, barcode scanning, discounts, multiple payment methods and UAE VAT at 5% on every invoice.
- **Sales** — quotations, sales orders, invoices, returns and credit notes.
- **Inventory** — products with barcodes, categories, units, batches, stock levels, reorder points and low-stock alerts.
- **Purchasing** — purchase requests, local purchase orders (LPO), goods received notes (GRN) and supplier invoices.
- **Accounting** — chart of accounts, journals, VAT return summary, profit and loss (P&L), balance sheet and trial balance.
- **Customers** — customer profiles, credit limits, statements and outstanding balances.
- **HR and payroll** — employees, attendance, leave, salary structure and payroll with WPS salary file generation.
- **Reports** — sales, inventory valuation, ageing, VAT, payroll and management reports with export.
- **UAE e-invoicing** — Peppol-based e-invoicing with three-way matching of LPO, GRN and supplier invoice. See [docs/einvoicing.md](docs/einvoicing.md).

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | HTML, CSS (liquid glass design system), JavaScript |
| Backend | PHP |
| Database | MySQL — see [schema.sql](schema.sql) |
| E-invoicing | Peppol network, PINT AE / UBL invoice format |
| Hosting | Any PHP + MySQL web server (Apache / Nginx) |

## Modules

| Module | Purpose |
| --- | --- |
| Dashboard | KPIs, charts and alerts |
| POS | Retail checkout with 5% VAT |
| Sales | Quotations, orders, invoices, returns |
| Inventory | Products, barcodes, stock and low-stock alerts |
| Purchasing | LPO, GRN and supplier invoices |
| Accounting | Journals, VAT, P&L and financial statements |
| Customers | Profiles, credit and statements |
| HR & Payroll | Employees, attendance, payroll and WPS |
| Reports | Operational and financial reporting |
| E-invoicing | Peppol submission and three-way matching |
| Administration | Users, roles and settings |

Full details: [docs/modules.md](docs/modules.md)

## Screenshots

> Screenshots placeholder — dashboard, POS, inventory and reports screens will be added here.

## Roadmap

- [x] Core modules: POS, sales, inventory, purchasing, accounting
- [x] HR, payroll and WPS file generation
- [x] UAE VAT (5%) reporting
- [ ] UAE e-invoicing via Peppol with three-way matching
- [ ] Multi-branch and multi-warehouse support
- [ ] Mobile companion app for stock counts and approvals
- [ ] Customer and supplier portals
- [ ] Advanced analytics and forecasting

## Getting started

1. Create a MySQL database and import `schema.sql`.
2. Configure your database connection in the application settings.
3. Sign in with the seeded admin account and change the password.
4. Set up company details, VAT TRN, branches and user roles.

> Sample data in this repository is generic and illustrative only.

## Author

Adarsh
