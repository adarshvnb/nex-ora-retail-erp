# UAE E-invoicing in NEX-ORA

NEX-ORA supports UAE e-invoicing through the Peppol network, alongside its retail, purchasing and accounting modules. This document describes the design at a high level. All examples are generic.

## Overview

- E-invoices are exchanged in a structured electronic format (PINT AE, based on UBL) rather than as PDF attachments.
- Documents are sent and received through an accredited service provider connected to the Peppol network.
- Every e-invoice carries seller and buyer details, TRNs, line items, VAT breakdown at 5% and totals.

## Outgoing e-invoices

1. A sales invoice or credit note is created in NEX-ORA (POS or Sales module).
2. The system validates mandatory fields: invoice number, issue date, seller and buyer TRN, line items and VAT amounts.
3. The invoice is converted to the PINT AE XML format.
4. It is submitted to the service provider for delivery to the buyer via Peppol, with a copy reported as required by the UAE e-invoicing programme.
5. Submission status (draft, submitted, accepted, rejected) and the Peppol identifier are stored on the record.

## Incoming e-invoices

1. Supplier e-invoices are received through the service provider and imported into NEX-ORA.
2. The supplier is identified by TRN and matched to the supplier master.
3. Lines, quantities, prices and VAT are extracted automatically.

## Three-way matching

Before an incoming invoice is approved for payment, NEX-ORA performs a three-way match:

| Document | Checked against |
| --- | --- |
| Supplier e-invoice | LPO (local purchase order) — items, quantities and agreed prices |
| Supplier e-invoice | GRN (goods received note) — quantities actually received |
| LPO | GRN — ordered versus received quantities |

- **Matched:** invoice, LPO and GRN agree within tolerance; the invoice can be approved and posted to accounting.
- **Mismatch:** differences in quantity, price or VAT are flagged for review by the storekeeper or accountant.
- **Unmatched:** no LPO or GRN reference found; the invoice is held until documents are linked.

The match status is stored in the `einvoices` table (`match_status`: unmatched, matched, mismatch), together with references to the purchase order and GRN. See [../schema.sql](../schema.sql).

## VAT handling

- Standard-rated supplies use UAE VAT at 5%.
- Output VAT from sales and input VAT from matched supplier invoices feed the VAT return summary in the Accounting module.
- Credit notes reference the original invoice for correct VAT adjustment.

## Data model summary

| Field | Purpose |
| --- | --- |
| `invoice_no` | Unique e-invoice number |
| `direction` | Outgoing or incoming |
| `customer_id` / `supplier_id` | Trading partner |
| `purchase_order_id` / `grn_id` | Three-way matching references |
| `peppol_id` | Peppol document identifier |
| `document_format` | For example, PINT AE |
| `status` | Draft, submitted, accepted or rejected |
| `match_status` | Unmatched, matched or mismatch |

## Roadmap

- [ ] Service provider integration and Peppol onboarding
- [ ] Automated validation rules for PINT AE
- [ ] Approval workflow for mismatched invoices
- [ ] E-invoicing status dashboard and exception reports
