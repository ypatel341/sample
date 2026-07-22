import { describe, it, expect } from "vitest";
import { processInvoice } from "../src/processInvoice";
import {
  validKnownCategoryInvoice,
  unknownCategoryInvoice,
  malformedQuantityInvoice,
  malformedCategoryInvoice,
  emptyLineItemsInvoice,
  mixedValidityInvoice,
} from "./fixtures/invoices";

describe("processInvoice", () => {
  it("accepts an invoice where every line item has a known category and valid values", () => {
    const result = processInvoice(validKnownCategoryInvoice);

    expect(result.status).toBe("ACCEPTED");
    expect(result.calculatedTotal).toBeCloseTo(10 * 2.5 + 1 * 199.99);
    expect(result.issues).toHaveLength(0);
  });

  it("flags an invoice with a non-empty but unrecognized category for manual review", () => {
    const result = processInvoice(unknownCategoryInvoice);

    expect(result.status).toBe("MANUAL_REVIEW");
    expect(result.calculatedTotal).toBe(3 * 15);
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].reason).toContain("MYSTERY_ITEM");
  });

  it("rejects an invoice with a non-positive quantity and returns a null total", () => {
    const result = processInvoice(malformedQuantityInvoice);

    expect(result.status).toBe("REJECTED");
    expect(result.calculatedTotal).toBeNull();
    expect(result.issues).toEqual([
      { lineIndex: 0, reason: "Line item 1: quantity must be a positive number" },
    ]);
  });

  it("rejects an invoice with an empty category", () => {
    const result = processInvoice(malformedCategoryInvoice);

    expect(result.status).toBe("REJECTED");
    expect(result.calculatedTotal).toBeNull();
    expect(result.issues).toEqual([
      { lineIndex: 0, reason: "Line item 1: category must be a non-empty string" },
    ]);
  });

  it("rejects an invoice with no line items", () => {
    const result = processInvoice(emptyLineItemsInvoice);

    expect(result.status).toBe("REJECTED");
    expect(result.calculatedTotal).toBeNull();
  });

  it("rejects the whole invoice atomically when only one of several line items is invalid", () => {
    const result = processInvoice(mixedValidityInvoice);

    expect(result.status).toBe("REJECTED");
    expect(result.calculatedTotal).toBeNull();
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].lineIndex).toBe(1);
    expect(result.issues[0].reason).toBe("Line item 2: quantity must be a positive number");
  });
});
