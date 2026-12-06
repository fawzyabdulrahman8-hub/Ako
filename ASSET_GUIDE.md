# Replaceable decorative assets

Keep filenames and formats unchanged to replace artwork without editing the site. All paths are relative to this project. Transparent SVG or PNG artwork should retain its transparent background.

| Asset | Purpose | Replacement guidance |
| --- | --- | --- |
| assets/Glossy Pastel Pink Ribbon Bow.png | Original glossy bow on gifts, photo frames, bouquet and corner | Keep a square transparent PNG canvas; artwork is displayed proportionally with no color tint. |
| assets/blush-rose-spray.svg | Upper-left gift-page floral ornament | Transparent 190 × 190 SVG with blush roses and delicate foliage. |
| assets/ivory-blossom-spray.svg | Lower-right gift-page floral ornament | Transparent 190 × 190 SVG with ivory flowers; CSS rotates its placement. |
| assets/ivory-paper-texture.svg | Very subtle stationery and box material grain | Seamless 160 × 160 SVG tile, low opacity, no opaque background. |

Gift styling and responsive sizing live in assets/gifts.css. Gift messages, SVG box materials, and opening choreography live in assets/gifts.js. Change the giftMessages object to personalize the handwritten notes. The reserved message area prevents layout jumps. The original PNG is never modified; the box illustration and lid remain separate so they can animate independently.

Opened gifts remain clickable. The fourth gift unlocks only after the three original surprises have been opened. Reduced motion disables floating, rising particles, and cinematic delays.


## Boutique gift artwork

`assets/boutique-gift-states.png` is the transparent 2:1 sprite sheet used for all gift boxes. The left square is closed; the right square is the matching opened gift. Replace with a transparent PNG using the same two-cell layout and matching scale. CSS crossfades the states during the 2.7-second opening; existing sparkle, glow, hover, and floating effects remain independent. The earlier glossy bow PNG is preserved for the other decorations.

Generated using the built-in image-generation tool from the supplied gift-photo reference. Prompt: transparent two-cell production sprite sheet; identical closed and opened low ivory wrapped gift in three-quarter view; luxurious blush satin bow and ribbons; realistic folds, softly rounded paper edges, subdued natural light, warm champagne interior; premium semi-realistic product illustration; no text, flowers, background, floor, border, or baked oval shadow; generous transparent margins.

## Sealed letter experience

- `assets/blush-heart-seal.svg`: replaceable transparent heart-shaped wax seal (100 × 100 viewBox).
- `assets/letter.css`: envelope layers, opening motion, responsive paper styling, and reduced-motion rules.
- `assets/letter.js`: 3.2-second envelope sequence, gradual text reveal, cancellation on navigation, and Skip animation.
- Edit `CONFIG.letter` and `CONFIG.signature` in the HTML to personalize the letter. The full text has a reserved footprint and accessible copy during the handwriting-style reveal.
- The envelope resets on each visit. Playing music is allowed to continue on the letter page.

## Luxury envelope revision

- `assets/luxury-ivory-envelope.png`: transparent photographic cotton-paper envelope, front-facing back view. Shared by clipped front and movable flap layers; preserve flap tip near 50% horizontal / 78% vertical when replacing.
- `assets/blush-wax-heart.png`: transparent irregular blush wax seal with raised heart. Two CSS clips create a gentle separation without editing the original image.

Both generated with the built-in image-generation tool. Envelope prompt: isolated orthographic luxury ivory cotton-paper envelope, closed triangular flap, realistic paper fibers, softened handmade corners, subtle fold shadows, editorial upper-left light, no seal or props. Seal prompt: isolated orthographic blush poured-wax seal, organic irregular rim, raised heart, wax microtexture, soft glossy highlights, natural contact shadow, no text or props.

These replace only the envelope appearance. Heading, caption, letter content, type reveal, skip controls, reduced-motion behavior, and other pages remain unchanged.

## Embossed rose envelope (current)

Current replaceable PNGs, generated with the built-in image-generation tool:

- `assets/rose-embossed-envelope.png`: ivory envelope with champagne botanical embossing and rose. Body and flap render the same image in independent CSS-clipped layers to maintain alignment. Replace with the same framing and curved flap ending near 50% x / 63% y.
- `assets/envelope-satin-wrap.png`: transparent horizontal blush satin wrap and bow, 2:1 proportions. Two independent clipped halves loosen and fall away.
- `assets/rose-heart-laurel-seal.png`: transparent dusty-rose wax seal with raised heart and laurel. Separate clipped halves provide the gentle seal-break animation.

Opening timeline: ribbon 0–1.4s; seal 1.15–2s; flap 1.8–3.1s; paper 2.65–4.8s; original text reveal starts at 4.8s. Skip animation and reduced motion still show the full original letter immediately. Existing page dimensions, fonts, backgrounds, caption, controls, and other pages are unchanged.

Generation prompts: (1) isolated front-on closed ivory envelope matching the supplied central reference envelope, realistic handmade texture, irregular edges, champagne botanical embossing, central rose, no ribbon/seal/props; (2) isolated photorealistic dusty blush horizontal satin wrap, graceful bow loops and fishtail tails, soft reflections, no envelope or seal; (3) isolated realistic dusty-rose poured wax with irregular scalloped rim, raised heart, laurel sprigs and concentric rim, no text or props. All three use transparent backgrounds.

## Burgundy letter-paper corners

- `assets/decorations/letter-red-ribbon.png`: transparent diagonal burgundy satin band. Used at the paper's top-right and rotated 180 degrees at bottom-left.
- `assets/decorations/letter-red-bow.png`: matching transparent satin bow, positioned over the bottom-left band.

Both are children of `#fullLetter`, not page decorations. Responsive CSS variables in assets/letter.css control sizing. Corner clipping creates the wrapped edge; greeting and signature clearance keeps ink away from fabric. Replace with transparent PNGs of the same framing and proportions.

Built-in image-generation prompts: realistic straight diagonal deep burgundy satin corner ribbon with glossy ruby highlights, silk weave, subtle folded ends and clean transparency; matching realistic compact satin bow with curved loops, natural folds and flowing fishtail tails on transparency. Ribbon background was removed in a second built-in edit pass. No changes to letter copy, font, envelope, or other pages.

## Independent page content scaling

Edit `PAGE_CONTENT_SCALE` at the top of `assets/page-scales.js`. All six values start at `1.00`. Example: set `gifts: 0.80` for 20% smaller gift-page content, or `letter: 1.15` for 15% larger letter content. Refresh after editing.

Keys: `lock` (PIN), `gifts`, `flowers`, `playlist`, `letter`, `secret` (hidden surprise). Positive finite numbers only; invalid values fall back to 1.00. Element-local CSS zoom on each content wrapper participates in layout, so pages grow vertically and content reflows to fit available width. There is no global HTML/body zoom. Page backgrounds, borders, fixed stardust, petals, floral corners, and corner bows stay outside the wrappers. Decorations attached to content, such as the letter-paper ribbons, scale with that content.

## Realistic flower boutique

The supplied bouquet images are copied byte-for-byte, never redrawn or regenerated:

- `assets/flowers/lily-bouquet.png` — original Luxurious Blush and Ivory Lily Bouquet.png. The source includes a pale pink photographic background; optional CSS edge feathering blends it into the page. For a true cutout, replace this file with a transparent version and set `softenEdges:false`.
- `assets/flowers/sakura-bouquet.png` — original Elegant Pink Sakura Gift Bouquet.png, preserving transparency.
- `assets/flowers/lily-petal.png` — replaceable realistic elongated lily petal.
- `assets/flowers/sakura-petal.png` — replaceable realistic notched cherry blossom petal.
- `assets/decorations/flower-note-paper.png` — transparent miniature ivory stationery with floral detail and blush heart wax seal.
- `assets/decorations/flower-gift-tag.png` — transparent blank ivory botanical gift tag.

Edit CONFIG in index (1).html: `notes` retains the six existing messages; `flowerTitle`, `flowerSubtitle`, `flowerFooter`, `flowerTag`, `flowerSecret` customize wording. Add entries to `bouquets` with `name`, `image`, and `petal` paths; arrow navigation and heart indicators expand automatically. Images keep their proportions, lazy-load, and crossfade. `assets/flowers.js` handles interaction and limited particles; `assets/flowers.css` is scoped to the flower experience. Page-specific scaling remains in assets/page-scales.js. Clicking/tapping notes toggles a gently lifted state; the gift tag opens an inline message with a close control. Hidden tabs and reduced motion stop particle creation.

Additional assets generated using the built-in image-generation tool. Prompts: isolated blank ivory cotton-paper miniature note with delicate floral detail and tiny blush heart wax seal; isolated blank ivory botanical tag with thread hole; isolated realistic curved blush-ivory lily petal; isolated translucent blush cherry blossom petal. All requested with transparent backgrounds. Supplied bouquets were not generation inputs or replaced by generated alternatives.

### Folded bouquet message card

- `assets/decorations/flower-tent-card.png` — transparent cutout of a single folded ivory tent card with floral decoration and the preserved message. It is positioned relative to `.bouquet-display`, independent of the bouquet image sway, and scales at tablet/mobile widths. Replace with a transparent PNG using a similar landscape framing to preserve placement.

Generated by editing the supplied `Romantic Folded Floral Love Card.png` reference: extracted the folded card only, removed the pink surroundings and other objects, preserved its ivory paper, floral printing, calligraphy, and tent-fold perspective, with a soft contact shadow.

## Spotify playlist
Set CONFIG.spotifyPlaylistUrl in the HTML to the original public Spotify playlist URL. The official iframe initializes on first visit and stays mounted between pages. Real playback updates drive the record and arm. Browser playback and Spotify preview restrictions still apply.

Replace assets/music/vinyl-record.png (square record), assets/music/vinyl-tonearm.png (transparent, pivot near top center), and assets/music/vinyl-center-photo.png (circular crop). The two ivory frames use assets/photos/playlist-photo-01.png and playlist-photo-02.png. Floral pictures are starter inserts for your personal photos. Record and arm are generated product artwork.

## Playlist page (refined romantic music corner)

Layout: the official Spotify player is on the LEFT and the vintage record-player scene is on the RIGHT. Below 820px they stack, with the record scene first and the player beneath it. Only `assets/playlist.css`, `assets/playlist.js`, and the `#playlist` section of the HTML were changed; no other page is affected.

Replaceable artwork (keep filenames and formats):

- `assets/music/vinyl-record.png`: square, realistic record with grooves. The fixed light reflection that stays still while the record turns is drawn in CSS (`.record-sheen`).
- `assets/music/vinyl-center-photo.png`: circular-cropped photo for the record label; it spins with the record.
- `assets/music/vinyl-tonearm.png`: transparent gold tonearm, 1024 x 1536. The pivot must stay near 50% x / 23% y of the image, because the CSS rotates around that point (`transform-origin` on `.gold-arm`). Rest angle is -14deg and playing angle is +16deg.
- `assets/photos/playlist-photo-01.png` and `playlist-photo-02.png`: the two Polaroids. Any aspect ratio works; they are cropped to a square inside the Polaroid frame.
- `assets/Glossy Pastel Pink Ribbon Bow.png`: the satin bow tied to the turntable corner.
- `assets/ivory-paper-texture.svg`: reused as a very subtle paper grain on the turntable body and album sleeve.

Built in CSS (no image needed): the ivory and blush turntable body with champagne-gold trim, the gold platter ring, tonearm pedestal, knob and buttons, the partially visible album sleeve, the warm glow, the Polaroid frames and washi tape, the sparkles, and the musical glimmers.

Tuning:

- Scene sizing: the whole scene is drawn on a 540 x 585 canvas inside `.record-scene` in `assets/playlist.css`. Every size uses `calc(var(--p) * N)`, so it scales as one piece. To move or resize a piece, change its numbers rather than adding pixel values.
- Spotify player height: it defaults to 440px. To change it, add `spotifyEmbedHeight: 480` to CONFIG in the HTML (clamped between 352 and 700). The playlist URL stays in `CONFIG.spotifyPlaylistUrl`.
- Colors: the dusty rose, gold, and ivory tones are variables at the top of `assets/playlist.css` under `#playlist`.
- Playback sync: the record spins up and slows down, the tonearm swings onto the record, the knob turns, and the small LED glows only while Spotify reports active playback. The glimmers fade in at the same time. When playback pauses, the arm returns to rest.
- Reduced motion: the record does not spin, and sparkles, glimmers, petals, and the arm's swing animation are disabled. The arm still shows its playing or resting position.
- Spotify's own interface inside the iframe is untouched; only the frame around it is styled.

## Letter envelope: paper placement

The letter paper (`.envelope-paper` in `assets/letter.css`) sits fully inside the closed envelope. It is inset 14% from the top, 9% from each side and 13% from the bottom of the envelope box, so it stays inside the artwork at any screen width. The paper is layered behind the envelope front, flap, ribbon and wax seal, and the opening animation is unchanged. If you replace `assets/rose-embossed-envelope.png` with artwork framed differently, adjust that one inset line at the end of `assets/letter.css`.

## Our Little Forever

The fourth gift uses the supplied 1448 × 1086 box photographs directly. The two scene files are `assets/memories/memory-box-closed.png` and `assets/memories/memory-box-opened.png`. Keep their framing and aspect ratio when replacing them. The original three gifts still unlock the fourth.

Replace the PNG files in `assets/memories/` and refresh the page. The temporary photographs are details cropped from the original closed-box image.

| File | Position |
| --- | --- |
| `memory-01.png` | Upper left |
| `memory-02.png` | Upper right |
| `memory-03.png` | Lower rear |
| `memory-04.png` | Lower front |

Edit **CONFIG.memories** at the top of `assets/memories.js`. Each photo has an image path, caption, message, zoom (1 fills the frame, 1.2 crops closer), and horizontal and vertical crop positions (0–100, centered at 50). Portraits and landscapes retain their proportions. The same settings apply to the print in the box and its enlarged view. Edit `envelope.message`, `envelope.closing`, and `envelope.signature` for the final note.

Replace `assets/music/memories-song.mp3` to change the looping soundtrack. A missing song leaves the visual experience usable. The fourth page uses the existing `secret` setting in `assets/page-scales.js`.

The opening uses localized light on the ribbon and clasp and a dissolve between the two photographs. Independent mechanical movement would need registered transparent images of the loose ribbon and tails, moving clasp, lid, and the clean box beneath them. An articulated envelope opening would likewise need separate wax fragments, flap, envelope body, and clean backing.
