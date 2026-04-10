# Project Context

## What This Repo Is

This repository is a research-backed presentation app about a Nepal agri-market platform concept: a B2B farmer/cooperative-to-wholesaler marketplace intended to reduce middleman-driven price distortion, improve price transparency, and support logistics, grading, and trade execution.

The current implementation is not yet a transactional marketplace product. It is primarily a static React site that packages market research, funding guidance, policy context, and a phased roadmap into a navigable web experience.

## Core Purpose

The business idea presented across the repo is:

- Start with a narrow pilot corridor in Nepal.
- Aggregate supply through cooperatives / producer groups rather than individual farmers.
- Focus on high-value crops where price opacity and spoilage create clear pain.
- Build a managed marketplace, not just a listing board.
- Treat logistics, grading, storage coordination, evidence capture, and dispute handling as part of the product.

## Current Repo Shape

- `client/`: React frontend built with Vite.
- `server/`: Minimal Express server used to serve the built frontend.
- `shared/`: Small shared constants module.
- `dist/`: Built output.
- `claude_research.md`: Long-form written research report.
- `gemini_research.html`: Separate static visual research artifact.
- `patches/`: Local package patch for `wouter`.

## Frontend Summary

The frontend is a content-heavy static site with page routing via `wouter`.

Primary pages:

- `client/src/pages/Home.tsx`
  Main synthesis page. Contains the densest project narrative and most of the research-backed product framing. Large in-file datasets drive the UI.
- `client/src/pages/Initiatives.tsx`
  Government programs, private initiatives, and agri-tech landscape.
- `client/src/pages/Funding.tsx`
  Grants, multilateral programs, and impact investor summary.
- `client/src/pages/Roadmap.tsx`
  4-phase implementation plan from pilot to scale.
- `client/src/pages/NotFound.tsx`
  Fallback route page.

Supporting app files:

- `client/src/App.tsx`
  Registers routes, theme provider, error boundary, and toaster.
- `client/src/main.tsx`
  Frontend entrypoint.
- `client/src/index.css`
  Tailwind v4-style theme setup, typography choices, and base layout primitives.

## Backend Summary

`server/index.ts` is intentionally thin:

- serves static files from `dist/public`
- returns `index.html` for all routes
- listens on `PORT` or `3000`

There is no real API, persistence layer, auth flow, or domain backend yet.

## Research Assets

### `claude_research.md`

This is the strongest source-of-truth research artifact in the repo. It frames:

- Nepal agriculture’s economic importance
- middlemen and price-exploitation dynamics
- post-harvest loss
- logistics and cold-chain constraints
- internet, smartphone, and payment readiness
- policy alignment with ADS / Digital Nepal / startup policy
- grant and investor landscape
- risks, mitigation, and strategic recommendations

This document reads like the underlying strategic memo behind the product concept.

### `gemini_research.html`

This is a separate static visualization / storytelling artifact. It presents:

- sector significance
- middleman markup mechanics
- a simplified direct-trade solution model
- funding attractiveness

It is complementary, but not integrated into the React app.

## Important Architectural Reality

The repo currently mixes three layers in one place:

1. Research source material
2. Product strategy / business logic
3. Marketing-style presentation UI

That is fine for an exploratory phase, but it means many important facts live inside page components as hardcoded arrays rather than in structured content files or a data model.

## Notable Files With Reuse Potential

- `client/src/components/Map.tsx`
  Generic Google Maps integration component. Present, but not wired into the current pages.
- `client/src/components/ManusDialog.tsx`
  Generic login dialog UI. Present, but not used by the current research pages.
- `client/src/const.ts`
  Contains OAuth/login URL generation logic that also appears unused in the current app.

These suggest the repo may have originated from, or been scaffolded with, a broader app template before being adapted into the current research site.

## Current Technical Stack

- React 19
- TypeScript
- Vite 7
- Express 4
- Tailwind CSS 4
- Radix UI components
- `wouter` for routing
- `framer-motion`, `recharts`, and other UI libraries available, though not central to the current build

## Scripts

From `package.json`:

- `pnpm dev`: run Vite dev server
- `pnpm build`: build frontend and bundle Express server into `dist/`
- `pnpm start`: serve production build
- `pnpm check`: TypeScript type-check
- `pnpm format`: run Prettier

## Current State Assessment

What exists now:

- a polished static research/presentation website
- a long-form research brief
- a second research visualization artifact
- minimal production serving setup

What does not exist yet:

- database
- actual marketplace workflows
- buyer/seller onboarding
- trade/order lifecycle
- logistics engine
- grading/acceptance/rejection flows
- payment integration
- analytics backend
- tests

## Immediate Risks / Inconsistencies

- `client/src/App.tsx` uses `path={"\\"}` for the home route. That is likely wrong for `wouter` and should almost certainly be `"/"`.
- A lot of core research data is embedded directly inside `Home.tsx`, making updates harder and increasing drift risk.
- There are multiple partially overlapping sources of truth: `claude_research.md`, `gemini_research.html`, and hardcoded page content.
- Some scaffolding suggests future auth/map/platform features, but those are not connected to the current product experience.
- There is no test suite or validation layer around the research-driven content.

## Best Mental Model For Future Work

Treat the repo as a strategy prototype, not an application MVP.

If development continues, the next clean split should be:

1. `research/` or `docs/` for source research
2. structured content/data files for page content
3. actual product modules for marketplace operations

## Recommended Next Steps

High-value cleanup:

- fix the home route in `client/src/App.tsx`
- move hardcoded research datasets out of page components
- decide which artifact is canonical: markdown report, app content, or both
- add a short README that explains how this repo differs from a real marketplace MVP

If the goal becomes product development:

- define the pilot corridor and commodity scope
- design the real transaction workflow
- model seller groups, buyers, lots, bids/orders, acceptance, and dispute records
- build the smallest operational MVP around one verified trade loop

## Working Assumption Going Forward

Unless explicitly changed, the most accurate interpretation of this repository is:

"A research-driven concept site for a Nepal agri-marketplace startup, with early product thinking embedded in the content, but without operational marketplace software implemented yet."
