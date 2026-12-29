# Testing and Verification

Verification should be proportionate to the affected behavior. Do not invent test commands or claim an automated suite exists: the current project declares `npm run build` and `npm run lint`, includes Playwright and Chromium, and has no configured automated test suite.

## Required Checks

- Run `npm run build` for application or build-configuration changes and report compiler or bundler failures accurately.
- Run `npm run lint` for code changes and relevant configuration changes.
- Verify the original scenario and relevant regression cases for bug fixes. Use existing project tooling; do not add testing infrastructure without explicit approval.
- For browser-visible changes, perform a browser smoke check and inspect relevant mobile and desktop layouts when the available environment permits.
- Check keyboard navigation, visible focus, and relevant accessibility behavior when controls or interaction patterns are affected.
- When affected, verify contact-form validation and feedback, external and internal links, and CV availability.
- Inspect the complete final diff and run `git diff --check` for whitespace errors.

## Reporting

State exactly which commands and manual checks were run and whether each passed or failed. Call out checks not run, unavailable browser or service dependencies, and existing issues separately. A build or lint pass does not prove runtime behavior or accessibility.
