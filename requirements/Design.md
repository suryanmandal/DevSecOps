# ChargeOps Visual Design Requirements

## Product feel

Design a calm, readable operations dashboard for people coordinating maintenance work. Prioritize status clarity and fast scanning over decoration. Use responsive layouts that work on phones used by field technicians and larger dispatcher screens.

## 1. Colour and theme

Use a light theme first, with semantic color tokens so a dark theme can be added later. Suggested starting palette:

| Token | Color | Use |
| --- | --- | --- |
| Brand navy | `#12304A` | Navigation, headings, primary brand elements |
| Action teal | `#087E8B` | Primary actions and selected states |
| Canvas | `#F5F7FA` | Page background |
| Surface | `#FFFFFF` | Cards, dialogs, and tables |
| Text | `#17212B` | Main text |
| Muted text | `#526273` | Secondary text; verify contrast |
| Success | `#247A4B` | Available/resolved states, paired with a label/icon |
| Warning | `#9A5B00` | Attention needed, paired with a label/icon |
| Critical | `#B42318` | Offline/urgent states, paired with a label/icon |
| Border | `#D5DDE5` | Dividers and control outlines |

Status must never be communicated by color alone. Use text labels and accessible icons; check text and control contrast against WCAG AA targets.

## 2. Fonts

Use a readable sans-serif stack such as `Inter, system-ui, -apple-system, Segoe UI, sans-serif`. Keep the interface usable if an optional web font fails to load. Do not require remote font services for core rendering.

## 3. Typography

- Page title: 28–32 px, semibold.
- Section title: 20–24 px, semibold.
- Card/table heading: 14–16 px, semibold.
- Body and form labels: 14–16 px, regular/medium.
- Helper text and timestamps: 12–14 px, with sufficient contrast.
- Use consistent spacing, clear focus indicators, keyboard navigation, descriptive form errors, and touch targets suitable for mobile use.

## Layout guidance

- Dashboard: summary cards, current availability, and open incidents; avoid charts without meaningful data.
- Inventory: searchable/filterable tables on desktop and readable cards on narrow screens.
- Incident detail: visible status, assignee, severity, timeline, and next allowed action.
- Always design loading, empty, error, and success states. Mark demo/simulated status data plainly.
