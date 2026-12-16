/* =========================================================
   All interface text in English (en) and Dutch (nl).
   You can change any wording here. Keep the {n} and {x} parts — they are filled in automatically.
   Your own texts are in settings.js (About), photos.js (captions) and stories.js.
   ========================================================= */
const TEXT = {
  en: {
    "nav.showcase": "Showcase", "nav.photos": "Photos", "nav.countries": "Countries", "nav.stories": "Stories", "nav.about": "About",
    "lang.switch": "Nederlands", "lang.short": "NL",
    "mode": "Switch light / dark mode",
    "showcase.title": "Selected work", "showcase.all": "See all photos →",
    "recent.title": "Recently added",
    "sample": "Sample photos shown — replace them with your own in photos.js",
    "photos.title": "All photos",
    "sort.label": "Sort photos", "sort.new": "Newest first", "sort.old": "Oldest first", "sort.country": "By country",
    "search.label": "Search photos", "search.ph": "Search place, country, year",
    "search.none": "No photos found for “{x}”.", "search.clear": "Clear search",
    "filter.all": "All", "filter.label": "Filter by country",
    "countries.title": "Countries",
    "fact.country_one": "country", "fact.country_other": "countries",
    "fact.place_one": "place", "fact.place_other": "places",
    "fact.photo_one": "photo", "fact.photo_other": "photos",
    "fact.period": "period", "fact.world": "of the world's 195 countries",
    "photos_one": "{n} photo", "photos_other": "{n} photos",
    "map.label": "World map with the countries I photographed highlighted",
    "map.hint": "Zoom with the buttons, a double-click, pinching, or Ctrl/⌘ + scroll. Drag to move around.",
    "map.notfound": "Not found on the map: {x} — check the spelling in photos.js (English country names).",
    "zoom.group": "Map zoom", "zoom.in": "Zoom in", "zoom.out": "Zoom out", "zoom.fit": "Zoom to my countries", "zoom.reset": "Show the whole world",
    "stories.title": "Stories", "stories.back": "← All stories", "stories.read": "Read the story →",
    "about.title": "About me", "about.portrait": "Portrait",
    "gear.title": "My gear", "gear.current": "Current", "gear.past": "Shot with in the past",
    "contact.email": "Email", "contact.instagram": "Instagram",
    "footer.countries_one": "{n} country", "footer.countries_other": "{n} countries",
    "photo.from": "Photo from {x}",
    "lb.label": "Photo viewer", "lb.close": "Close", "lb.prev": "Previous photo", "lb.next": "Next photo"
  },
  nl: {
    "nav.showcase": "Uitgelicht", "nav.photos": "Foto's", "nav.countries": "Landen", "nav.stories": "Verhalen", "nav.about": "Over mij",
    "lang.switch": "English", "lang.short": "EN",
    "mode": "Wissel tussen licht en donker",
    "showcase.title": "Uitgelicht werk", "showcase.all": "Bekijk alle foto's →",
    "recent.title": "Recent toegevoegd",
    "sample": "Voorbeeldfoto's — vervang ze door je eigen foto's in photos.js",
    "photos.title": "Alle foto's",
    "sort.label": "Foto's sorteren", "sort.new": "Nieuwste eerst", "sort.old": "Oudste eerst", "sort.country": "Per land",
    "search.label": "Foto's zoeken", "search.ph": "Zoek plaats, land, jaar",
    "search.none": "Geen foto's gevonden voor “{x}”.", "search.clear": "Zoekopdracht wissen",
    "filter.all": "Alle", "filter.label": "Filter op land",
    "countries.title": "Landen",
    "fact.country_one": "land", "fact.country_other": "landen",
    "fact.place_one": "plaats", "fact.place_other": "plaatsen",
    "fact.photo_one": "foto", "fact.photo_other": "foto's",
    "fact.period": "periode", "fact.world": "van de 195 landen ter wereld",
    "photos_one": "{n} foto", "photos_other": "{n} foto's",
    "map.label": "Wereldkaart met de landen die ik heb gefotografeerd",
    "map.hint": "Zoom met de knoppen, dubbelklikken, knijpen of Ctrl/⌘ + scrollen. Sleep om te verschuiven.",
    "map.notfound": "Niet gevonden op de kaart: {x} — controleer de spelling in photos.js (Engelse landnamen).",
    "zoom.group": "Kaartzoom", "zoom.in": "Inzoomen", "zoom.out": "Uitzoomen", "zoom.fit": "Zoom naar mijn landen", "zoom.reset": "Toon de hele wereld",
    "stories.title": "Verhalen", "stories.back": "← Alle verhalen", "stories.read": "Lees het verhaal →",
    "about.title": "Over mij", "about.portrait": "Portret",
    "gear.title": "Mijn uitrusting", "gear.current": "Nu", "gear.past": "Eerder mee gefotografeerd",
    "contact.email": "E-mail", "contact.instagram": "Instagram",
    "footer.countries_one": "{n} land", "footer.countries_other": "{n} landen",
    "photo.from": "Foto uit {x}",
    "lb.label": "Fotoviewer", "lb.close": "Sluiten", "lb.prev": "Vorige foto", "lb.next": "Volgende foto"
  }
};

/* =========================================================
   DUTCH NAMES FOR PLACES
   Place names in photos.js are written in English. When a visitor switches to Dutch,
   places in this list are shown with their Dutch name. Places that are the same in both
   languages (Amsterdam, Kyoto, Porto …) don't need to be listed.
   Add your own:  "English name": "Dutch name",
   (For one specific photo you can also use  place_nl: "…"  in photos.js.)
   ========================================================= */
const PLACE_NAMES_NL = {
  "Aachen": "Aken",
  "Antwerp": "Antwerpen",
  "Athens": "Athene",
  "Beijing": "Peking",
  "Bruges": "Brugge",
  "Brussels": "Brussel",
  "Bucharest": "Boekarest",
  "Cairo": "Caïro",
  "Cologne": "Keulen",
  "Copenhagen": "Kopenhagen",
  "Dunkirk": "Duinkerke",
  "Geneva": "Genève",
  "Genoa": "Genua",
  "Ghent": "Gent",
  "Gothenburg": "Göteborg",
  "Krakow": "Krakau",
  "Lisbon": "Lissabon",
  "London": "Londen",
  "Mexico City": "Mexico-Stad",
  "Milan": "Milaan",
  "Moscow": "Moskou",
  "Munich": "München",
  "Naples": "Napels",
  "Paris": "Parijs",
  "Prague": "Praag",
  "Saint Petersburg": "Sint-Petersburg",
  "Seoul": "Seoel",
  "Seville": "Sevilla",
  "Strasbourg": "Straatsburg",
  "The Hague": "Den Haag",
  "Tokyo": "Tokio",
  "Turin": "Turijn",
  "Venice": "Venetië",
  "Vienna": "Wenen",
  "Warsaw": "Warschau",
  "Zurich": "Zürich"
};
