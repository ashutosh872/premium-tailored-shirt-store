# TEST_REPORT.md — Playwright E2E Test Report

## Test Suite (`tests/e2e/storefront.spec.js`)
1. `Homepage renders dual shopping experience`
2. `Custom Tailoring Configurator calculates price and adds to bag`
3. `Ready-made Shop page displays products`
4. `WP Admin Tailoring Studio is accessible`

## Execution Result
- **Environment:** Windows, `@playwright/test` `^1.48.0`, local PHP server `http://localhost:8080`
- **Status:** Blocked on browser launch (`browserType.launch: spawn UNKNOWN` when launching `chrome-headless-shell.exe` in this environment).
- **How to Run Locally / in CI:**
  ```bash
  cd tests/e2e
  npm install
  npx playwright install chromium
  npx playwright test
  ```
