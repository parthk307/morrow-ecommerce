# Development roadmap

These are proposed milestones, not completed features or delivery commitments.

| Milestone | Scope | Completion criteria |
| --- | --- | --- |
| 1. Front-end foundation | Split styles and catalogue/cart logic into modules; improve error handling and test coverage | No framework required; unit and browser tests pass |
| 2. Accessibility and usability | Keyboard navigation, dialog focus, meaningful labels, contrast and mobile layouts | Keyboard checkout flow works; document accessibility findings |
| 3. Configurable catalogue | Move products and categories to structured configuration; support variants and stock indicators | A new product can be added without editing UI code |
| 4. Backend prototype | Design product, inventory and order APIs; add validation and persistence | Local developer setup documented; tests for stock and orders pass |
| 5. Secure checkout exploration | Add a sandbox-only payment integration and backend order validation | No credentials in repository; test payments only; security review completed |
| 6. Internationalization and docs | Currency formatting, translation support, examples and onboarding | Two locale examples; fresh-install instructions verified |

## Current priorities

- Expand automated tests and add browser integration tests.
- Improve cart-state validation for corrupted or stale browser storage.
- Document design choices and accessibility checks.
- Keep dependency and infrastructure requirements minimal unless a feature genuinely requires them.

Progress should be reflected in actual issues, commits and releases. Community adoption and impact should be reported using verified evidence when it becomes available.
