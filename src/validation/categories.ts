import { LineItem, LineItemIssue } from "../types/invoice";
import { isKnownCategory } from "../config/categories";

export function findUnknownCategories(lineItems: LineItem[]): LineItemIssue[] {
  const issues: LineItemIssue[] = [];

  lineItems.forEach((item, index) => {
    if (!isKnownCategory(item.category)) {
      issues.push({
        lineIndex: index,
        reason: `Line item ${index + 1}: category "${item.category}" is not in the known taxonomy`,
      });
    }
  });

  return issues;
}
