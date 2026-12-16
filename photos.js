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
    "I started photographing in 2020 with a Samsung camera.",
    "Feel free to look around and explore my proudest creations."
  ],
  gear: {
    current: ["Fujifilm X-T5", "Fujifilm XF 16-50mm f/2.8-4.8 R LM WR", "Fujifilm XF 70-300mm f/4.0-5.6 R LM OIS WR"],
    past: ["Canon EOS 800D", "Canon EOS R"]      // "Shot with in the past"
  },
  contactNote: "For any questions! I will reply as soon as possible.",
  portrait: "photos/norway-bergen-1.jpg",   // replace with a photo of yourself
  email: "your.name@example.com",           // replace with your real email ("" to hide)

  // Contact form: messages are forwarded to your mail by Web3Forms (free).
  // Get a key at web3forms.com → "Create your Access Key" → enter your email → paste the key here.
  // Leave "" to hide the form.
  formKey: "YOUR_ACCESS_KEY_HERE",
  instagram: "https://www.instagram.com/thegirlcapturingmemories/"   // leave "" to hide
};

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
