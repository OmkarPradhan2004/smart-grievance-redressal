# OpenCode setup: global skills (once per PC) + guardrails (per project).
# Run from inside your project folder:
#   powershell -ExecutionPolicy Bypass -File .\setup-opencode.ps1
# Options:  -Mobile  (Expo / React Native skills)   -SkipSkills  (new project only)
param([switch]$Mobile, [switch]$SkipSkills)
$ErrorActionPreference = 'Stop'

foreach ($tool in 'node', 'git') {
  if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
    throw "$tool not found. Install it (winget install OpenJS.NodeJS.LTS / Git.Git), reopen the terminal, rerun."
  }
}

function Add-Skills($repo, [string[]]$names) {
  Write-Host "`n== $repo" -ForegroundColor Cyan
  & npx.cmd -y skills@1.5 add $repo -g -a opencode -y --skill @names
  if ($LASTEXITCODE -ne 0) { Write-Warning "Failed: $repo (rerun later)" }
}

if (-not $SkipSkills) {
  Add-Skills 'obra/superpowers' '*'      # plan -> test -> build -> debug -> verify
  Add-Skills 'anthropics/skills' 'frontend-design','webapp-testing','mcp-builder','skill-creator','web-artifacts-builder','canvas-design'
  Add-Skills 'trailofbits/skills' 'differential-review','sharp-edges','supply-chain-risk-auditor','semgrep','codeql','fp-check','variant-analysis'
  Add-Skills 'nextlevelbuilder/ui-ux-pro-max-skill' 'ui-ux-pro-max'
  Add-Skills 'alonw0/web-asset-generator' 'web-asset-generator'
  if ($Mobile) { Add-Skills 'expo/skills' '*' }
}

# Writes a file only if it does not already exist, so reruns never overwrite your edits.
function New-ProjectFile($path, $content) {
  $full = Join-Path (Get-Location).Path $path
  if (Test-Path -LiteralPath $full) { Write-Host "kept     $path"; return }
  New-Item -ItemType Directory -Force -Path (Split-Path $full) | Out-Null
  [IO.File]::WriteAllText($full, $content)
  Write-Host "created  $path"
}

New-ProjectFile 'AGENTS.md' @'
# Project rules (follow in every session)

## Project
- What it is / who uses it: <fill in>
- Stack: <fill in>
- Run: <command>   Test: <command>   Build: <command>

## Workflow
1. New feature: use the brainstorming skill, write a short spec in docs/specs/, then a plan. Wait for approval.
2. Build one small task at a time. Write the test first, then the code.
3. Never say "done" without running tests and showing the output.
4. Bug: find the root cause (systematic-debugging) before changing code.
5. Commit after each passing task. Never push or deploy without asking.

## Security (applies to every feature)
- Before coding, list who could misuse the feature and how to stop it. Put this in the spec.
- Deny by default: users can access only their own data. Write tests that prove others are refused.
- Rate limit login and other sensitive routes. Restrict CORS and file uploads. Use secure cookies and HTTPS.
- Never invent your own login or encryption; use the framework's proven library.
- After each feature that touches login, user data, payments or uploads, run the differential-review skill.

## Production standards
- Secrets only in environment variables. Keep .env.example current; never read or commit .env.
- Validate all input on the server. Check authorization on every protected route.
- Parameterized queries only. Hash passwords with argon2 or bcrypt.
- Handle errors, loading and empty states. Log errors without personal data.
- Database changes go through migrations.
- Before adding a dependency: confirm it exists, is maintained, and is needed. Commit the lockfile.
- Use Context7 for current library docs instead of memory.
- Keep code simple enough for the owner to explain line by line. Explain non-obvious decisions.
'@

New-ProjectFile 'opencode.json' @'
{
  "$schema": "https://opencode.ai/config.json",
  "permission": {
    "edit": "allow",
    "bash": {
      "*": "ask",
      "git status*": "allow",
      "git diff*": "allow",
      "git log*": "allow",
      "rm -rf *": "deny",
      "git push --force*": "deny"
    },
    "read": { "*": "allow", "*.env": "deny", "*.env.*": "deny", "*.env.example": "allow" },
    "external_directory": "ask"
  },
  "mcp": {
    "context7": { "type": "remote", "url": "https://mcp.context7.com/mcp", "enabled": true },
    "playwright": { "type": "local", "command": ["npx", "-y", "@playwright/mcp@0.0.88"], "enabled": true }
  }
}
'@

New-ProjectFile '.opencode/commands/ship.md' @'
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
'@

New-ProjectFile '.opencode/commands/security.md' @'
---
description: Full security check
---
Act as an attacker reviewing this project. Do not change code yet.
1. Check every route: missing login, access to another user's data, injection, XSS, CSRF, unsafe uploads.
2. Run the sharp-edges and supply-chain-risk-auditor skills, plus the dependency audit for this stack (npm audit, pip-audit or similar).
3. Search code and git history for passwords, keys and tokens.
4. Verify each finding with fp-check.
Report in plain language, worst first: the problem, what could happen, the fix. State what you could not check.
'@

New-ProjectFile '.gitignore' @'
node_modules/
.env
.env.*
!.env.example
dist/
build/
target/
__pycache__/
.venv/
*.log
'@

New-ProjectFile '.github/workflows/ci.yml' @'
name: CI
on: [push, pull_request]
jobs:
  secrets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: gitleaks/gitleaks-action@v2
        env: { GITHUB_TOKEN: "${{ secrets.GITHUB_TOKEN }}" }
  sast:
    runs-on: ubuntu-latest
    container: semgrep/semgrep
    steps:
      - uses: actions/checkout@v4
      - run: semgrep scan --config p/default --error
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      # Assumes each stack sits at the repo root. Adjust paths for frontend/ and backend/ folders.
      - if: hashFiles('package-lock.json') != ''
        run: npm ci && npm run build --if-present && npm test --if-present
      - if: hashFiles('requirements.txt') != ''
        run: pip install -r requirements.txt pytest && pytest
      - if: hashFiles('pom.xml') != ''
        run: mvn -B verify
'@

if (-not (Test-Path .git)) { git init | Out-Null; Write-Host 'git repo initialised' }
Write-Host "`nDone. Restart OpenCode, then ask: 'List your skills and MCP tools.'" -ForegroundColor Green
