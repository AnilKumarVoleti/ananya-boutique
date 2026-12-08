# Ananya Boutique & Jewellery Studio — website

Single-page site for **Ananya Boutique & Jewellery Studio**, Pragathi Nagar, Hyderabad.
Plain HTML/CSS/JS. No build step, no framework, no tracking, no cookies.

## Files

    index.html              the whole page
    assets/css/style.css    all styling
    assets/js/main.js       preloader, petal animation, filters, lightbox, WhatsApp links
    img/                    product photos (resized for web, max 1200px, ~60-200 KB each)

Open `index.html` in a browser, or serve the folder:

    cd ~/Desktop/ananya-boutique
    python3 -m http.server 8123
    # http://127.0.0.1:8123

## What moves

- Preloader: the gold drop draws itself, then the page fades in.
- Hero: hand-drawn-style flower petals fall and sway (canvas, ~30 petals, gold dust),
  silk light streaks drift along curved paths, headline letters rise one by one,
  a soft gold glow follows the cursor, and the hero parallaxes as you scroll.
- Sections fade and lift in as they enter the viewport.
- Collection cards lift, the photo zooms, the hair-accessory blossom slowly rotates.
- Gallery: click any piece for a full-size view, arrow keys to move, Esc to close.

Everything respects the OS "reduce motion" setting: the petals and transitions switch off.

## WhatsApp

Every WhatsApp button opens `wa.me/917386049779` (+91 73860 49779) with a message
already typed. The generic message is defined once in `assets/js/main.js`:

    const GENERIC = 'Hi Ananya Boutique! I found your website ...';

Gallery items send a smarter message that names the piece, e.g.
"I like the 'Blush drape gown' from your website. Is it available, and can it be
made to my measurements?" — that is the `paint()` function in the lightbox code.

To change the number, edit `WA_NUMBER` at the top of `main.js`.

## Editing content

- **Photos**: drop a replacement into `img/`, keep the same filename, or add a new
  `<figure class="tile" data-cat="gowns|kids|blouses" data-title="..." data-img="img/...">`
  block inside `#grid`. `data-cat` controls which filter button shows it.
- **Text**: plain text in `index.html`.
- **Colours**: the four variables at the top of `style.css` (`--gold`, `--ink`, `--bg`, `--rose`).

## Hair accessories

The folder provided had no hair-accessory photographs, so that card uses a hand-built
gold line illustration (an SVG inside `index.html`) instead of a photo. To swap in real
photos later, replace that `<svg class="art art--hair">…</svg>` with an `<img>` and the
card will crop it the same way as the other two.

## Publishing

Static host, drag the folder and drop:

- Netlify: <https://app.netlify.com/drop>
- Vercel: `npx vercel deploy --prod` inside this folder
- GitHub Pages: push the folder, Settings → Pages → branch `main` → `/root`

The Google Maps embed and Google Fonts load from Google; everything else is local.
If the site must work with no internet at all, download the two font families into
`assets/fonts/` and replace the `<link>` in `index.html` with local `@font-face` rules.
