# Mesh.ai goal check-in prototype

Working React + TypeScript (Vite) prototype of the goal check-in flow from the Figma file
"Mesh.ai Goal checkin" (section node 40:26175, screens 01–09).

Live prototype: https://claude.ai/artifact/G4L4kP7YmRV8PNw43cvfgx

## Run

    npm install
    npm run dev      # local dev server
    npm run build    # single self-contained dist/index.html

## Flow

1. **Goals page** (screens 01, 02, 07): intent header, filter chips, collapsible Distribution chart
   with hover tooltip, collapsible Metrics (cards filter the table), searchable goals table.
2. **Intent menu** (03, 04): "Goals: I want to…" dropdown grouped by Manage / Create / Update / Analyze.
3. **Bulk check-in** (05, 06): pick "I want to check in on my goals". Edit status, progress and
   comments per goal; the footer counts changed rows ("2/12 Check-ins completed") and Save is enabled
   once something changed and every progress value is valid. Save records the check-ins and returns
   to the goals page with a confirmation.
4. **Goal drawer** (08, 09): click a goal row (or "Last Check-in" in bulk mode). Check-in card with
   achieved value, status, draggable/keyboard slider, comment with Praise toggle; History chart and
   feed update after Check-in. Side tabs jump to Details, Parent/Child alignment and Initiatives.

5. **Mesh Maven (AI goal generation)**: in the goal drawer, click the goal name. The drawer widens,
   the details dim, and the Mesh Maven panel suggests key-result parameters (title, start → target,
   unit, metric, period, parent, owner). Browse 3 suggestions with the arrows, "Try Again" for a new
   set, "Customize result" to edit fields, rate the response, then "Use These Parameters" to update
   the goal or "Cancel" (or Esc) to close. Suggestions are mocked in `src/MavenPanel.tsx`; swap
   `suggestionsFor()` for a real AI call.

## Known gaps vs. Figma

- Figma assets cannot be downloaded from the build environment. The logo, Ask Maven and profile images are 1x renders of the Figma nodes (src/assets); other icons are SVG look-alikes and goal avatars are initials.
  SVG look-alikes, avatars are initials and the logo/mascot are stand-ins. Swap in the real assets.
- SF Pro is used when installed, falling back to the system UI font.
- Data is in-memory mock data (`src/data.ts`); nothing persists across reloads.
