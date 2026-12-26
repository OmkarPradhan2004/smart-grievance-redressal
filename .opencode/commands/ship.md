---
description: Release readiness check
---
Do not add features. Check this project is ready for real users and report PASS/FAIL with evidence:
1. Clean install, build and all tests from scratch.
2. Main user flows in a real browser or device, including wrong input.
3. Security: differential-review, sharp-edges, supply-chain-risk-auditor. Verify findings with fp-check.
4. No secrets in code or git history; .env.example complete.
5. Error handling, logging, database backup and rollback plan.
6. README lets a stranger set up and run it.
Fix nothing until I approve the list, ordered by severity.