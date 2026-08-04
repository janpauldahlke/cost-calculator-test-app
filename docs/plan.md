Build a small Angular **personal cost / expense calculator** in this empty project directory:

`/Users/jandahlke/dev/hagbards_stuff/cost-calculator-test-app`

Treat this folder as the only project root.

### Requirements

- Modern Angular with **standalone** components
- No backend, no auth, no NgRx, no UI component library
- Persist data in **`localStorage`**
- Tiny, readable codebase — few files
- Short **README.md**: install, start/serve, run tests
- `git init` in this folder, commit when done, tag **`baseline-green`**

### Features

1. **List** expenses: amount, category, optional note, date
2. **Add** expense via a form
   - amount: positive number
   - category: non-empty
3. **Filter** list by category (**case-insensitive**)
4. **Summary**: grand total + totals per category
5. **Delete** an expense by id
6. Data **survives page reload** (`localStorage`)

### Suggested layout

```text
src/app/
  app.component.ts
  app.config.ts
  features/expenses/
    expense.model.ts
    expense.service.ts
    expense-list.component.ts
    expense-form.component.ts
    expense-summary.component.ts
    expense.service.spec.ts
```

Put business logic in `expense.service.ts`.

### Tests

Unit-test the service. Cover at least:

- add + list
- case-insensitive category filter
- summary totals (grand + per category)
- delete by id
- reject invalid amount

All tests must pass.

### UI

Simple HTML/CSS. One screen: form, filter, list, summary.

### Done when

1. `npm install` works
2. App runs; add / filter / summarize / delete / reload all work
3. Unit tests pass
4. README exists
5. Git commit + tag `baseline-green`

Implement the full working app now.

## End of copy-paste prompt
