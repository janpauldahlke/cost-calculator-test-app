import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ExpenseSummary } from './expense.model';

@Component({
  selector: 'app-expense-summary',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <section class="summary">
      <h2>Summary</h2>
      <p class="grand">
        Grand total: <strong>{{ summary.grandTotal | currency }}</strong>
      </p>

      @if (categoryEntries.length === 0) {
        <p class="empty">No category totals yet.</p>
      } @else {
        <ul>
          @for (entry of categoryEntries; track entry.key) {
            <li>
              <span>{{ entry.key }}</span>
              <strong>{{ entry.value | currency }}</strong>
            </li>
          }
        </ul>
      }
    </section>
  `,
  styles: [
    `
      h2 {
        margin: 0 0 0.75rem;
      }
      .grand {
        margin: 0 0 1rem;
        font-size: 1.1rem;
      }
      .empty {
        margin: 0;
        color: #64748b;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.5rem;
      }
      li {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.5rem 0;
        border-bottom: 1px solid #e2e8f0;
      }
    `,
  ],
})
export class ExpenseSummaryComponent {
  @Input({ required: true }) summary!: ExpenseSummary;

  get categoryEntries(): { key: string; value: number }[] {
    return Object.entries(this.summary.byCategory)
      .map(([key, value]) => ({ key, value }))
      .sort((a, b) => a.key.localeCompare(b.key));
  }
}
