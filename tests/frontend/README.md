# Frontend Tests

The premium demo browser regression test uses Playwright Core with Chromium. Run it only against a local build which sets NEXT_PUBLIC_LEADFLOW_DEMO=1 for npm run build and npm run start.

From the repository root, with Playwright Core installed in a separate tooling directory and a Chromium binary available:

    PLAYWRIGHT_CORE=/path/to/playwright-core CHROMIUM_PATH=/path/to/chromium node tests/frontend/premium-demo.cjs

Optional environment variables: LEADFLOW_TEST_URL (loopback only; default http://127.0.0.1:3000) and LEADFLOW_SCREENSHOTS (local output directory). The test checks desktop and 390px mobile layout, the guided walkthrough, sample lead count and stepper, workspace navigation, pricing controls, absence of API requests, and /api/health returning 404. It uses synthetic data only. No credential, account or outreach operations occur.

The older TestSprite recordings use DOM paths from the prior interface; update those recordings before treating them as regression tests for the redesign.

The Clay-selected variant also tests all four lead-machine steps, reset, reduced motion, actual Anime.js token animation, and the mobile stage presentation.
