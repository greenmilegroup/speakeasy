# What the listings should say

The venue's details live in five places: this site, Google Business Profile,
OpenTable, Eventbrite, and the social accounts. Only the site is under version
control, where a wrong hour shows up in a diff and a build guard catches it.
The other four are forms somebody typed into once, and nothing tells you when
one of them goes stale.

Two have gone wrong this way before. Google carried a happy hour starting at
**4 a.m.**, and the private events page named the **Shaw Centre** for nearly two
years after it was renamed. Both were found by eye, months late. **Both are
fixed** — they are here as a record of how the drift happens, not as open items.

This file is the thing to check them against. Work down it when anything
changes, and when nothing has, once a quarter. Put the date in **Last checked**
at the foot of this file when you do, so the next person knows whether anything
below is still true.

## The details

| | |
| --- | --- |
| Name | **Speakeasy Ottawa** |
| Address | 55 York Street, Ottawa, ON K1N 9B7 |
| Phone | 613-241-6221 |
| Email | info@speakeasyottawa.com |
| Site | https://speakeasyottawa.com |
| Price range | $$ |
| Cuisine | Tapas · International · Cocktail Bar |
| Instagram | https://www.instagram.com/speakeasy_ottawa/ |
| Facebook | https://www.facebook.com/speakeasyottawa |

**Opening hours** — winter, from 25 November 2026 (Wednesday now closed)

| | |
| --- | --- |
| Sunday | **Closed** to walk-ins — ticketed concerts only |
| Monday – Wednesday | **Closed** to walk-ins — private events only |
| Thursday | 5 PM – 11 PM |
| Friday – Saturday | 4 PM – 1 AM |

Sunday through Wednesday are listed as **closed** on every listing. The room
does open those days for a booked show or a private event, but not to anyone
turning up without a ticket, and a listing has no way to say "sometimes".

**Holiday closures** — **Friday 25 December, closed.** A Friday is normally a
service night, so this has to be set as a *special hours* exception on each
listing, not left to the weekly pattern. On the site it lives in
`CLOSED_DATES` in `js/hours.js`, which is what stops the badge reading "Open
now" that day.

**Happy hour** — from doors until 6 PM, and 10 PM to close: Thursday from
5 PM, Friday and Saturday from 4 PM.

**The Speakeasy Table** (prix fixe) — $49, Thursday, all evening.

**Nearby landmarks**, if a description mentions them: **Rogers Centre Ottawa**
(renamed from the Shaw Centre in October 2024) and the Rideau Centre.

## Where these come from

Opening hours are written once, in **`js/hours.js`**. `tools/check-hours.mjs`
fails the build if any hand-written sentence on the site stops agreeing with
that schedule, which is why the site cannot drift from itself.

**It cannot guard this file.** If the schedule ever changes, change
`js/hours.js`, then change the table above by hand, then work down the list
below. Nothing will remind you.

Everything else above is in the page markup and the JSON-LD the build emits;
`dist/index.html` carries the `Restaurant` schema with the address, phone,
hours and rating in one place.

## The listings to check

**Google Business Profile** — business.google.com, or search the venue's own
name while signed in. The one that matters most: it is what people see before
they ever reach the site.

- Name, address, phone
- Opening hours, and **Closed on Mondays**
- **Special hours** → 25 December, closed (Google asks before each holiday; it is easy to click past)
- More hours → Happy hour (the 4 a.m. was here; fixed, but worth a glance)
- The description, for the old venue name or the Shaw Centre
- Photos and menu link

**OpenTable** — https://www.opentable.com/r/speakeasy-tapas-lounge-ottawa

**Eventbrite** — https://www.eventbrite.ca/o/speakeasy-tapas-lounge-57744410063

**Instagram and Facebook** — bio link, hours if listed, the name itself.

## Known to be wrong

Nothing here needs fixing at Google: the happy hour that read 4 a.m. was
corrected in October, and so was the Shaw Centre line on the site.

- **OpenTable and Eventbrite still carry the retired name**, *Speakeasy Tapas
  Lounge*, in their page titles and in their URLs. Both URLs above are the ones
  the site links to, so they cannot simply be abandoned: renaming on those
  platforms may change the address, and `_redirects`, `js/site.js` and
  `js/events.js` point at them. Change the site's links in the same pass.

## The one that flows the other way

The rating on the home page — **4.5 from 368 reviews** — is copied *from*
Google, not published to it. When it drifts far enough to look wrong, update it
in the markup; `tools/add-schema.mjs` reads it from the visible page and puts it
in the schema, so the two cannot disagree.

## Last checked

| Listing | Date | By |
| --- | --- | --- |
| Google Business Profile | 2026-11 | owner — happy hour confirmed correct |
| OpenTable | — | |
| Eventbrite | — | |
| Instagram / Facebook | — | |
