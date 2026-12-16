/* =========================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   To add a photo:
   1. Copy the image into the "photos" folder.
   2. Add one line below, inside PHOTOS.

   file     → path to the image (photos/your-file-name.jpg)
   country  → used for the country filter and the Countries page
   place    → city / area, shown in the caption
   year     → shown in the caption and used for sorting
   title    → optional caption title ("" for none)
   best     → true = also show it on the Showcase (home) page
   cover    → optional: true = use as the cover image for its country
   ========================================================= */

const SITE = {
  name: "Kim Hu",
  tagline: "Photography",
  // About text — taken from kimhu.me
  about: [
    "I study Architectural and Construction Engineering, class of 2028.",
    "I started photography in 2020 with my mom's ancient Samsung camera.",
    "Feel free to look around and explore my proudest creations."
  ],
  gear: {
    current: ["Fujifilm X-T5", "Fujifilm XF 16-50mm f/2.8-4.8 R LM WR", "Fujifilm XF 70-300mm f/4.0-5.6 R LM OIS WR"],
    past: ["Canon EOS 800D", "Canon EOS R"]      // "Shot with in the past"
  },
  contactNote: "For any questions! I will reply as soon as possible.",
  portrait: "photos/me.jpg",   // replace with a photo of yourself
  email: "kim@kimhu.me",           // replace with your real email ("" to hide)

  // Contact form: messages are forwarded to your mail by Web3Forms (free).
  // Get a key at web3forms.com → "Create your Access Key" → enter your email → paste the key here.
  // Leave "" to hide the form.
  formKey: "",
  instagram: "https://www.instagram.com/thegirlcapturingmemories/"   // leave "" to hide
};

const PHOTOS = [
  { file: "photos/netherlands-rotterdam-1.jpg",  country: "Netherlands", place: "Rotterdam",  year: 2025, title: "", best: true, cover: true },
  { file: "photos/netherlands-kinderdijk-1.jpg", country: "Netherlands", place: "Kinderdijk", year: 2023, title: "", best: true },
  { file: "photos/japan-kyoto-1.jpg",            country: "Japan",       place: "Kyoto",      year: 2024, title: "", best: true, cover: true },
  { file: "photos/japan-osaka-1.jpg",            country: "Japan",       place: "Osaka",      year: 2024, title: "" },
  { file: "photos/germany-monschau-1.jpg", country: "Germany", place: "Monschau", year: 2022, title: "" },
  { file: "photos/netherlands-limburg-1.jpg", country: "Netherlands", place: "Limburg", year: 2022, title: "" },
  { file: "photos/netherlands-rotterdam-2.jpg", country: "Netherlands", place: "Rotterdam", year: 2023, title: "" },
  { file: "photos/romania-izvoru-muresului-1.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "" },
  { file: "photos/romania-izvoru-muresului-2.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "" },
  { file: "photos/romania-izvoru-muresului-3.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "" },
  { file: "photos/romania-izvoru-muresului-4.jpg", country: "Romania", place: "Izvoru Mureșului", year: 2026, title: "", cover: true },
  { file: "photos/china-chengdu-1.jpg", country: "China", place: "Chengdu", year: 2026, title: "" },
  { file: "photos/china-chengdu-2.jpg", country: "China", place: "Chengdu", year: 2026, title: "" },
  { file: "photos/netherlands-rotterdam-3.jpg", country: "Netherlands", place: "Rotterdam", year: 2026, title: "" },
  { file: "photos/netherlands-rotterdam-4.jpg", country: "Netherlands", place: "Rotterdam", year: 2026, title: "" },
  { file: "photos/netherlands-rotterdam-5.jpg", country: "Netherlands", place: "Rotterdam", year: 2026, title: "" },
  { file: "photos/italy-florence-1.jpg", country: "Italy", place: "Florence", year: 2026, title: "" },
  { file: "photos/italy-florence-2.jpg", country: "Italy", place: "Florence", year: 2026, title: "" },
  { file: "photos/italy-florence-3.jpg", country: "Italy", place: "Florence", year: 2026, title: "", cover: true },
  { file: "photos/germany-dusseldorf-1.jpg", country: "Germany", place: "Düsseldorf", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-1.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-2.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-3.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-4.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-5.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-6.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "" },
  { file: "photos/south-korea-seoul-7.jpg", country: "South Korea", place: "Seoul", year: 2025, title: "", place_nl: "Seoel" },
  { file: "photos/china-dalian-1.jpg", country: "China", place: "Dalian", year: 2025, title: "" },
  { file: "photos/china-wencheng-1.jpg", country: "China", place: "Wencheng", year: 2025, title: "" },
  { file: "photos/france-mulhouse-1.jpg", country: "France", place: "Mulhouse", year: 2025, title: "" },
  { file: "photos/france-mulhouse-2.jpg", country: "France", place: "Mulhouse", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-1.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-2.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-3.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-4.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-5.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/netherlands-zandvoort-6.jpg", country: "Netherlands", place: "Zandvoort", year: 2025, title: "" },
  { file: "photos/home-1.jpg", country: "Home", place: "", year: 2025, title: "" },
  { file: "photos/home-2.jpg", country: "Home", place: "", year: 2025, title: "" },
  { file: "photos/netherlands-rotterdam-6.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "", cover: true },
  { file: "photos/netherlands-rotterdam-7.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "" },
  { file: "photos/netherlands-rotterdam-8.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "" },
  { file: "photos/netherlands-rotterdam-9.jpg", country: "Netherlands", place: "Rotterdam", year: 2025, title: "" },
  { file: "photos/netherlands-rotterdam-10.jpg", country: "Netherlands", place: "Rotterdam", year: 2024, title: "" },
  { file: "photos/france-honfleur-1.jpg", country: "France", place: "Honfleur", year: 2024, title: "" },
  { file: "photos/france-honfleur-2.jpg", country: "France", place: "Honfleur", year: 2024, title: "", cover: true },
  { file: "photos/france-honfleur-3.jpg", country: "France", place: "Honfleur", year: 2024, title: "" },
  { file: "photos/france-saint-malo-1.jpg", country: "France", place: "Saint-malo", year: 2024, title: "" },
  { file: "photos/home-3.jpg", country: "Home", place: "", year: 2024, title: "" },
  { file: "photos/netherlands-rotterdam-11.jpg", country: "Netherlands", place: "Rotterdam", year: 2024, title: "" },
  { file: "photos/china-shanghai-1.jpg", country: "China", place: "Shanghai", year: 2024, title: "" },
  { file: "photos/china-shanghai-2.jpg", country: "China", place: "Shanghai", year: 2024, title: "" },
  { file: "photos/japan-osaka-2.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-osaka-3.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-osaka-4.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-osaka-5.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-osaka-6.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-osaka-7.jpg", country: "Japan", place: "Osaka", year: 2024, title: "" },
  { file: "photos/japan-kyoto-2.jpg", country: "Japan", place: "Kyoto", year: 2024, title: "" },
  { file: "photos/japan-kyoto-3.jpg", country: "Japan", place: "Kyoto", year: 2024, title: "", best: true, cover: true },
  { file: "photos/spain-tenerife-1.jpg", country: "Spain", place: "Tenerife", year: 2024, title: "" },
  { file: "photos/spain-tenerife-2.jpg", country: "Spain", place: "Tenerife", year: 2024, title: "" },
  { file: "photos/spain-tenerife-3.jpg", country: "Spain", place: "Tenerife", year: 2024, title: "" },
  { file: "photos/china-guizhou-1.jpg", country: "China", place: "Guizhou", year: 2023, title: "" },
  { file: "photos/china-shenyang-1.jpg", country: "China", place: "Shenyang", year: 2023, title: "" },
  { file: "photos/china-shenyang-2.jpg", country: "China", place: "Shenyang", year: 2023, title: "", best: true },
  { file: "photos/france-honfleur-4.jpg", country: "France", place: "Honfleur", year: 2023, title: "" },
  { file: "photos/netherlands-kinderdijk-2.jpg", country: "Netherlands", place: "Kinderdijk", year: 2023, title: "" },
  { file: "photos/egypt-port-ghalib-1.jpg", country: "Egypt", place: "Port Ghalib", year: 2023, title: "", best: true, cover: true },
  { file: "photos/hungary-budapest-1.jpg", country: "Hungary", place: "Budapest", year: 2022, title: "", place_nl: "Boedapest", cover: true },
  { file: "photos/hungary-budapest-2.jpg", country: "Hungary", place: "Budapest", year: 2022, title: "" },
  { file: "photos/netherlands-rotterdam-12.jpg", country: "Netherlands", place: "Rotterdam", year: 2023, title: "", best: true, cover: true },
  { file: "photos/portugal-albufeira-1.jpg", country: "Portugal", place: "Albufeira", year: 2023, title: "" },
  { file: "photos/portugal-albufeira-2.jpg", country: "Portugal", place: "Albufeira", year: 2023, title: "" },
  { file: "photos/egypt-port-ghalib-2.jpg", country: "Egypt", place: "Port Ghalib", year: 2023, title: "" },
  { file: "photos/spain-torremolinos-1.jpg", country: "Spain", place: "Torremolinos", year: 2022, title: "" },
  { file: "photos/portugal-albufeira-3.jpg", country: "Portugal", place: "Albufeira", year: 2023, title: "" },
  { file: "photos/spain-torremolinos-2.jpg", country: "Spain", place: "Torremolinos", year: 2022, title: "", cover: true },
  { file: "photos/united-kingdom-london-1.jpg", country: "United Kingdom", place: "London", year: 2021, title: "", place_nl: "Londen", cover: true },
  { file: "photos/united-kingdom-london-2.jpg", country: "United Kingdom", place: "London", year: 2021, title: "", place_nl: "Londen" },
  { file: "photos/united-kingdom-london-3.jpg", country: "United Kingdom", place: "London", year: 2021, title: "", place_nl: "Londen" },
  { file: "photos/home-4.jpg", country: "Home", place: "", year: 2020, title: "" },
  { file: "photos/home-5.jpg", country: "Home", place: "", year: 2020, title: "" },
];
