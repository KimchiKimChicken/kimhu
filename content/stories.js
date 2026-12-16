/* =========================================================
   SHORT STORIES PER TRIP
   Don't want stories? Set  stories: false  in settings.js — the Stories page disappears completely.

   Each story:
   id       → short name for the link, only letters, numbers and hyphens (e.g. "japan-2024")
   title    → title in English          title_nl → title in Dutch (optional)
   country  → shown under the title (English name, translated automatically)
   year     → shown under the title
   cover    → photo used on the Stories page (optional; otherwise the first photo)
   focus    → optional, which part of the cover stays visible (like focus in photos.js)
   text     → paragraphs in English     text_nl  → paragraphs in Dutch (optional)
   photos   → the photos in this story, in order (same file paths as in photos.js — a photo must be in photos.js to show up here)
   ========================================================= */
const STORIES = [
  // Sample stories — replace these with your own
  {
    id: "japan-2024",
    title: "Japan", title_nl: "Japan",
    country: "Japan", year: 2024,
    cover: "photos/japan-kyoto-1.jpg",
    text: [
      "Sample story — write a few sentences about this trip here: where you went, what you saw and what you remember most.",
      "A second paragraph is optional."
    ],
    text_nl: [
      "Voorbeeldverhaal — schrijf hier een paar zinnen over deze reis: waar je was, wat je zag en wat je het meest is bijgebleven.",
      "Een tweede alinea is optioneel."
    ],
    photos: ["photos/japan-kyoto-1.jpg", "photos/japan-tokyo-1.jpg", "photos/japan-osaka-1.jpg"]
  },
  {
    id: "norway-2025",
    title: "Norway", title_nl: "Noorwegen",
    country: "Norway", year: 2025,
    cover: "photos/norway-lofoten-1.jpg",
    text: ["Sample story — write a few sentences about this trip here."],
    text_nl: ["Voorbeeldverhaal — schrijf hier een paar zinnen over deze reis."],
    photos: ["photos/norway-lofoten-1.jpg", "photos/norway-bergen-1.jpg", "photos/norway-tromso-1.jpg"]
  }
];
