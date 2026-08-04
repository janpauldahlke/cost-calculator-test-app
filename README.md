# Cost Calculator

A small Angular personal expense tracker. Data stays in your browser via `localStorage`.

## Install

```bash
npm install
```

## Start / serve

Uses the local Angular CLI from `node_modules` (via the `ng` npm script):

```bash
npm start
```

Then open http://localhost:4200/

## Run tests

```bash
npm test
```

Headless (CI-friendly):

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

## Features

- Add expenses (amount, category, optional note, date)
- Filter by category (case-insensitive)
- Summary: grand total and totals per category
- Delete expenses
- Persistence across page reloads

### bugs

Notes from trying the app (what felt off):

**Finding things by category**  
I added a few groceries under “Food”. Later I typed “food” in the filter box to narrow the list, and nothing showed up — even though those entries were still there when I cleared the filter. Same thing happened with “FOOD”. It only seemed to work if I typed the category exactly the way I entered it the first time. Easy to miss things that way.

**The category totals don’t add up**  
I put two coffee expenses in the same category (say 10 and 15). The big total at the top looked right, but under that category it only showed one of the amounts — like it forgot the other. Whenever I had more than one line in a category, that category’s number felt too low.

**Deletes don’t stick**  
I removed an expense I didn’t need anymore and it vanished from the list, which was fine. After I closed the tab and came back later, that same expense was back. So I keep deleting it, and it keeps returning after a refresh.
