import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Expense } from './expense.model';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule],
  template: `
    <section class="list">
      <div class="toolbar">
        <h2>Expenses</h2>
        <label>
          Filter by category
          <input
            type="text"
            [ngModel]="categoryFilter"
            (ngModelChange)="categoryFilterChange.emit($event)"
            placeholder="e.g. food"
          />
        </label>
      </div>

      @if (expenses.length === 0) {
        <p class="empty">No expenses yet.</p>
      } @else {
        <ul>
          @for (expense of expenses; track expense.id) {
            <li>
              <div class="main">
                <strong>{{ expense.amount | currency }}</strong>
                <span class="category">{{ expense.category }}</span>
                <span class="date">{{ expense.date | date: 'mediumDate' }}</span>
              </div>
              @if (expense.note) {
                <p class="note">{{ expense.note }}</p>
              }
              <button type="button" (click)="remove.emit(expense.id)">
                Delete
              </button>
            </li>
          }
        </ul>
      }
    </section>
  `,
  styles: [
    `
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: end;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1rem;
      }
      h2 {
        margin: 0;
      }
      label {
        display: grid;
        gap: 0.25rem;
        font-size: 0.9rem;
      }
      input {
        padding: 0.5rem 0.6rem;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        font: inherit;
        min-width: 12rem;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.75rem;
      }
      li {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 0.35rem 1rem;
        padding: 0.85rem 1rem;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
      }
      .main {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        align-items: baseline;
      }
      .category {
        color: #0f766e;
        font-weight: 600;
      }
      .date,
      .note,
      .empty {
        color: #64748b;
        margin: 0;
      }
      .note {
        grid-column: 1 / -1;
        font-size: 0.9rem;
      }
      button {
        align-self: start;
        padding: 0.35rem 0.7rem;
        border: 1px solid #fecaca;
        border-radius: 6px;
        background: #fff;
        color: #b91c1c;
        font: inherit;
        cursor: pointer;
      }
      button:hover {
        background: #fef2f2;
      }
    `,
  ],
})
export class ExpenseListComponent {
  @Input({ required: true }) expenses: Expense[] = [];
  @Input() categoryFilter = '';
  @Output() categoryFilterChange = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();
}
