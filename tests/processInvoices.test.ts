import { describe, it, expect } from "vitest";
import { processInvoices } from "../src/processInvoices";
import {
  validKnownCategoryInvoice,
  unknownCategoryInvoice,
  malformedQuantityInvoice,
} from "./fixtures/invoices";

describe("processInvoices", () => {
  it("aggregates counts across a mixed batch", () => {
    const summary = processInvoices([
      validKnownCategoryInvoice,
      unknownCategoryInvoice,
      malformedQuantityInvoice,
    ]);

    expect(summary.accepted).toBe(1);
    expect(summary.manualReview).toBe(1);
    expect(summary.rejected).toBe(1);
    expect(summary.results).toHaveLength(3);
  });

  it("rejects a second invoice with a duplicate invoiceID within the same batch", () => {
    const duplicate = { ...validKnownCategoryInvoice };
    const summary = processInvoices([validKnownCategoryInvoice, duplicate]);

    expect(summary.results[0].status).toBe("ACCEPTED");
    expect(summary.results[1].status).toBe("REJECTED");
    expect(summary.results[1].issues[0].reason).toContain("Duplicate invoiceID");
  });

  it("excludes a duplicate's null total from totalValue but keeps the first occurrence's total", () => {
    const duplicate = { ...validKnownCategoryInvoice };
    const summary = processInvoices([validKnownCategoryInvoice, duplicate]);

    expect(summary.totalValue).toBeCloseTo(10 * 2.5 + 1 * 199.99);
  });

  it("sums totals from both ACCEPTED and MANUAL_REVIEW results", () => {
    const summary = processInvoices([validKnownCategoryInvoice, unknownCategoryInvoice]);

    expect(summary.totalValue).toBeCloseTo(10 * 2.5 + 1 * 199.99 + 3 * 15);
  });
});
