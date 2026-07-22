import { LineItem, LineItemIssue } from "../types/invoice";

export function validateLineItems(lineItems: LineItem[]): LineItemIssue[] {
  const issues: LineItemIssue[] = [];

  lineItems.forEach((item, index) => {
    const lineNumber = index + 1;

    if (typeof item.category !== "string" || item.category.trim().length === 0) {
      issues.push({
        lineIndex: index,
        reason: `Line item ${lineNumber}: category must be a non-empty string`,
      });
    }

    if (typeof item.quantity !== "number" || !Number.isFinite(item.quantity) || item.quantity <= 0) {
      issues.push({
        lineIndex: index,
        reason: `Line item ${lineNumber}: quantity must be a positive number`,
      });
    }

    if (typeof item.unitPrice !== "number" || !Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      issues.push({
        lineIndex: index,
        reason: `Line item ${lineNumber}: unitPrice must be a non-negative number`,
      });
    }
  });

  return issues;
}
