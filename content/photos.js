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
  { file: "photos/germany-monschau-1.jpg", country: "Germany", place: "Monschau", year: 2022, title: "" },
  { file: "photos/netherlands-limburg-1.jpg", country: "Netherlands", place: "Limburg", year: 2022, title: "" },
  { file: "photos/netherlands-rotterdam-2.jpg", country: "Netherlands", place: "Rotterdam", year: 2023, title: "" },
  { file: "photos/romania-izvoru-muresului-1.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "", focus: "57% 60%" },
  { file: "photos/romania-izvoru-muresului-2.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "" },
  { file: "photos/romania-izvoru-muresului-3.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "" },
  { file: "photos/romania-izvoru-muresului-4.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "", cover: true, focus: "17% 75%" },
  { file: "photos/china-chengdu-1.jpg", country: "China", place: "Chengdu", year: 2026, title: "", focus: "38% 69%" },
  { file: "photos/china-chengdu-2.jpg", country: "China", place: "Chengdu", year: 2026, title: "", focus: "36% 69%" },
  { file: "photos/netherlands-rotterdam-3.jpg", country: "Netherlands", place: "Rotterdam", year: 2026, title: "", focus: "36% 75%" },
  { file: "photos/netherlands-rotterdam-4.jpg", country: "Netherlands", place: "Rotterdam", year: 2026, title: "", focus: "41% 76%" },
  { file: "photos/netherlands-rotterdam-5.jpg", country: "Netherlands", place: "Rotterdam", year: 2026, title: "", focus: "28% 70%" },
  { file: "photos/italy-florence-1.jpg", country: "Italy", place: "Florence", year: 2026, title: "" },
  { file: "photos/italy-florence-2.jpg", country: "Italy", place: "Florence", year: 2026, title: "" },
  { file: "photos/italy-florence-3.jpg", country: "Italy", place: "Florence", year: 2026, title: "", cover: true },
  { file: "photos/germany-dusseldorf-1.jpg", country: "Germany", place: "Düsseldorf", year: 2025, title: "", cover: true, focus: "12% 95%" },
  { file: "photos/south-korea-seoul-1.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-2.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-3.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-4.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "", focus: "36% 68%" },
  { file: "photos/south-korea-seoul-5.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-6.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-7.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "", place_nl: "Seoel", best: true, cover: true, hero: true, focus: "34% 52%" },
  { file: "photos/china-dalian-1.jpg", country: "China", place: "Dalian", year: 2025, title: "" },
  { file: "photos/china-wencheng-1.jpg", country: "China", place: "Wencheng", year: 2025, title: "", focus: "36% 71%" },
  { file: "photos/france-mulhouse-1.jpg", country: "France", place: "Mulhouse", year: 2025, title: "" },
  { file: "photos/france-mulhouse-2.jpg", country: "France", place: "Mulhouse", year: 2025, title: "", focus: "88% 88%" },
  { file: "photos/netherlands-zandvoort-1.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-2.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-3.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "", focus: "36% 67%" },
  { file: "photos/netherlands-zandvoort-4.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "", focus: "33% 61%" },
  { file: "photos/netherlands-zandvoort-5.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-6.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/home-1.jpg", country: "Home", year: 2025, title: "" },
  { file: "photos/home-2.jpg", country: "Home", year: 2025, title: "", focus: "44% 65%" },
  { file: "photos/netherlands-rotterdam-6.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "", best: true, cover: true, focus: "69% 46%" },
  { file: "photos/netherlands-rotterdam-7.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "" },
  { file: "photos/netherlands-rotterdam-8.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "" },
  { file: "photos/netherlands-rotterdam-9.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "" },
  { file: "photos/netherlands-rotterdam-10.jpg", country: "Netherlands", place: "Rotterdam", year: 2024, title: "", focus: "60% 68%" },
  { file: "photos/france-honfleur-1.jpg", country: "France", place: "Honfleur", year: 2024, title: "" },
  { file: "photos/france-honfleur-2.jpg", country: "France", place: "Honfleur", year: 2024, title: "", cover: true, focus: "33% 71%" },
  { file: "photos/france-honfleur-3.jpg", country: "France", place: "Honfleur", year: 2024, title: "", focus: "32% 88%" },
  { file: "photos/france-saint-malo-1.jpg", country: "France", place: "Saint-malo", year: 2024, title: "", focus: "51% 68%" },
  { file: "photos/home-3.jpg", country: "Home", year: 2024, title: "", focus: "26% 63%" },
  { file: "photos/netherlands-rotterdam-11.jpg", country: "Netherlands", place: "Rotterdam", year: 2024, title: "" },
  { file: "photos/china-shanghai-1.jpg", country: "China", place: "Shanghai", year: 2024, title: "" },
  { file: "photos/china-shanghai-2.jpg", country: "China", place: "Shanghai", year: 2024, title: "" },
  { file: "photos/japan-osaka-2.jpg", country: "Japan", place: "Osaka", year: 2024, title: "", focus: "41% 70%" },
  { file: "photos/japan-osaka-3.jpg", country: "Japan", place: "Osaka", year: 2024, title: "", focus: "43% 63%" },
  { file: "photos/japan-osaka-4.jpg", country: "Japan", place: "Osaka", year: 2024, title: "", focus: "56% 60%" },
  { file: "photos/japan-osaka-5.jpg", country: "Japan", place: "Osaka", year: 2024, title: "", focus: "52% 79%" },
  { file: "photos/japan-osaka-6.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-osaka-7.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-kyoto-2.jpg", country: "Japan", place: "Kyoto", year: 2024, title: "", focus: "37% 65%" },
  { file: "photos/japan-kyoto-3.jpg", country: "Japan", place: "Kyoto", year: 2024, title: "", best: true, cover: true, focus: "51% 1%" },
  { file: "photos/spain-tenerife-1.jpg", country: "Spain", place: "Tenerife", year: 2024, title: "" },
  { file: "photos/spain-tenerife-2.jpg", country: "Spain", place: "Tenerife", year: 2024, title: "", focus: "34% 55%" },
  { file: "photos/spain-tenerife-3.jpg", country: "Spain", place: "Tenerife", year: 2024, title: "" },
  { file: "photos/china-guizhou-1.jpg", country: "China", place: "Guizhou", year: 2023, title: "", focus: "52% 100%" },
  { file: "photos/china-shenyang-1.jpg", country: "China", place: "Shenyang", year: 2023, title: "" },
  { file: "photos/china-shenyang-2.jpg", country: "China", place: "Shenyang", year: 2023, title: "", best: true, cover: true },
  { file: "photos/france-honfleur-4.jpg", country: "France", place: "Honfleur", year: 2023, title: "" },
  { file: "photos/netherlands-kinderdijk-2.jpg", country: "Netherlands", place: "Kinderdijk", year: 2023, title: "" },
  { file: "photos/egypt-port-ghalib-1.jpg", country: "Egypt", place: "Port Ghalib", year: 2023, title: "", best: true, cover: true },
  { file: "photos/hungary-budapest-1.jpg", country: "Hungary", place: "Budapest", year: 2022, title: "", place_nl: "Boedapest", cover: true },
  { file: "photos/hungary-budapest-2.jpg", country: "Hungary", place: "Budapest", year: 2022, title: "" },
  { file: "photos/netherlands-rotterdam-12.jpg", country: "Netherlands", place: "Rotterdam", year: 2023, title: "", best: true, focus: "39% 54%" },
  { file: "photos/portugal-albufeira-1.jpg", country: "Portugal", place: "Albufeira", year: 2023, title: "", focus: "32% 51%" },
  { file: "photos/portugal-albufeira-2.jpg", country: "Portugal", place: "Albufeira", year: 2023, title: "", cover: true, focus: "63% 62%" },
  { file: "photos/egypt-port-ghalib-2.jpg", country: "Egypt", place: "Port Ghalib", year: 2023, title: "", focus: "60% 70%" },
  { file: "photos/spain-torremolinos-1.jpg", country: "Spain", place: "Torremolinos", year: 2022, title: "" },
  { file: "photos/portugal-albufeira-3.jpg", country: "Portugal", place: "Albufeira", year: 2023, title: "" },
  { file: "photos/spain-torremolinos-2.jpg", country: "Spain", place: "Torremolinos", year: 2022, title: "", cover: true },
  { file: "photos/united-kingdom-london-1.jpg", country: "United Kingdom", place: "London", year: 2021, title: "", place_nl: "Londen", cover: true },
  { file: "photos/united-kingdom-london-2.jpg", country: "United Kingdom", place: "London", year: 2021, title: "", place_nl: "Londen", focus: "43% 31%" },
  { file: "photos/united-kingdom-london-3.jpg", country: "United Kingdom", place: "London", year: 2021, title: "", place_nl: "Londen", focus: "46% 58%" },
  { file: "photos/home-4.jpg", country: "Home", year: 2020, title: "" },
  { file: "photos/home-5.jpg", country: "Home", year: 2020, title: "", best: true, cover: true },
  { file: "photos/italy-sardinia-1.jpg", country: "Italy", place: "Sardinia", year: 2023, title: "" },
  { file: "photos/netherlands-utrecht-1.jpg", country: "Netherlands", place: "Utrecht", year: 2023, title: "" },
];
