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
