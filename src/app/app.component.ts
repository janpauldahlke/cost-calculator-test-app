import { Component } from '@angular/core';
import { Expense, ExpenseSummary } from './features/expenses/expense.model';
import { ExpenseFormComponent } from './features/expenses/expense-form.component';
import { ExpenseListComponent } from './features/expenses/expense-list.component';
import { ExpenseSummaryComponent } from './features/expenses/expense-summary.component';
import { ExpenseService } from './features/expenses/expense.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ExpenseFormComponent,
    ExpenseListComponent,
    ExpenseSummaryComponent,
  ],
  template: `
    <main class="page">
      <header>
        <h1>Cost Calculator</h1>
        <p>Track personal expenses locally in your browser.</p>
      </header>

      <div class="layout">
        <app-expense-form (added)="refresh()" />
        <app-expense-summary [summary]="summary" />
      </div>

      <app-expense-list
        [expenses]="expenses"
        [categoryFilter]="categoryFilter"
        (categoryFilterChange)="onFilter($event)"
        (remove)="onDelete($event)"
      />
    </main>
  `,
  styles: [
    `
      .page {
        max-width: 56rem;
        margin: 0 auto;
        padding: 2rem 1.25rem 3rem;
      }
      header {
        margin-bottom: 1.75rem;
      }
      h1 {
        margin: 0 0 0.35rem;
        font-size: 1.85rem;
        letter-spacing: -0.02em;
      }
      header p {
        margin: 0;
        color: #64748b;
      }
      .layout {
        display: grid;
        gap: 1.5rem;
        margin-bottom: 1.75rem;
      }
      @media (min-width: 720px) {
        .layout {
          grid-template-columns: 1.2fr 1fr;
          align-items: start;
        }
      }
      app-expense-form,
      app-expense-summary {
        display: block;
        padding: 1.25rem;
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
      }
    `,
  ],
})
export class AppComponent {
  categoryFilter = '';
  expenses: Expense[] = [];
  summary: ExpenseSummary = { grandTotal: 0, byCategory: {} };

  constructor(private readonly expenseService: ExpenseService) {
    this.refresh();
  }

  onFilter(value: string): void {
    this.categoryFilter = value;
    this.refresh();
  }

  onDelete(id: string): void {
    this.expenseService.delete(id);
    this.refresh();
  }

  refresh(): void {
    this.expenses = this.expenseService.list(this.categoryFilter);
    this.summary = this.expenseService.summary(this.categoryFilter);
  }
}
