---
title: "UI/UX Design Brief"
subtitle: "Smart Grievance Redressal and Complaint Management System"
---

## 1. Design Principles

The audience includes ordinary citizens who may not be technically confident, alongside officers and administrators who need an efficient working view. The design should therefore favour:

- **Clarity over decoration** — status and next action should always be obvious.
- **Trust** — a civic/government platform should look calm, official, and legible, not like a consumer app.
- **Consistency** — the same components (status badge, complaint card, table) are reused across all three role dashboards so the codebase and the learning curve both stay small.

## 2. Color Palette

| Role | Color | Hex (suggested) | Usage |
|------|-------|------------------|-------|
| Primary | Civic Blue | `#1B4D89` | Headers, primary buttons, links |
| Secondary | Teal | `#1D7A74` | Secondary actions, active nav item |
| Success | Green | `#2E8B57` | "Resolved" status |
| Warning | Amber | `#D98E04` | "Under Review" / "In Progress" status |
| Danger | Red | `#C0392B` | "Rejected" / "Escalated" status |
| Neutral background | Off-white | `#F5F7FA` | Page background |
| Neutral text | Charcoal | `#2B2F33` | Body text |

Status colors should be used consistently as small badges next to every complaint, in every role's view, so a citizen and an officer are always reading the same visual language.

## 3. Typography

- **Font family:** A system/web-safe font such as **Inter**, **Roboto**, or **Noto Sans** (good Devanagari/Odia glyph support is a plus if the UI is ever localized).
- **Scale:** H1 24–28px (page titles), H2 20px (section headers), Body 14–16px, Caption/meta 12px.
- Keep font weight differences (Regular/Medium/Semibold) doing the work of hierarchy — avoid introducing a second typeface.

## 4. Layout & Spacing

- 8px spacing grid (8/16/24/32px gaps) for consistent padding and margins across components.
- Max content width ~1200px on desktop, single-column stacking on mobile widths below 768px.
- Citizen and Officer dashboards: left sidebar navigation (Dashboard / My Complaints / New Complaint / Profile) collapsing to a bottom or hamburger nav on mobile.
- Admin dashboard: top summary cards row, followed by a filterable data table — standard admin-panel layout.

## 5. Core Components

| Component | Where used | Key states |
|-----------|------------|-----------|
| Status badge | Complaint cards, tables, detail page | Submitted / Under Review / In Progress / Resolved / Rejected / Escalated — each with its own color from Section 2 |
| Complaint card | Citizen dashboard list | Title, category, status badge, submitted date |
| Status timeline | Complaint detail page | Vertical/horizontal stepper showing the status history |
| Data table | Officer queue, Admin all-complaints view | Sortable columns, status filter chips |
| File upload control | New complaint form | Drag-and-drop or click-to-browse, shows file name + type/size validation message |
| Role-aware navbar | All pages | Shows only the links relevant to the logged-in role |
| Stat card | Admin analytics | Big number + label (e.g. "128 Pending") |
| Toast/snackbar | All forms | Success/error feedback after submit, status update, or escalation |

## 6. Navigation Map

- **Citizen:** Dashboard → My Complaints → New Complaint → Complaint Detail → Profile.
- **Officer:** Dashboard (department queue) → Complaint Detail (with update action) → Profile.
- **Admin:** Analytics → All Complaints → Escalations → Department/Category Management → Profile.

## 7. Accessibility & Responsiveness Notes

- Maintain at least 4.5:1 text contrast ratio against backgrounds (important given the status-color-coding is a primary communication channel).
- All status information should also be conveyed by a text label, not color alone, for colorblind users.
- Forms (especially "New Complaint") must be fully usable on a phone-width screen, since many citizens will access this via mobile browsers.

## 8. Icons & Copy Tone

### Icons
- Use one consistent icon set only — plain inline SVG line icons (simple, self-contained, no external icon library dependency).
- Never use emoji as icons anywhere in the UI (sidebars, navbars, buttons, avatars, file chips, etc.).
- Do not mix icon systems. If inline SVG is used for one screen, it is used for all screens.

### Copy Tone & Placeholder Data
- Screen headings must be unique and natural. Do not repeat a templated "X — Y" formula across screens. Each screen gets its own descriptive heading (e.g. "My Complaints", "New Complaint Form", "Update Complaint Status", "Admin Analytics").
- Placeholder and sample data (complaint titles, locations, descriptions) must be written the way a real citizen would actually type it — plain, slightly informal, sentence case, no em dashes.
  - Good: "Pothole on Main Road near bus stop, Sector 4"
  - Good: "Street light not working on Park Lane"
  - Avoid: "Pothole on Main Road — Sector 4" (templated, uses em dash, not how a citizen types)

### Avoiding AI-Generated Tells
- Do not repeat identical description text across screens. A citizen's complaint detail and an officer's view of the same complaint should have different, context-appropriate wording (citizen: "Large pothole near the bus stop. Vehicles swerve to avoid it." officer: "Citizen reports a large pothole near the bus stop.").
- Do not give different roles the same first name (e.g. citizen "Ramesh Kumar" and officer "Ramesh Verma" is too coincidental). Use distinct, realistic names.
- Avoid marketing/template language. No "Welcome back", no "Track your complaint, every step of the way", no "Register and track public complaints against government departments." Use plain bureaucratic copy.
- Do not make all data perfectly precise and uniform. Vary file sizes (840 KB, 2.4 MB, 610 KB), dates ("12 Dec", "10 Dec", not all "12 Dec 2026, 10:14 AM"), and complaint wording.
- Break perfect symmetry. Not every card needs identical padding (18px 22px). Not every screen needs the same 4-column stat grid. Real UIs have slight asymmetry.
- No meta commentary in visible UI. No "per owner direction", no "End of wireframes" footers, no dev notes rendered on screen.
- No unnecessary spaces in visible text (double spaces, spaces before punctuation, etc.).

These rules apply to the wireframes (design/wireframes.html) and must be carried forward unchanged into the React frontend build (Stage 1 Step 4).
