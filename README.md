# PITPE® — Underground Music Index

A responsive React + Vite starter for a worldwide underground rap / hip-hop directory.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in the `pitpe` folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Admin demo

- Click **ADMIN** in the header.
- Demo password: `pitpe-change-me`
- Change it using **CHANGE PASSWORD** after login.

## Included

- Artist directory with search
- Artist detail pages
- Track links
- Most-played chart that ranks tracks with numeric stream counts
- Admin add/edit/delete artist interface
- Responsive dark editorial design

## Important limitations before publishing

This is a front-end prototype. Data is saved in the current browser's `localStorage`; it does not sync between devices. The demo password is not secure and must not be used for a public production admin account. Before publishing, connect a real backend (for example Supabase) with server-side authentication, database storage, image uploads and authorization rules.

Spotify's Web API does not provide exact public lifetime stream counts as a normal track field. It has offered popularity scores, which are not stream counts; API availability and fields can change. Therefore PITPE does not invent stream totals. Add verified figures manually with a source, or integrate a licensed analytics provider. Track links currently open Spotify search results.

## Replace artist images

The starter uses remote image URLs as temporary visual placeholders. Replace them with images you own or have permission to use.


## PITPE 100-artist directory update
This version seeds 100 unique artist profile entries, each with five Spotify discovery links.
Important: the five rows are search shortcuts, not verified song titles or a ranked top-five list. Confirm each title before publishing.
Profile images are generated initials placeholders, not official artist photographs. Replace them with licensed/official images before public launch.
Country, genre, and short bio fields are starter metadata and should be reviewed for accuracy.


## Top-track research update (Dec 2026)
Eight artist profiles currently contain five track titles each, based on the Spotify lifetime-stream ranking snapshots surfaced by Kworb: Playboi Carti, Lil Uzi Vert, Thaiboy Digital, Bladee, Yung Lean, Rico Nasty, Trippie Redd, and Ecco2k. The rankings include featured appearances where those are among the artist's most-streamed credits. Each title links to Spotify and YouTube search results (not guaranteed direct track URLs). The other 92 profiles are explicitly marked TOP 5 PENDING VERIFICATION and have search shortcuts only; no song titles have been invented. Rankings can change over time.


## Artist photos (first 50 profiles)
The first 50 starter profiles now attempt to load a matching artist thumbnail from the Wikipedia REST page-summary API when the site is online. If a page has no thumbnail, the request fails, or the browser is offline, the existing PITPE initials/avatar fallback remains visible. The remaining 50 profiles keep their existing fallback images. This is a live lookup, not 50 image files bundled in the ZIP; review each match before publishing, because Wikipedia page matching can be ambiguous for some stage names. Image rights and attribution should be checked for each image before public/commercial use.
