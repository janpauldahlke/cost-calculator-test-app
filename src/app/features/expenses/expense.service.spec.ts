import { TestBed } from '@angular/core/testing';
import { ExpenseService } from './expense.service';

describe('ExpenseService', () => {
  let service: ExpenseService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExpenseService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('adds and lists expenses', () => {
    service.add({ amount: 12.5, category: 'Food', note: 'Lunch' });
    service.add({ amount: 40, category: 'Transport' });

    const list = service.list();
    expect(list.length).toBe(2);
    expect(list[0].amount).toBe(12.5);
    expect(list[0].category).toBe('Food');
    expect(list[0].note).toBe('Lunch');
    expect(list[0].id).toBeTruthy();
    expect(list[1].category).toBe('Transport');
  });

  it('filters by category case-insensitively', () => {
    service.add({ amount: 10, category: 'Food' });
    service.add({ amount: 20, category: 'food' });
    service.add({ amount: 30, category: 'Rent' });

    const filtered = service.list('FOOD');
    expect(filtered.length).toBe(2);
    expect(filtered.every((e) => e.category.toLowerCase() === 'food')).toBe(
      true
    );
  });

  it('computes grand total and per-category totals', () => {
    service.add({ amount: 10, category: 'Food' });
    service.add({ amount: 15, category: 'Food' });
    service.add({ amount: 100, category: 'Rent' });

    const summary = service.summary();
    expect(summary.grandTotal).toBe(125);
    expect(summary.byCategory['Food']).toBe(25);
    expect(summary.byCategory['Rent']).toBe(100);
  });

  it('deletes an expense by id', () => {
    const first = service.add({ amount: 10, category: 'Food' });
    const second = service.add({ amount: 20, category: 'Rent' });

    service.delete(first.id);

    const list = service.list();
    expect(list.length).toBe(1);
    expect(list[0].id).toBe(second.id);
  });

  it('rejects invalid amount', () => {
    expect(() => service.add({ amount: 0, category: 'Food' })).toThrowError(
      /positive number/i
    );
    expect(() => service.add({ amount: -5, category: 'Food' })).toThrowError(
      /positive number/i
    );
    expect(() =>
      service.add({ amount: Number.NaN, category: 'Food' })
    ).toThrowError(/positive number/i);
    expect(service.list().length).toBe(0);
  });

  it('persists expenses in localStorage', () => {
    service.add({ amount: 42, category: 'Misc' });

    const reloaded = TestBed.inject(ExpenseService);
    // Force a fresh instance to verify persistence
    const fresh = new ExpenseService();
    expect(fresh.list().length).toBe(1);
    expect(fresh.list()[0].amount).toBe(42);
    expect(reloaded).toBeTruthy();
  });

  it('persists deletions across a fresh service instance', () => {
    const first = service.add({ amount: 10, category: 'Food' });
    const second = service.add({ amount: 20, category: 'Rent' });

    service.delete(first.id);

    const fresh = new ExpenseService();
    const list = fresh.list();
    expect(list.length).toBe(1);
    expect(list[0].id).toBe(second.id);
  });
});
