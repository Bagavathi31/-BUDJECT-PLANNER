# Budget Planner
Web Development Project (handbook brief 06)

## Live Demo
- Netlify: add link
- Vercel: add link

## Team
| Name | Register no. | Work |
|---|---|---|
| | | |

## Problem Statement
Students and first-time earners often learn they overspent only at month end. This app plans the money first, then tracks spending against the plan.

## Features
- Monthly budgets, month navigation, copy last month's plan
- Optional automatic split (50/30/20 at the default 20% savings)
- Envelopes with amount or percent, category, notes, priority
- Spending records, Safe / Close to limit / Exceeded states
- Carry-over per envelope
- Summary, safe daily spend, planned vs spent chart, history

## Tech Stack
HTML5, CSS3 (Grid, Flexbox, custom properties), JavaScript ES modules, localStorage. No libraries.

## Folder Structure
    index.html
    css/     style.css, responsive.css
    js/      app.js, budget.js, storage.js, ui.js
    assets/  icons, images, fonts
    data/    seed.json
    docs/    proposal.md

## How to Run
Open the folder in VS Code, install Live Server, right-click index.html and choose "Open with Live Server". Double-clicking the file will not work because ES modules need a server.

## Screenshots
Add to assets/images and link here.

## Design Notes
- `spent` is calculated from the spend list, not stored, so the two cannot disagree.
- Amounts are stored; percentages are only for input and display.
- Remaining = planned + carried over - spent.
- Safe daily spend = money left outside Savings ÷ days left.

## API Used
None.

## Known Limitations
Data stays in one browser. Carry-over looks at the previous calendar month only when that month exists.

## AI Tool Usage Declaration
Claude (Anthropic) generated the initial code and documents. Add here what you changed or wrote yourself.
