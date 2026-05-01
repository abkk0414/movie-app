# Watchlist feature — spec

A small, client-only feature that lets users save movies and TV shows to a personal watchlist and come back to them later.

## In one paragraph

Users tap a bookmark icon on any movie or TV card (or on the detail page) to save a title to their watchlist. A new `/watchlist` page shows everything they've saved as a browseable grid. The list is stored in the browser's local storage — no login, no backend, no cost. If the user clears their browser data, the list goes with it. Cross-device sync is explicitly out of scope for v1 and is addressed in future considerations.

## How to use this spec

Read the four files below in order. Then build by following `milestones.md` — each milestone is independently testable in the browser, so you can verify progress as you go without needing to finish the whole feature first.

| File | What's in it |
|---|---|
| [requirements.md](./requirements.md) | User stories, acceptance criteria, explicit non-goals |
| [design.md](./design.md) | User flows, UI changes per screen, data model |
| [tech-stack.md](./tech-stack.md) | Libraries and patterns (all already in the repo), file-by-file changes |
| [milestones.md](./milestones.md) | Four testable increments with "how to test" checklists |

## Key decisions (locked in)

- **Persistence:** browser local storage only. No accounts, no server.
- **Scope:** movies *and* TV shows use the same watchlist.
- **UI entry points:** MovieCard hover icon + Detail page CTA + Header nav link.
- **No new dependencies.** Everything needed is already in `package.json`.

## What is explicitly *not* in v1

- Cross-device sync (would require accounts + backend — see `requirements.md` → Out of scope).
- Sharing a watchlist with someone else.
- Recommendations based on what's been saved.
- Sorting, filtering, or folders inside the watchlist.
- Export / import.

If any of these become priorities later, they go into a v2 spec — not bolted onto v1.
