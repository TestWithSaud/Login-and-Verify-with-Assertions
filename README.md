# Login and Verify with Assertions

A practice project for learning **GitHub Actions CI/CD** with **Playwright** E2E tests.

## What This Project Covers

- Writing Playwright tests with assertions (URL, visibility, role-based access)
- Visual regression testing with `toHaveScreenshot()`
- Managing authentication state across tests
- Configuring a **GitHub Actions workflow** to run tests automatically on every push and pull request

## GitHub Actions Workflow

The workflow is defined in `.github/workflows/playwright.yml` and runs on every push or PR to `main`.

**What it does:**
1. Checks out the code
2. Sets up Node.js 20 with npm caching
3. Installs dependencies (`npm ci`)
4. Installs Playwright browsers and OS dependencies
5. Runs all tests across Chromium, Firefox, and WebKit
6. Uploads the HTML report as an artifact (always)
7. Uploads traces and screenshots as an artifact (on failure only)

**CI behavior (auto-detected via `CI` env variable):**
- Retries failed tests up to 2 times
- Runs tests with 1 worker (no parallelism)
- Fails the build if `test.only` is left in the code

## Project Structure

```
.
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions workflow
├── tests/
│   ├── login.spec.ts            # Basic login assertions
│   └── role-based.spec.ts       # Role-based access + visual regression tests
├── playwright/
│   └── .auth/                   # Stored auth states (gitignored)
├── playwright.config.ts         # Playwright configuration
└── package.json
```

## Running Tests Locally

```bash
# Install dependencies
npm ci

# Install browsers
npx playwright install --with-deps

# Run all tests
npm test

# Run with UI mode
npx playwright test --ui

# View HTML report
npx playwright show-report
```

## Test Artifacts

After a CI run, artifacts are available in the GitHub Actions run summary:

| Artifact | When | Retention |
|---|---|---|
| `playwright-report` | Always | 30 days |
| `test-results` | On failure only | 7 days |
