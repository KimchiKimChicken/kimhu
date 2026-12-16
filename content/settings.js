/* =========================================================
   SETTINGS — your name, About text, links and on/off switches.
   (The photo list is in photos.js, stories in stories.js, interface wording in translations.js.)
   ========================================================= */

const SITE = {
  name: "Kim Hu",
  tagline: "Photography",
  // About text — taken from kimhu.me
  about: [
    "I study Architectural and Construction Engineering, class of 2028.",
    "I started doing photography in 2020 with a Samsung camera.",
    "Feel free to look around and explore my proudest creations."
  ],
  // The About text in Dutch (shown when a visitor switches to NL)
  about_nl: [
    "Ik studeer bouwkunde en studeer af in 2028.",
    "Ik ben in 2020 begonnen met fotografie met een Samsung-camera."
  ],
  gear: {
    current: ["Fujifilm X-T5", "Fujifilm XF 16-50mm f/2.8-4.8 R LM WR", "Fujifilm XF 70-300mm f/4.0-5.6 R LM OIS WR"],
    past: ["Canon EOS 800D", "Canon EOS R"]      // "Shot with in the past"
  },
  contactNote: "For any questions! I will reply as soon as possible.",
  contactNote_nl: "Voor al je vragen! Ik reageer zo snel mogelijk.",
  portrait: "photos/me.jpg",   // replace with a photo of yourself
  portraitFocus: "",                         // optional, e.g. "top" to keep your face in view (works like focus below)
  email: "kim@kimhu.me",                    // shown on the About page ("" = not shown)

  // Visitor statistics: GoatCounter (free, no cookies). Sign up at goatcounter.com,
  // choose a code (e.g. "kimhu" → kimhu.goatcounter.com) and put that code here. "" = off.
  goatcounter: "kimchikimchicken",
  showVisitors: false,  // false = visitors never see any statistics; only you, in your GoatCounter dashboard
                        // (true would show the total visits in the footer — that also needs
                        //  "Allow adding visitor counts on your website" turned on in GoatCounter's settings)
  instagram: "https://www.instagram.com/thegirlcapturingmemories/",  // leave "" to hide

  groups: [
  { name: "Home", name_nl: "Thuis" }
], 
  language: "auto",   // "auto" = Dutch for visitors whose browser is in Dutch, otherwise English; or "en" / "nl"
  recent: 6,          // how many photos "Recently added" shows on the Showcase page (0 = hide)
  stories: true       // true = show the Stories page (texts are in stories.js); false = no stories at all
};
