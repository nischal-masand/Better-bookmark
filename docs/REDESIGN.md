# The redesign: where it stands

The maintainer wants a new look for the library, one that feels like old archives, libraries and card indexes, in the spirit of the sites on awwwards.com and onepagelove.com: 3D card carousels, arcs of cards, a tunnel of cards, coloured folder-tab dividers. Nothing from the redesign is in the app yet. It exists as clickable prototype pages, decided round by round.

## Where the prototypes are

On the `ui-experiments` branch, in `experiments/`. Each is a single HTML file with made-up sample bookmarks; open it in a browser. `experiments/README.md` lists them. The originals are private pages on the maintainer's personal claude.ai account and do not open from any other account, so treat the copies on the branch, and this file, as the record.

| File                             | Round | What it shows                                                                    |
| -------------------------------- | ----- | -------------------------------------------------------------------------------- |
| `01-bookmark-directions.html`    | 1     | Card Catalog, Night Archive (Fan and Tunnel), Rolodex, plus small "touches"      |
| `02-bookmark-directions-ii.html` | 2     | Contact Sheet, The Register, The Stacks, Salon Wall                              |
| `03-night-archive-layouts.html`  | 3, 4  | Night Archive in six layouts: Wall, Rows, Timeline, Map, Fan, Tunnel; Tile style |

## Decided

- **Night Archive: keep.** Dark, poster-style cards on a near-black stage with one warm amber accent. Both the **Fan** (an arc of cards you swing through) and the **Tunnel** (a spiral you scroll back through time) stay.
- **Card Catalog is the chosen home screen.** Top-level folders are drawers, subfolders are coloured tabbed dividers, bookmarks are index cards. The maintainer marked it "maybe" in round one, then chose it after rejecting all of round two, so **confirm the details with them before building it.**
- **The home screen must be visual, pictures first, not a list.** This is why all of round two was rejected.
- **Day and night:** the paper Card Catalog look by day, the Night Archive look by night.
- **Touches kept:** a card flips over to show notes and tags; pictures "develop" like a Polaroid while the page is fetched; card edges in the site's colour; a favourite paperclip or flag; a daily "pick a card" for rediscovering old bookmarks.
- **Dropped:** Rolodex, and all four round-two designs. The Register (a library accession ledger) was called "an interesting direction", so its ideas may be borrowed, but not as the home layout.
- **Maybe:** rubber stamps such as MISSING or WITHDRAWN on dead or removed links.

## Night Archive layouts (rounds three and four)

The maintainer asked for a Night Archive layout that balances fun, browsing and finding a link, denser than the Fan, with a switcher for the more playful layouts.

- **Wall is the favourite:** a grid of cards that rolls gently like a drum, newest first.
- Round four asked for, and the prototype now has: bigger Wall cards (about 6 across at size M, 4 at L); a warp-speed stretch and fade at the top and bottom edges while scrolling (reference: labs.griflan.com/projects/fountain); a second card style, **Tile**, after the labs.griflan.com landing page (landscape mosaic, square corners, a scrolling title); springy, slightly lagging motion when cards move in Timeline, Fan and Tunnel (reference: the card stack on mailerbot.com); 1.5× larger cards in Timeline, Fan and Tunnel.
- **Still open:** which layouts stay in the switcher; whether the Night Archive becomes the home screen or sits behind a Browse button with the Card Catalog as home; whether Tile or the poster style is the default card. The maintainer had not given round-four feedback when work paused.

## Building it

- Keep the existing app working while the redesign is built. It replaces the look, not the features: search, hide and delete, the extension's write-back, tags, notes and selection all stay.
- The prototypes use invented sample data. In the app, pictures come from the cached thumbnails, colours from the accent the server already pulls out of each thumbnail and icon (`dominantColor` in `server/src/lib/color.ts`), and folders from Chrome's tree.
- Check the prototype in a browser with the maintainer before turning it into app code. They decide by clicking, not by reading descriptions.
