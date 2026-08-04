export interface Expense {
  id: string;
  amount: number;
  category: string;
  note?: string;
  date: string; // ISO date string (YYYY-MM-DD)
}

export interface ExpenseSummary {
  grandTotal: number;
  byCategory: Record<string, number>;
}
