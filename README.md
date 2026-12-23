# Playwright JavaScript POM Project

This project provides a Playwright test framework with the Page Object Model pattern.

## Setup

1. Install Node.js 18 or later and verify with `node --version`.
2. Install dependencies with `npm install`.
3. Install Chromium with `npx playwright install chromium`.
4. Copy `.env.example` to `.env` and adjust environment values if needed.
5. The workspace `.mcp.json` configures the official Playwright MCP server for Copilot. The first server startup downloads the package through `npx`; Node.js 20 or later is required.

## Structure

- `pages/` contains reusable Page Object classes.
- `fixtures/` extends Playwright fixtures and supplies page objects to tests.
- `utils/` contains assertions and logging helpers.
- `test-data/` stores reusable test values.
- `tests/` contains Playwright test specifications.
- `reports/` contains HTML and JUnit reports.
- `test-results/` contains traces, videos, and failure artifacts.

## Playwright MCP

The workspace-root `.mcp.json` registers the official `@playwright/mcp` stdio server with Copilot. After opening or reloading the workspace, start or approve the `playwright` MCP server in VS Code. Its browser automation tools are separate from the Playwright Test suite.

## Commands

- `npm test` runs all tests.
- `npm run test:headed` runs tests with visible browser windows.
- `npm run test:ui` opens Playwright UI mode.
- `npm run report` opens the HTML report.
- `npm run codegen` launches Playwright code generation.
