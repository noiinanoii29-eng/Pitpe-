# PITPE — Underground Music Index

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


## Visual update
- PITPE branding no longer includes the registered symbol.
- Homepage uses a dark navy / electric-blue visual theme.
- No decorative people or stock-photo sections are used; image areas are reserved for artist profile images.
