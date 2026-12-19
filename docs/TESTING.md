# Verification record — v0.5

## Executed for this revision

- `npm run check`, `npm test` (9 groups), and `npm run build` passed; 24 HTML pages generated.
- Confirmed CSU undergraduate heading, page title and non-official student-resource wording. Removed the old generic hero slogan.
- Headless Chromium rendered the generated HTML/CSS/JS/SVG through in-document loading. Search, course filtering, empty state, reset, theme toggle and mobile navigation passed.
- 96 responsive checks (24 pages × 1440/768/390/320px): no horizontal overflow and no uncaught JavaScript exceptions in these checks.
- Separately tested the actual HTTP server using an HTTP client: all 24 page routes returned 200, missing route returned 404 and POST returned 405.
- Browser navigation to local HTTP URLs remains blocked by the execution environment. These tests do **not** establish deployed browser end-to-end navigation, theme persistence or provider authentication. Those checks require a created Codespace or a hosting deployment.
- No Codespace or Vercel deployment has been created by this revision. A launch link and configuration are provided; the owner must create/authorize the runtime.

## Important limits

Browser URL navigation to the local HTTP server and to file URLs was blocked by the execution environment. The browser tests therefore use `set_content`, not a deployed URL. They validate rendering and in-document interactions; they do not prove hosting configuration, end-to-end cross-page navigation or localStorage persistence. Static link tests verify target files separately. Real-host smoke tests remain necessary after deployment.

The npm registry was unreachable, so no external framework was installed. The site has no third-party npm dependencies; Node build and tests did run successfully.

The privacy check is a targeted check of generated text, not a guarantee of anonymity. It does not cover Git history, later uploads or third-party repositories. No claim is made that a comprehensive security or accessibility audit was performed.

GitHub Actions configuration is included. Its live status must be checked on the pull request; local success is not a claim that remote CI has run.

## Deployment smoke test

Open every primary route on the deployed hostname; test resource links, the search dialog, tab/keyboard behavior, mobile menu, theme persistence after reload and a nonexistent route (must return 404). Check production metadata and indexing settings. Confirm no browser console errors or unexpected network requests. Keep drafts and source directories out of public deployment unless intentionally included.
