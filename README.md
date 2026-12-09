# PG Management SaaS

Existing Express backend and HTML/CSS/JavaScript frontend. This source copy contains synthetic examples and no operational data. Do not use it to replace a running deployment.

## Local setup

1. Install Node.js and Git, then run `npm ci`.
2. For test fixtures only, copy the three JSON files from `fixtures/demo/` into a local `data/` directory. That directory is ignored and must never contain tracked files.
3. Run `node --test tests/*.test.js`. To try sign-in locally, run `node scripts/security-sandbox.js`, choose disposable credentials at its terminal prompts, and use the loopback URL it prints.
4. Keep production owner data, authentication storage, private documents and backups outside the checkout. Use `.env.example` as a configuration reference. Never put production passwords, database URLs or keys in examples, Git, or frontend assets.

## Commit safety

Before staging a change, inspect its paths and contents. Run `node scripts/check-staged-private-data.js` before committing. Configure a local pre-commit hook to run the same command and require it in the release checklist. The guard is a path and pattern check, not a substitute for manual review. Never bypass it to publish operational data.

## Recovery

Store encrypted, versioned backups outside the repository, with access limited to authorized operators. Restore into a separate private directory and verify checksums, owner isolation and financial control totals before switching to that copy. Never overwrite newer payments with an old backup; reconcile intervening events first. Do not distribute the original contaminated repository as release source.
