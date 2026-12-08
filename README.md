# Ananya — Boutique & Jewellery Studio

One-page site for **Ananya Boutique & Jewellery Studio**, Shop No 3, Indraprastham
Apartments, ALEAP Circle, Pragathi Nagar, Hyderabad 500090.
Plain HTML, CSS and JavaScript. No build step, no framework, no trackers, no cookies.

**Live:** https://anilkumarvoleti.github.io/ananya-boutique/
**First version:** https://anilkumarvoleti.github.io/ananya-boutique/v1/

## Files

    index.html              the page
    assets/css/style.css    all styling
    assets/js/main.js       lookbook data, rail engine, petals, filters, lightbox, WhatsApp
    img/                    16 product shots + 3 category images + logo + share card
    VERSIONS.md             what v1 and v2 are, how to revert, how to take it down
    v1/                     the first published version (kept for comparison)

Open `index.html` directly, or serve it:

    cd ~/Desktop/ananya-boutique
    python3 -m http.server 8123     # http://127.0.0.1:8123

## Design

- **Brand mark**: the gold emblem lifted from the business card, keyed off the black
  background into a transparent PNG (`img/logo.png`), reused in the opening screen,
  the nav, the hero and the footer.
- **Type**: Marcellus (display), Italianno (the "wear ananya" script), Jost (text).
- **Palette**: warm near-black, antique gold, ivory — the four values live at the top
  of `style.css`.

## Photography

Every product photo was moved onto **one consistent studio backdrop**:

1. the subject was cut out with macOS Vision (`VNGenerateForegroundInstanceMaskRequest`),
2. the alpha was tightened to drop the wall shadow that left a grey halo,
3. the subject was composited on a shared warm-black gradient with a soft contact
   shadow, at a uniform 3:4 crop (820 x 1093).

So the pieces finally look like one catalogue instead of nine different rooms.
The three category images in "What we make" are licensed stock (Pexels / Unsplash,
free for commercial use) because the studio has no hair-accessory or saree photos yet.

## The lookbook

A single horizontal stream that never ends: the track holds the pieces twice, and the
scroll wraps by exactly one set width, so the last piece is followed by the first with
no visible seam. It drifts on its own (~22 px/s), pauses on hover, and can be dragged,
nudged with the arrows, or filtered. Tapping a piece opens the full view.

Products are data, at the top of `main.js`:

    { n: 'Wine satin puff-sleeve gown', t: 'Gown', c: 'gowns', i: 'wine-satin-gown.jpg' }

`n` name, `t` the small type label, `c` the filter (gowns / kids / blouses), `i` the file.
Add a piece by dropping the photo in `img/` and adding one line.

## WhatsApp

Every button opens `wa.me/917386049779` (+91 73860 49779) with the message already
typed. The generic message is one constant in `main.js`:

    const GENERIC = 'Hi Ananya! I found your website ...';

The three category cards and each piece in the lookbook send a more specific message
(`data-wa-msg` on the card, and the lightbox builds one from the product name), so a
reply can be answered without asking "which one?". To change the number, edit
`WA_NUMBER` at the top of `main.js`.

## Editing

- **Swap a photo**: same filename in `img/`, nothing else to change.
- **Text**: plain text in `index.html`.
- **Colours / type**: the custom properties at the top of `style.css`.
- **New piece**: one line in the `ITEMS` array in `main.js`.

## Publishing

The site is a plain folder, so any static host works:

    # GitHub Pages (what is live now)
    git add -A && git commit -m "update" && git push

    # Netlify: drag the folder onto https://app.netlify.com/drop
    # Vercel:  npx vercel deploy --prod

Google Fonts and the Google Maps embed load from Google; everything else is local.
