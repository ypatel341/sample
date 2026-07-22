import { Invoice } from "../../src/types/invoice";

export const validKnownCategoryInvoice: Invoice = {
  invoiceID: "INV-001",
  vendorID: "VENDOR-A",
  lineItems: [
    { category: "OFFICE_SUPPLIES", quantity: 10, unitPrice: 2.5 },
    { category: "SOFTWARE_LICENSE", quantity: 1, unitPrice: 199.99 },
  ],
};

export const unknownCategoryInvoice: Invoice = {
  invoiceID: "INV-002",
  vendorID: "VENDOR-B",
  lineItems: [{ category: "MYSTERY_ITEM", quantity: 3, unitPrice: 15 }],
};

export const malformedQuantityInvoice: Invoice = {
  invoiceID: "INV-003",
  vendorID: "VENDOR-C",
  lineItems: [{ category: "TRAVEL", quantity: -2, unitPrice: 50 }],
};

export const malformedCategoryInvoice: Invoice = {
  invoiceID: "INV-004",
  vendorID: "VENDOR-D",
  lineItems: [{ category: "", quantity: 1, unitPrice: 10 }],
};

export const emptyLineItemsInvoice: Invoice = {
  invoiceID: "INV-005",
  vendorID: "VENDOR-E",
  lineItems: [],
};

export const mixedValidityInvoice: Invoice = {
  invoiceID: "INV-006",
  vendorID: "VENDOR-F",
  lineItems: [
    { category: "HARDWARE", quantity: 2, unitPrice: 100 },
    { category: "HARDWARE", quantity: -1, unitPrice: 100 },
  ],
};
