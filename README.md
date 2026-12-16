
# Neighbourly Events

Neighbourly is a community events board. Browse, search, and filter upcoming events, view event details, and RSVP. 

## Initial Lighthouse Scores
- Performance: 89
- Accessibility: 56
- Best Practices: 73
- SEO: 82

## Final Lighthouse Scores
- Performance: 98
- Accessibility: 97
- Best Practices: 77
- SEO: 91

## Features Added

- Event details dialog: Lets members view more information about an event without leaving the event list, helping them decide whether to attend.

- Bookmarks: Lets members save events and revisit them later in the same browser. This feature demonstrates storing and retrieving preferences with localStorage, without requiring an account.

### Reason
- Master Detail navigation is a common UI pattern to display additional information
- Bookmark is to showcase local storage storage and retrieval

### Limitations

Bookmarks are stored in the browser’s local storage. They are only available in that browser and are not synced across devices.


### Decision Log

1. **Use a native `<dialog>` for event details**
   - **Options considered:** A native dialog element or a custom modal built from a `<div>`.
   - **Decision:** Use `<dialog>` because it provides built-in modal behavior and keyboard support with less custom code.

2. **Store extra event information separately**
   - **Options considered:** Add every detail to `events.json` or keep dialog-only information in `eventsDetails.json`.
   - **Decision:** Use a separate file linked by event ID to keep the event list data concise while allowing the dialog to show more information.

3. **Save bookmarks in browser `localStorage`**
   - **Options considered:** Keep bookmarks only until the page closes, or save them on a server.
   - **Decision:** Use `localStorage` because it preserves bookmarks in the same browser without requiring accounts or a backend.

4. **Use a button with bookmark state**
   - **Options considered:** Use a clickable image or a button that updates its icon and `aria-pressed` state.
   - **Decision:** Use a button so it is keyboard-accessible and communicates whether the event is bookmarked.

### Challenges & Solutions

- **Keeping bookmark icons in sync with saved bookmarks:** I used event IDs to identify the bookmark to add or remove, and checked saved bookmark data when rendering event cards.
- **Connecting extra details to the correct event:** I used matching IDs in `events.json` and `eventsDetails.json` so the dialog can find the supplemental information for the selected event.
- **Making the site usable on small screens:** I adjusted the layout for 320px-wide screens and ensured interactive controls have tap targets of at least 44 × 44px.

## Constraints Implemented - Mobile Rendering

The site supports screens as narrow as 320px without clipped content or horizontal scrolling. Interactive controls have a minimum tap-target size of 44 × 44px.
