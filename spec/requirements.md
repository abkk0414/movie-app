# Requirements

## User stories

### US-1: Save a title from a card
**As a** tMovies visitor
**I want to** save a movie or show to my watchlist directly from any card I see while browsing
**So that** I don't lose track of titles I want to come back to.

**Acceptance criteria:**
- Every movie/TV card on Home, Catalog, and search results shows a bookmark icon.
- Clicking the icon toggles the saved state without navigating away from the current page.
- The icon's appearance clearly reflects state: hollow bookmark = not saved, filled bookmark = saved.
- Clicking on an already-saved card's bookmark removes it from the watchlist.
- Refreshing the page preserves the saved state.

### US-2: Save a title from the detail page
**As a** user reading about a specific title
**I want** a clear "Add to Watchlist" button on the detail page
**So that** I can save it without going back to a card.

**Acceptance criteria:**
- The Detail page for both movies and TV shows displays a button near the overview text.
- Button label reads "Add to Watchlist" when unsaved, "Remove from Watchlist" when saved.
- Clicking toggles the state and updates the label immediately.
- The state is consistent with the card's bookmark icon elsewhere in the app.

### US-3: View my watchlist
**As a** user who has saved titles
**I want to** see all my saved titles in one place
**So that** I can pick what to watch next.

**Acceptance criteria:**
- A "Watchlist" link in the header navigates to `/watchlist`.
- The page shows saved titles as a grid of cards (same card style used elsewhere).
- Most recently saved titles appear first.
- Clicking a card goes to its detail page, same as anywhere else in the app.
- When the watchlist is empty, a friendly empty state appears (e.g., "Your watchlist is empty — browse and tap the bookmark to save something").

### US-4: Remove a title from the watchlist
**As a** user whose taste has changed
**I want to** remove titles from my watchlist easily
**So that** the list stays relevant.

**Acceptance criteria:**
- Removal works from three places: the card bookmark icon, the detail page button, and directly from the `/watchlist` grid.
- Removal takes effect immediately with no confirmation dialog (v1 keeps it snappy; undo is a future consideration).
- The removed item disappears from the `/watchlist` page without a page reload.

## Non-functional requirements

- **Performance:** toggle actions feel instant (<100ms perceived). No noticeable impact on page load.
- **Persistence:** the list survives browser refresh and restarts. It persists until the user clears site data.
- **Offline:** once the app has loaded, saving and viewing the watchlist work without a network connection (TMDB data for already-saved items is cached in the watchlist entry itself, so the watchlist page renders offline).
- **Cross-tab:** if the user has two tabs open, saving in one updates the other on its next render (acceptable — real-time sync is not required).

## Out of scope (v1)

Each item below lists what would trigger revisiting it.

- **Cross-device sync** — revisit if we add user accounts.
- **Sharing watchlists** — revisit if we see users asking to share or copy links out of the app.
- **Recommendations based on watchlist** — revisit after we have usage data showing the watchlist is actively used.
- **Sorting, filtering, folders** — revisit if watchlists routinely exceed ~30 items.
- **Undo on remove** — revisit if we see accidental-remove complaints.
- **Export / import** — revisit if users ask to migrate between browsers.
- **Notifications** (e.g., "Your saved movie is now streaming") — separate, larger feature; out of scope entirely for v1.
