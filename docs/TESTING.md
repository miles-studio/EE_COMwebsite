# Verification record — v0.4

## Executed locally

- `npm run build`: 24 pages generated in preview mode.
- `npm run check`: JavaScript syntax checks passed.
- `npm test`: 7 test groups passed: expected routes, local links/assets/anchors, metadata/landmarks/unique IDs, unpublished downloads/preview indexing, selected identity-pattern checks, escaped Markdown, HTTPS URL validation.
- Headless Chromium rendered the actual generated HTML using the actual local CSS, JavaScript and SVG assets inlined into each document.
- Browser checks passed: global search; Ctrl+K; Escape dismissal; course categories; keyword search; empty state; filter reset; dark/light switching; article contents; mobile menu; mobile search; no horizontal overflow across all 24 pages at 1440, 768, 390 and 320px; no uncaught JavaScript errors in those checks.

## Important limits

Browser URL navigation to the local HTTP server and to file URLs was blocked by the execution environment. The browser tests therefore use `set_content`, not a deployed URL. They validate rendering and in-document interactions; they do not prove hosting configuration, end-to-end cross-page navigation or localStorage persistence. Static link tests verify target files separately. Real-host smoke tests remain necessary after deployment.

The npm registry was unreachable, so no external framework was installed. The site has no third-party npm dependencies; Node build and tests did run successfully.

The privacy check is a targeted check of generated text, not a guarantee of anonymity. It does not cover Git history, later uploads or third-party repositories. No claim is made that a comprehensive security or accessibility audit was performed.

GitHub Actions configuration is included. Its live status must be checked on the pull request; local success is not a claim that remote CI has run.

## Deployment smoke test

Open every primary route on the deployed hostname; test resource links, the search dialog, tab/keyboard behavior, mobile menu, theme persistence after reload and a nonexistent route (must return 404). Check production metadata and indexing settings. Confirm no browser console errors or unexpected network requests. Keep drafts and source directories out of public deployment unless intentionally included.
