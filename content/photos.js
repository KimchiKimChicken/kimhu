/* =========================================================
   YOUR PHOTOS — one line per photo.
   (Your name, About text and other settings are in settings.js.)

   To add a photo:
   1. Copy the image into the "photos" folder.
   2. Add one line at the BOTTOM of PHOTOS (the bottom lines show up as "Recently added").
   3. Run tools/make-thumbs.py.

   file     → path to the image (photos/your-file-name.jpg)
   country  → used for the country filter, the Countries page and the world map
              (write it in English, e.g. "Japan", "United Kingdom", "USA")
   place    → city / area in English, shown in the caption
              (Dutch names for well-known places are in translations.js; place_nl → optional Dutch name for this photo)
   year     → shown in the caption and used for sorting
   title    → optional caption title ("" for none)      title_nl → optional Dutch title
   best     → true = also show it on the Showcase (home) page
   cover    → optional: true = use as the cover image for its country (if several, the lowest one in the list wins)
   focus    → optional: which part stays visible where the photo gets cropped
              (the big Showcase photo and the country cards; grids and the viewer always show the whole photo)
              words: "top", "bottom", "left", "right", or two together like "top left"
              or exact: "50% 30%" = 50% from the left, 30% from the top. Leave it out = centre.
   ========================================================= */

const PHOTOS = [
  // Sample photos — replace these with your own
  { file: "photos/netherlands-rotterdam-1.jpg",  country: "Netherlands", place: "Rotterdam",  year: 2025, title: "", best: true, cover: true },
  { file: "photos/netherlands-amsterdam-1.jpg",  country: "Netherlands", place: "Amsterdam",  year: 2024, title: "" },
  { file: "photos/netherlands-kinderdijk-1.jpg", country: "Netherlands", place: "Kinderdijk", year: 2023, title: "", best: true },
  { file: "photos/japan-kyoto-1.jpg",            country: "Japan",       place: "Kyoto",      year: 2024, title: "", best: true, cover: true },
  { file: "photos/japan-tokyo-1.jpg",            country: "Japan",       place: "Tokyo",      year: 2024, title: "", best: true },
  { file: "photos/japan-osaka-1.jpg",            country: "Japan",       place: "Osaka",      year: 2024, title: "" },
  { file: "photos/italy-rome-1.jpg",             country: "Italy",       place: "Rome",       year: 2023, title: "", cover: true },
  { file: "photos/italy-venice-1.jpg",           country: "Italy",       place: "Venice",     year: 2023, title: "", best: true },
  { file: "photos/portugal-lisbon-1.jpg",        country: "Portugal",    place: "Lisbon",     year: 2022, title: "", best: true, cover: true },
  { file: "photos/portugal-porto-1.jpg",         country: "Portugal",    place: "Porto",      year: 2022, title: "" },
  { file: "photos/norway-lofoten-1.jpg",         country: "Norway",      place: "Lofoten",    year: 2025, title: "", best: true, cover: true },
  { file: "photos/norway-bergen-1.jpg",          country: "Norway",      place: "Bergen",     year: 2025, title: "" },
  { file: "photos/norway-tromso-1.jpg",          country: "Norway",      place: "Tromsø",     year: 2025, title: "", best: true },
];
