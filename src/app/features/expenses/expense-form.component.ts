import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from './expense.service';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form class="form" (ngSubmit)="onSubmit()">
      <h2>Add expense</h2>

      <label>
        Amount
        <input
          type="number"
          name="amount"
          [(ngModel)]="amount"
          min="0.01"
          step="0.01"
          required
        />
      </label>

      <label>
        Category
        <input type="text" name="category" [(ngModel)]="category" required />
      </label>

      <label>
        Note
        <input type="text" name="note" [(ngModel)]="note" />
      </label>

      <label>
        Date
        <input type="date" name="date" [(ngModel)]="date" required />
      </label>

      @if (error) {
        <p class="error">{{ error }}</p>
      }

      <button type="submit">Add</button>
    </form>
  `,
  styles: [
    `
      .form {
        display: grid;
        gap: 0.75rem;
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
      }
      button {
        justify-self: start;
        padding: 0.55rem 1rem;
        border: none;
        border-radius: 6px;
        background: #0f766e;
        color: #fff;
        font: inherit;
        cursor: pointer;
      }
      button:hover {
        background: #0d9488;
      }
      .error {
        margin: 0;
        color: #b91c1c;
        font-size: 0.875rem;
      }
    `,
  ],
})
export class ExpenseFormComponent {
  @Output() added = new EventEmitter<void>();

  amount: number | null = null;
  category = '';
  note = '';
  date = new Date().toISOString().slice(0, 10);
  error = '';

  constructor(private readonly expenses: ExpenseService) {}

  onSubmit(): void {
    this.error = '';
    try {
      this.expenses.add({
        amount: Number(this.amount),
        category: this.category,
        note: this.note,
        date: this.date,
      });
      this.amount = null;
      this.category = '';
      this.note = '';
      this.date = new Date().toISOString().slice(0, 10);
      this.added.emit();
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Could not add expense';
    }
  }
}
