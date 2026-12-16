# Kim Hu Photography — website

## What's where

```
index.html            the website (open this in a browser)
404.html              "page not found" page, used automatically once the site is online
content/              ← YOUR files: everything you normally edit
   settings.js           name, About text (English + Dutch), links, on/off switches
   photos.js             the list of photos
   stories.js            short stories per trip
   translations.js       all interface text in English and Dutch
photos/               your photos (exported at about 1920–2500 px)
   thumbs/               small previews, made by tools/make-thumbs.py
code/                 technical files — no need to edit
   app.js, style.css, world.js (map shapes), photo-sizes.js (made by make-thumbs.py)
tools/
   add-photos.html       ← the easy way to add photos (open in Chrome or Edge)
   make-thumbs.py        makes previews if you added photos by hand
```

## Add photos — the easy way: the Add photos app
1. Open `tools/add-photos.html` in **Chrome or Edge** on your computer (double-click it; if it opens in another browser, right-click → Open with → Chrome/Edge).
2. Click **Choose website folder** and pick the folder that contains `index.html`. Allow access when the browser asks. Next time you can click "Use … again".
3. Drop your photos on the page (JPG, PNG or WebP — 4K originals are fine, a web-sized copy is made automatically; your originals are never changed).
4. For each photo fill in country (suggestions appear while typing), place, year (filled in from the camera date), and optionally a title, Showcase, cover, a story, and a focus point (click the part of the photo that should stay visible when it's cropped).
5. Click **Add to website**. The app copies the photo, makes the preview, adds the line to `content/photos.js`, updates the story and the photo sizes. Made a mistake? Click **Undo this**.
6. Refresh the website to see the new photos.

## Manage your photos — the "Your photos" tab
In the same app (`tools/add-photos.html`), open the **Your photos** tab to see all photos on your website, grouped by country:
- **Showcase** – tick to show a photo on the Showcase page.
- **Main photo** – the big photo at the top of the Showcase page (one only).
- **Cover of …** – the photo on that country's card (one per country).
- **Delete** – removes the photo, its preview, its line in the list and its place in stories.
- **Remove all sample photos** – deletes the 13 sample photos in one go.
Click **Save changes** (or Discard changes). Made a mistake? **Undo this** puts everything back, including deleted photos. Then Commit + Push in GitHub Desktop.

## Add a photo by hand (the manual way)
1. Export the photo as JPG, about 1920–2500 px on the longest side.
2. Copy it into the `photos` folder, e.g. `photos/japan-kyoto-2.jpg`.
3. In `content/photos.js`, add one line at the **bottom** of the list (the bottom lines appear under "Recently added"):

   ```js
   { file: "photos/japan-kyoto-2.jpg", country: "Japan", place: "Kyoto", year: 2024, title: "", best: true },
   ```

   - `country` – in English ("Japan", "United Kingdom", "USA" …). It's shown in Dutch automatically when a visitor switches to NL.
   - `best: true` → also on the Showcase page. The first `best` photo is the big photo at the top.
   - `cover: true` → used as the cover for that country on the Countries page.
   - `focus: "top"` → which part stays visible where the photo gets cropped (big Showcase photo, country cards). Use `"top"`, `"bottom"`, `"left"`, `"right"`, `"top left"` or `"50% 30%"`. Grids and the full-screen viewer always show the whole photo.
   - `title_nl` → optional Dutch caption, next to `title`.
4. Run `tools/make-thumbs.py` (see "Fast loading"). (The Add photos app does this for you.)
5. Delete the sample photos and their lines once you've added your own.

## Groups that aren't countries (e.g. "Home")
Use a group name as the country of a photo, e.g. `country: "Home"`. Groups are listed in `content/settings.js` under `groups` (with an optional Dutch name, e.g. "Thuis"). They get their own filter button and card (shown first), but aren't shown on the map or counted as a country.

## Photo grids
Photos are shown in neat rows that line up on both sides. Every photo is shown whole — nothing is cropped.

## Search
On the Photos page visitors can search by place, country (English or Dutch name), year, caption or story title. It works together with the country filter.

## Stories
Short stories per trip are in `content/stories.js` (title, text in English and optionally Dutch, and which photos belong to it). Stories are shown newest first.
**Don't want stories?** Set `stories: false` in `content/settings.js` — the Stories page and menu item disappear completely. Set it back to `true` to bring them back.

## English / Dutch
The NL / EN button in the header switches the language; the choice is remembered.
- Interface text: `content/translations.js`
- Country names: translated automatically (Italy → Italië)
- Place names: well-known places have their Dutch name in the list at the bottom of `content/translations.js` (Tokyo → Tokio, Venice → Venetië …). Add your own there, or use `place_nl: "…"` for one specific photo in `content/photos.js`. Places that are the same in both languages don't need anything.
- About text: `about` and `about_nl` in `content/settings.js`
- Stories: `text` and `text_nl` in `content/stories.js`
- `language: "auto"` in settings shows Dutch to visitors whose browser is in Dutch. Use `"en"` or `"nl"` to choose a fixed starting language.

## Recently added
Shows the newest photos (the bottom lines of `content/photos.js`) on the Showcase page. Change the number with `recent:` in settings; `recent: 0` hides it.

## Fast loading
The grids and country cards use small previews (`photos/thumbs/`); the full-screen viewer and the big Showcase photo use your full photos, so the quality stays the same.
The Add photos app makes the previews automatically. If you add photos by hand, run `tools/make-thumbs.py` once afterwards:
- First time only, install the image library: `py -m pip install pillow` (Mac: `python3 -m pip install pillow`)
- Then double-click `tools/make-thumbs.py`, or run `py tools/make-thumbs.py` (Mac: `python3 tools/make-thumbs.py`)

It makes previews for new photos only, keeps rotation and colours, and never changes your originals. Forgot to run it? The site uses the full photo for that one — it still works, just a bit slower.

## World map
The Countries page shows a world map with every country from `content/photos.js` filled in; clicking one opens its photos.
- Small countries (Singapore, Malta, Hong Kong …) appear as a dot.
- If a country name isn't recognised, a red note under the map tells you which one.
- Zoom with + and −, the pin button (zooms to your countries), double-click, pinching, or Ctrl/⌘ + scroll; drag to move. The globe button shows the whole world.

## Visitor statistics
The site counts visits with GoatCounter (free for personal sites, no cookies, no cookie banner needed). Your code is set at `goatcounter:` in `content/settings.js`; your dashboard is at kimchikimchicken.goatcounter.com.
- Your statistics are private: only you see them, after logging in. Leave "Allow adding visitor counts on your website" **off** in GoatCounter's settings.
- Besides page visits it logs: `photo/…` (photos opened in the viewer), `country/…`, `filter/…`, `search/…` (what people search for), `lang/…` (language switches) and `/story/…` (stories read).
- Tip: add your own IP address to "Ignore IPs" in GoatCounter's settings so your own visits don't count.

## SEO (Google)
The title and description for Google and for shared links are at the top of `index.html`, in the part marked "SEO — edit this part". When your domain is live, fill it in at the lines marked DOMAIN and delete the lines `DOMAIN-START` and `DOMAIN-END`.

## Preview on your computer
Double-click `index.html` to open it in your browser.

## Put it online (free options)
- **Netlify Drop** – drag the whole folder onto app.netlify.com/drop.
- **GitHub Pages** – upload the folder to a GitHub repository and turn on Pages in the settings.
Both can later be connected to your own domain (e.g. kimhu.me).
