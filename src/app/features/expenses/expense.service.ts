import { Injectable } from '@angular/core';
import { Expense, ExpenseSummary } from './expense.model';

const STORAGE_KEY = 'expenses';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private expenses: Expense[] = [];

  constructor() {
    this.load();
  }

  list(categoryFilter?: string): Expense[] {
    const filter = categoryFilter?.trim();
    if (!filter) {
      return [...this.expenses];
    }
    return this.expenses.filter((e) => e.category.toLowerCase() === filter.toLowerCase());
  }

  add(input: {
    amount: number;
    category: string;
    note?: string;
    date?: string;
  }): Expense {
    if (!Number.isFinite(input.amount) || input.amount <= 0) {
      throw new Error('Amount must be a positive number');
    }
    const category = input.category?.trim();
    if (!category) {
      throw new Error('Category is required');
    }

    const expense: Expense = {
      id: crypto.randomUUID(),
      amount: input.amount,
      category,
      note: input.note?.trim() || undefined,
      date: input.date ?? new Date().toISOString().slice(0, 10),
    };

    this.expenses = [...this.expenses, expense];
    this.save();
    return expense;
  }

  delete(id: string): void {
    this.expenses = this.expenses.filter((e) => e.id !== id);
    this.save(); // Persist deletion to localStorage
  }

  summary(categoryFilter?: string): ExpenseSummary {
    const items = this.list(categoryFilter);
    const byCategory: Record<string, number> = {};
    let grandTotal = 0;

    for (const expense of items) {
      grandTotal += expense.amount;
      // Accumulate per-category totals instead of overwriting
      byCategory[expense.category] = (byCategory[expense.category] ?? 0) + expense.amount;
    }

    return { grandTotal, byCategory };
  }

  private load(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.expenses = raw ? (JSON.parse(raw) as Expense[]) : [];
    } catch {
      this.expenses = [];
    }
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.expenses));
  }
}
