# Our Little Christmas

A romantic, interactive Christmas gift made with plain HTML, CSS, and JavaScript. It is a multi-page experience, not a single long page. No server, database, build step, or framework is needed.

## Open the pages

Open `index.html` in a browser, then use the navigation to move between the pages:

- `index.html` — Christmas welcome and page directory
- `memories.html` — photo gallery
- `letter.html` — animated letter
- `surprises.html` — interactive gifts, heart, and love notes
- `game.html` — randomized Hidden Ornament Hunt game
- `wish.html` — final Christmas wish

The story is designed to be followed in order: memories → letter → surprises → ornament hunt → final wish. Each chapter has a visible progress trail and a clear next-chapter link; the compact **Explore** menu is there for returning to a page. The same files also work as a static GitHub Pages site.

The pages use tap-friendly controls and a compact Explore menu on phones. Photo cards open on tap after you replace the placeholders, and the game can be played entirely by tapping the ornaments.

## Add your photos

Put your six photos in the `pictures` folder and name them exactly:

- `photo1.jpeg`
- `photo2.jpeg`
- `photo3.jpeg`
- `photo4.jpeg`
- `photo5.jpeg`
- `photo6.jpeg`

The matching cards show a soft illustrated placeholder if an image is missing or is still a 1-pixel placeholder. To change the captions, edit the `data-caption` values in `memories.html`. You can use other image formats too, but update each `src` and `data-photo` path in `memories.html` to match.

## Personalize the letter

Edit the `letterParagraphs` array in `js/script.js` to personalize the typed-out letter. The present, heart, and star messages are in `surprises.html`; the star's rotating notes are in the `starNotes` array in `js/script.js`. Their reveal photos use `photo1.jpeg`, `photo2.jpeg`, and `photo3.jpeg`. The notes are signed Theo; change the signatures in `surprises.html` or `letter.html` if you prefer another name.

## Play the game

In `game.html`, find five randomized love-note ornaments hidden among the tree decorations. There is no timer, and three hints are available. Finding all five reveals a link to the final wish; **Shuffle & play again** starts a fresh round. The best attempt is kept only for the current browser session.

## Add optional music

Add your own licensed audio file at `music/christmas.mp3`. Music does not autoplay; the Music button only plays after it is clicked. If the file is missing, the control gracefully indicates that music still needs to be added.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder, keeping `index.html` at the repository root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your branch (usually `main`) and the `/ (root)` folder, then save.
4. Wait for the Pages URL shown in that settings panel. Check the URL on both desktop and mobile.

All site assets use relative paths, so the project can live at a GitHub Pages project URL as well as a custom domain.
