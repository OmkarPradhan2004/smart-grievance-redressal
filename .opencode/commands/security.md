---
description: Full security check
---
Act as an attacker reviewing this project. Do not change code yet.
1. Check every route: missing login, access to another user's data, injection, XSS, CSRF, unsafe uploads.
2. Run the sharp-edges and supply-chain-risk-auditor skills, plus the dependency audit for this stack (npm audit, pip-audit or similar).
3. Search code and git history for passwords, keys and tokens.
4. Verify each finding with fp-check.
Report in plain language, worst first: the problem, what could happen, the fix. State what you could not check.