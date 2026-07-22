import { Invoice, BatchSummary, ProcessInvoiceResult } from "./types/invoice";
import { processInvoice } from "./processInvoice";

export function processInvoices(invoices: Invoice[]): BatchSummary {
  const seenInvoiceIDs = new Set<string>();
  const results: ProcessInvoiceResult[] = [];

  for (const invoice of invoices) {
    let result: ProcessInvoiceResult;

    if (seenInvoiceIDs.has(invoice.invoiceID)) {
      result = {
        invoiceID: invoice.invoiceID,
        status: "REJECTED",
        calculatedTotal: null,
        issues: [{ lineIndex: -1, reason: `Duplicate invoiceID "${invoice.invoiceID}" within batch` }],
      };
    } else {
      seenInvoiceIDs.add(invoice.invoiceID);
      result = processInvoice(invoice);
    }

    results.push(result);
  }

  const summary: BatchSummary = {
    accepted: 0,
    manualReview: 0,
    rejected: 0,
    totalValue: 0,
    results,
  };

  for (const result of results) {
    if (result.status === "ACCEPTED") summary.accepted++;
    else if (result.status === "MANUAL_REVIEW") summary.manualReview++;
    else summary.rejected++;

    if (result.calculatedTotal !== null) {
      summary.totalValue += result.calculatedTotal;
    }
  }

  return summary;
}
