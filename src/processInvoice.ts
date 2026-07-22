import { Invoice, ProcessInvoiceResult } from "./types/invoice";
import { validateLineItems } from "./validation/lineItems";
import { findUnknownCategories } from "./validation/categories";

export function processInvoice(invoice: Invoice): ProcessInvoiceResult {
  if (invoice.lineItems.length === 0) {
    return {
      invoiceID: invoice.invoiceID,
      status: "REJECTED",
      calculatedTotal: null,
      issues: [{ lineIndex: -1, reason: "Invoice must contain at least one line item" }],
    };
  }

  const structuralIssues = validateLineItems(invoice.lineItems);

  if (structuralIssues.length > 0) {
    return {
      invoiceID: invoice.invoiceID,
      status: "REJECTED",
      calculatedTotal: null,
      issues: structuralIssues,
    };
  }

  const calculatedTotal = invoice.lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );

  const categoryIssues = findUnknownCategories(invoice.lineItems);

  return {
    invoiceID: invoice.invoiceID,
    status: categoryIssues.length > 0 ? "MANUAL_REVIEW" : "ACCEPTED",
    calculatedTotal,
    issues: categoryIssues,
  };
}
