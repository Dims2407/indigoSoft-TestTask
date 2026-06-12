# Angular Todo App — Playwright E2E

This repository contains Playwright end-to-end tests and documentation for the Angular Todo App.

Implemented items:
- `docs/TEST_CASES.md` — 10 test-cases (positive, negative, boundary, edge)
- `docs/BUG_REPORTS.md` — exploratory test defects with priority/severity
- `tests/pages/todoPage.ts` — Page Object encapsulating UI operations
- `tests/todo.spec.ts` — Playwright tests implementing main scenarios
- `playwright.config.ts` — updated to run the dev server (`npm start`) and set `baseURL`
- `tests/api.spec.ts` — API tests using Playwright `request` fixture against JSONPlaceholder

How to run

1. Install dependencies

```bash
npm install
```

2. Run tests (this will start the Angular dev server automatically via Playwright config)

```bash
npx playwright test
```

Notes & approach
- Tests use Page Object Pattern (`tests/pages/todoPage.ts`) to keep tests readable and maintainable.
- Tests account for asynchronous network behavior by relying on Playwright's default waiting and explicit assertions.
- Edge cases covered: long titles, rapid operations, API delay resilience (manual exploratory notes).

API tests
- `tests/api.spec.ts` validates JSONPlaceholder endpoints (POST/GET/PUT/DELETE) using Playwright's `request` fixture.

If you want, I can run the tests here or add CI configuration (GitHub Actions) to run Playwright in CI.
I added VS Code tasks and launch configurations under `.vscode/` and a GitHub Actions workflow at `.github/workflows/playwright.yml`.
