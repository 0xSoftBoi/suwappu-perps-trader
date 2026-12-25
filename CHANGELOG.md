# Changelog

## Unreleased

## 2.1.0 — 2026-12-25

- Show the API's own notice when a caller's region is restricted (HTTP 451) and stop, in both the TypeScript CLI and the Python companion. It is never retried.
- Changed: `positions --json` and `quote --json` report `liquidationPrice: null` when none is available. The API sends `0` for this, which could be read as a real price. The Python companion does the same.
- Add `risk --funding-hours <1-24>`: average, minimum, maximum, first, and latest captured funding rate for the markets you hold. It runs only after the authenticated positions read succeeds.
- Check the $10 minimum quote margin locally; the API answers a generic HTTP 500 below it.
- Keep small funding rates exact in risk snapshots; six-decimal rounding turned 0.0000125 into 0.000013.
- Move to Bun 1.4.5, TypeScript 7.1.2, commander 15.1.0, Python 3.13 in CI, and one shared Suwappu Python SDK commit.
- Point Dependabot at the `bun` ecosystem, because `npm` cannot update `bun.lock`, and add a `.dockerignore`.
- Add a blocking Python dependency vulnerability audit alongside the existing Bun audit and dual-language SARIF-gated CodeQL checks.
- Document a complete local release gate for the source-pinned Python SDK companion.

## 2.0.0 — 2026-08-07

- Turn the perps explorer into a standalone read-only risk monitor.
- Add durable transition-only `watch` rules with hysteresis and conservative missing-data behavior.
- Add bounded Suwappu REST timeouts/retries, response validation, sanitized errors, and optional metadata-only API events.
- Surface live funding context in risk snapshots.
- Add reproducible Bun lock/install, standalone compilation, non-root container, dependency audit, and TypeScript/Python CodeQL.
- Add an operations runbook, accurate security/authority model, and enterprise/product economics guide.
- Keep the Python implementation as a source-pinned SDK companion.

## 1.0.0

- Read-only market, quote, positions, and derived risk snapshot examples.
