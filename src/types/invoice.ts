export type InvoiceStatus = "ACCEPTED" | "MANUAL_REVIEW" | "REJECTED";

export interface LineItem {
  category: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  invoiceID: string;
  vendorID: string;
  lineItems: LineItem[];
}

export interface LineItemIssue {
  lineIndex: number;
  reason: string;
}

export interface ProcessInvoiceResult {
  invoiceID: string;
  status: InvoiceStatus;
  calculatedTotal: number | null;
  issues: LineItemIssue[];
}

export interface BatchSummary {
  accepted: number;
  manualReview: number;
  rejected: number;
  totalValue: number;
  results: ProcessInvoiceResult[];
}
