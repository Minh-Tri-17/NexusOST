# NexusOST Workspace Rules

## Monochrome (Mono Mode) UI & Color Hierarchy

When designing or refactoring a monochrome / single-accent theme (`mono` mode):

- **Anchor, do not flatten**: "Mono" means harmonizing the UI *around* the primary color (neutral surfaces, warm/cool greys, tonal shades near the anchor) — NOT painting the entire interface in one flat color.
- **Preserve functional semantic distinction**: Components that rely on color to tell peer states/labels apart (e.g., pipeline/workflow statuses, category tags, match-score badges, validation alerts) MUST keep clear, distinct, high-contrast semantic colors consistent across Light and Dark modes (matching multi-color semantics where needed so users can scan states instantly).
- **Maintain clear visual hierarchy**:
  - Distinguish **primary vs. secondary content** and **same-level peers** (e.g., summary cards, chart series, org-tree branches) through deliberate tonal/value/hue separation around the anchor color rather than identical fills.
  - Cap action button families cleanly (prefer at most **3 button roles**: **Primary**, **Neutral Utility**, and **Destructive**) so forward actions, secondary controls (Search/Reset), and dangerous actions (Delete) are immediately distinguishable.
- **Avoid Dark Mode "pastel mud"**: Do not blindly lighten dark red-brown/burgundy anchors (which drift into dusty pink and collide with Danger tones). Keep dark surfaces clean and neutral-warm/cool, use solid mid-deep brand fills or shifted warm/neutral accent highlights for readability, mirror Light Mode's tonal separation across summary cards/icons, and avoid `!important` overrides that flatten per-card icon/sub-label colors.
