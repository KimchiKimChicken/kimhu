/* Site logic — you normally don't need to edit this file. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const root = document.documentElement;
  const store = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };

  /* ---------- language (English / Dutch) ---------- */
  let lang = (() => {
    const saved = store.get("lang");
    if (saved === "en" || saved === "nl") return saved;
    if (SITE.language === "en" || SITE.language === "nl") return SITE.language;
    return /^nl\b/i.test(navigator.language || "") ? "nl" : "en";
  })();
  const t = (k, v = {}) => String((TEXT[lang] && TEXT[lang][k]) ?? TEXT.en[k] ?? k).replace(/\{(\w+)\}/g, (m, x) => v[x] ?? m);
  const tn = (k, n) => t(k + (n === 1 ? "_one" : "_other"), { n });
  const field = (o, k) => (lang === "nl" && o && o[k + "_nl"]) ? o[k + "_nl"] : (o ? o[k] : "");

  // Country names are written in English in photos.js; show them in the visitor's language
  const REGION = {};
  const ALIAS_CODE = {
    "usa": "US", "us": "US", "united states": "US", "united states of america": "US", "america": "US",
    "uk": "GB", "great britain": "GB", "czech republic": "CZ", "holland": "NL", "the netherlands": "NL",
    "türkiye": "TR", "turkiye": "TR", "turkey": "TR", "south korea": "KR", "korea": "KR", "north korea": "KP",
    "russia": "RU", "vietnam": "VN", "ivory coast": "CI", "cote d'ivoire": "CI", "cape verde": "CV", "macau": "MO",
    "hong kong": "HK", "taiwan": "TW", "laos": "LA", "bolivia": "BO", "venezuela": "VE", "iran": "IR", "syria": "SY",
    "tanzania": "TZ", "moldova": "MD", "vatican": "VA", "vatican city": "VA", "uae": "AE", "palestine": "PS",
    "burma": "MM", "myanmar": "MM", "eswatini": "SZ", "swaziland": "SZ", "north macedonia": "MK", "macedonia": "MK",
    "bosnia": "BA", "bosnia and herzegovina": "BA", "dr congo": "CD", "democratic republic of the congo": "CD",
    "east timor": "TL", "micronesia": "FM", "brunei": "BN", "faroe islands": "FO"
  };
  try {
    const dn = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });
    const L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (const a of L) for (const b of L) { const n = dn.of(a + b); if (n) REGION[n.toLowerCase()] = a + b; }
  } catch (e) {}
  const dnCache = {};
  // Groups that aren't countries (e.g. "Home"): own filter and card, not on the map or in the country count
  const GROUPS = (Array.isArray(SITE.groups) ? SITE.groups : []).filter(g => g && g.name);
  const groupOf = c => GROUPS.find(g => String(g.name).trim().toLowerCase() === String(c || "").trim().toLowerCase());
  const cname = c => {
    const g = groupOf(c); if (g) return lang === "nl" && g.name_nl ? g.name_nl : g.name;
    const k = String(c || "").trim().toLowerCase(), code = ALIAS_CODE[k] || REGION[k];
    if (!code || lang === "en" && !ALIAS_CODE[k]) return c;
    try { dnCache[lang] = dnCache[lang] || new Intl.DisplayNames([lang], { type: "region" }); return dnCache[lang].of(code) || c; } catch (e) { return c; }
  };
  const fold = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* ---------- data ---------- */
  const photos = PHOTOS.map((p, i) => ({ ...p, id: i }));
  const byFile = Object.fromEntries(photos.map(p => [p.file, p]));
  const best = photos.filter(p => p.best);
  const countries = [...new Set(photos.map(p => p.country))];
  const realCountries = countries.filter(c => !groupOf(c));          // without groups like "Home"
  const sortedCountries = () => countries.filter(groupOf).sort((a, b) => cname(a).localeCompare(cname(b), lang))
    .concat(realCountries.slice().sort((a, b) => cname(a).localeCompare(cname(b), lang)));   // groups first, then countries A–Z
  // place names: English in photos.js, Dutch from place_nl or the list in translations.js
  const PN = typeof PLACE_NAMES_NL !== "undefined" ? PLACE_NAMES_NL : {};
  const PNfold = Object.fromEntries(Object.entries(PN).map(([k, v]) => [String(k).trim().toLowerCase(), v]));
  const pname = p => !p.place ? "" : lang === "nl" ? (p.place_nl || PNfold[String(p.place).trim().toLowerCase()] || p.place) : p.place;
  const caption = p => [pname(p), cname(p.country)].filter(Boolean).join(", ") + (p.year ? " · " + p.year : "");
  const alt = p => field(p, "title") || t("photo.from", { x: [pname(p), cname(p.country)].filter(Boolean).join(", ") });

  /* ---------- fast loading: small previews in grids, full photos in the viewer ---------- */
  const SIZES = typeof PHOTO_SIZES !== "undefined" ? PHOTO_SIZES : {};
  const thumbOf = p => p.thumb || p.file.replace(/([^/]+)$/, "thumbs/$1");
  const dims = p => { const d = SIZES[p.file]; return d ? ` width="${d[0]}" height="${d[1]}"` : ""; };
  // focus: which part stays visible where a photo is cropped ("top", "bottom left", "50% 30%" …)
  const FOCUS_OK = /^(?:\d{1,3}%|left|right|center|centre|top|bottom)(?: (?:\d{1,3}%|left|right|center|centre|top|bottom))?$/;
  const focusVal = f => {
    f = String(f || "").trim().toLowerCase().replace(/\s+/g, " ").replace(/centre/g, "center");
    return f && FOCUS_OK.test(f) ? f : "";
  };
  const focusCss = f => focusVal(f) ? ` style="object-position:${focusVal(f)}"` : "";
  const img = (p, cls, crop, focus) => `<img src="${esc(thumbOf(p))}" data-full="${esc(p.file)}" alt="${esc(alt(p))}"${dims(p)}${crop ? focusCss(focus ?? p.focus) : ""} loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ""}>`;
  // no preview made yet for a photo? → quietly use the full photo instead
  document.addEventListener("error", e => {
    const el = e.target;
    if (el.tagName === "IMG" && el.dataset.full && !el.dataset.fellBack) { el.dataset.fellBack = "1"; el.src = el.dataset.full; }
  }, true);
  const ready = {};                                  // full photos already downloaded
  const preload = p => { if (!p || ready[p.file]) return; const i = new Image(); i.decoding = "async"; i.onload = () => { ready[p.file] = true; }; i.src = p.file; };

  /* ---------- visitor statistics (GoatCounter) ---------- */
  const GC = String(SITE.goatcounter || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  const gcQueue = [];
  const track = (path, title, event) => {
    if (!GC) return;
    const send = () => window.goatcounter.count({ path, title, event: !!event });
    window.goatcounter && window.goatcounter.count ? send() : gcQueue.push(send);
  };
  if (GC) {
    const s = document.createElement("script");
    s.async = true;
    s.dataset.goatcounter = "https://" + GC + ".goatcounter.com/count";
    s.dataset.goatcounterSettings = '{"no_onload": true}';
    s.src = "https://gc.zgo.at/count.js";
    s.onload = () => gcQueue.splice(0).forEach(f => { try { f() } catch (e) {} });
    document.head.appendChild(s);
    if (SITE.showVisitors) {
      fetch("https://" + GC + ".goatcounter.com/counter/TOTAL.json")
        .then(r => r.ok ? r.json() : null)
        .then(d => { if (d && d.count) { $("visits").textContent = d.count + " visits"; $("visits").hidden = false; } })
        .catch(() => {});
    }
  }

  /* ---------- stories ---------- */
  const STORY_ON = SITE.stories !== false && typeof STORIES !== "undefined" && Array.isArray(STORIES);
  const stories = STORY_ON ? STORIES.filter(s => s && /^[a-z0-9-]+$/i.test(s.id || "")).map(s => ({
    ...s,
    items: (s.photos || []).map(f => byFile[f]).filter(Boolean)          // only photos that are in photos.js
  })).filter(s => s.items.length).sort((a, b) => (b.year || 0) - (a.year || 0) || String(a.title).localeCompare(String(b.title))) : [];
  const storyOf = id => stories.find(s => s.id === id);

  /* ---------- aligned photo rows (every row exactly fills the width, photos never cropped) ---------- */
  const ratioCache = {};
  const ratioOf = p => { const d = SIZES[p.file]; return d ? d[0] / d[1] : (ratioCache[p.file] || 1.5); };
  const grids = new Map();                           // grid element → { list, big }
  const gapPx = () => innerWidth <= 600 ? 6 : Math.round(Math.min(20, Math.max(10, innerWidth * 0.016)));
  const targetH = (W, big) => (W < 560 ? 140 : W < 1000 ? 230 : 290) * (big ? 1.12 : 1);
  const partition = (rs, W, T, gap) => {
    const n = rs.length, cost = new Array(n + 1).fill(Infinity), prev = new Array(n + 1).fill(0);
    cost[0] = 0;
    for (let i = 1; i <= n; i++) {
      let sum = 0;
      for (let j = i; j >= 1 && i - j < 12; j--) {
        sum += rs[j - 1];
        const k = i - j + 1, h = (W - gap * (k - 1)) / sum;
        if (h < T * 0.45 && k > 1) break;
        const c = cost[j - 1] + Math.pow((h - T) / T, 2) * (h > T * 1.8 ? 6 : 1);
        if (c < cost[i]) { cost[i] = c; prev[i] = j - 1; }
      }
    }
    const rows = [];
    for (let i = n; i > 0; i = prev[i]) rows.unshift([prev[i], i]);
    return rows;
  };
  const tile = (p, h, r, capped) => `<figure class="ph" tabindex="0" data-id="${p.id}" style="${capped ? `flex:0 0 ${(r * h).toFixed(2)}px` : `flex:${r.toFixed(4)} 1 0`}">
      ${img(p)}<figcaption>${field(p, "title") ? esc(field(p, "title")) + "<br>" : ""}${esc(caption(p))}</figcaption></figure>`;
  const layout = el => {
    const g = grids.get(el); if (!g) return;
    const W = el.clientWidth; if (!W) { el.dataset.w = 0; return; }   // hidden page: lay out again as soon as it is shown
    el.dataset.w = W;
    if (!g.list.length) { el.innerHTML = ""; return; }
    const gap = gapPx(), T = targetH(W, g.big), rs = g.list.map(ratioOf);
    el.style.setProperty("--gap", gap + "px");
    el.innerHTML = partition(rs, W, T, gap).map(([a, b]) => {
      let sum = 0; for (let i = a; i < b; i++) sum += rs[i];
      let h = (W - gap * (b - a - 1)) / sum; const capped = h > T * 2.2; if (capped) h = T * 2.2;
      return `<div class="jrow" style="height:${h.toFixed(2)}px">${g.list.slice(a, b).map((p, i) => tile(p, h, rs[a + i], capped)).join("")}</div>`;
    }).join("");
  };
  const ro = new ResizeObserver(entries => entries.forEach(en => {
    const el = en.target; if (Math.round(en.contentRect.width) !== +el.dataset.w) layout(el);
  }));
  const setGrid = (el, list, big) => { grids.set(el, { list, big }); if (!el.dataset.obs) { ro.observe(el); el.dataset.obs = 1; } layout(el); };
  // photos without a known size: measure once loaded, then tidy the rows
  let relayoutQ = new Set(), relayoutT = 0;
  document.addEventListener("load", e => {
    const el = e.target; if (el.tagName !== "IMG" || !el.closest(".jrow") || !el.naturalWidth) return;
    const f = el.dataset.full; if (!f || SIZES[f]) return;
    const r = el.naturalWidth / el.naturalHeight;
    if (Math.abs(r - (ratioCache[f] || 1.5)) > 0.02) {
      ratioCache[f] = r; relayoutQ.add(el.closest(".grid"));
      cancelAnimationFrame(relayoutT); relayoutT = requestAnimationFrame(() => { relayoutQ.forEach(layout); relayoutQ = new Set(); });
    }
  }, true);

  /* ---------- fixed texts on the page ---------- */
  const renderStatic = () => {
    root.lang = lang;
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll("[data-t-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.tAria)));
    document.querySelectorAll("[data-t-title]").forEach(el => el.setAttribute("title", t(el.dataset.tTitle)));
    document.querySelectorAll("[data-t-ph]").forEach(el => el.setAttribute("placeholder", t(el.dataset.tPh)));
    document.querySelectorAll("[data-t-alt]").forEach(el => el.setAttribute("alt", t(el.dataset.tAlt)));
    $("langBtn").setAttribute("lang", lang === "en" ? "nl" : "en");
  };

  /* ---------- name, About, footer ---------- */
  const renderSite = () => {
    $("siteName").textContent = SITE.name;
    $("siteTag").textContent = SITE.tagline;
    $("copy").textContent = "© " + new Date().getFullYear() + " " + SITE.name;
    $("total").textContent = tn("photos", photos.length) + " · " + tn("footer.countries", realCountries.length);
    const about = field(SITE, "about") || [];
    $("aboutText").innerHTML = about.map(x => "<p>" + esc(x) + "</p>").join("");
    const g = SITE.gear || {};
    const gList = (h, l) => l && l.length ? `<div><h3>${esc(h)}</h3><ul>${l.map(x => "<li>" + esc(x) + "</li>").join("")}</ul></div>` : "";
    $("gear").innerHTML = (g.current?.length || g.past?.length)
      ? `<h3 class="gear-h">${esc(t("gear.title"))}</h3><div class="gear-cols">${gList(t("gear.current"), g.current)}${gList(t("gear.past"), g.past)}</div>` : "";
    const note = field(SITE, "contactNote");
    $("contact").innerHTML =
      (note ? `<p class="note">${esc(note)}</p>` : "") +
      (SITE.email ? `<div><span>${esc(t("contact.email"))}</span><br><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></div>` : "") +
      (SITE.instagram ? `<div><span>${esc(t("contact.instagram"))}</span><br><a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${esc(SITE.instagram.replace(/^https?:\/\/(www\.)?/, ""))}</a></div>` : "");
  };
  { const pt = $("portrait"), box = pt.parentElement;
    const noPortrait = () => { box.hidden = true; box.closest(".about").classList.add("no-portrait"); };
    if (!SITE.portrait) noPortrait();
    else {
      pt.loading = "lazy"; pt.decoding = "async";
      if (focusVal(SITE.portraitFocus)) pt.style.objectPosition = focusVal(SITE.portraitFocus);
      // the first error (no preview) switches to the full photo; only a second error means both are missing
      pt.addEventListener("error", () => { if (pt.dataset.fullFailed) noPortrait(); else if (pt.dataset.fellBack) pt.dataset.fullFailed = "pending"; });
      pt.dataset.full = SITE.portrait; pt.src = SITE.portrait.replace(/([^/]+)$/, "thumbs/$1");
    } }
  if (SITE.instagram) {
    const handle = "@" + SITE.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "");
    $("igTop").href = SITE.instagram; $("igTop").hidden = false;
    $("igFoot").href = SITE.instagram; $("igFoot").textContent = handle; $("igFoot").hidden = false;
  }

  /* ---------- Showcase ---------- */
  const SAMPLE_FILES = ["netherlands-rotterdam-1", "netherlands-amsterdam-1", "netherlands-kinderdijk-1", "japan-kyoto-1", "japan-tokyo-1", "japan-osaka-1", "italy-rome-1", "italy-venice-1", "portugal-lisbon-1", "portugal-porto-1", "norway-lofoten-1", "norway-bergen-1", "norway-tromso-1"].map(n => "photos/" + n + ".jpg");
  document.querySelectorAll(".sample").forEach(el => { el.hidden = !photos.some(p => SAMPLE_FILES.includes(p.file)); });
  const heroP = photos.find(p => p.hero) || best[0] || photos[0];   // the chosen main photo, else the first Showcase photo
  const heroList = heroP ? [heroP, ...best.filter(p => p !== heroP)] : best;
  const recentN = Math.max(0, Math.min(24, +SITE.recent || 0));
  const recent = photos.slice(-recentN).reverse();
  const renderShowcase = () => {
    if (heroP) {
      $("hero").dataset.id = heroP.id;
      const first = !$("hero").firstChild;
      $("hero").innerHTML = `<img src="${esc(heroP.file)}" alt="${esc(alt(heroP))}"${dims(heroP)}${focusCss(heroP.focus)} ${first && ["", "#showcase"].includes(location.hash) ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><figcaption>${esc(caption(heroP))}</figcaption>`;
    }
    setGrid($("bestGrid"), best.filter(p => p !== heroP), true);
    $("recentWrap").hidden = !(recentN && recent.length);
    if (recentN) setGrid($("recentGrid"), recent);
  };

  /* ---------- All photos: country filter + search + sort ---------- */
  let filter = "All", query = "";
  const storyTitles = p => stories.filter(s => s.items.includes(p)).map(s => s.title + " " + (s.title_nl || "")).join(" ");
  const haystack = p => fold([p.place, p.place_nl, PNfold[String(p.place || "").trim().toLowerCase()], p.country, cname(p.country), p.title, p.title_nl, p.year, storyTitles(p)].join(" "));
  const currentList = () => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    const list = photos.filter(p => (filter === "All" || p.country === filter) && (!words.length || words.every(w => haystack(p).includes(w))));
    const s = $("sort").value;
    if (s === "new") list.sort((a, b) => (b.year || 0) - (a.year || 0) || b.id - a.id);
    if (s === "old") list.sort((a, b) => (a.year || 0) - (b.year || 0) || a.id - b.id);
    if (s === "country") list.sort((a, b) => cname(a.country).localeCompare(cname(b.country), lang) || pname(a).localeCompare(pname(b), lang));
    return list;
  };
  const renderPhotos = () => {
    $("chips").innerHTML = ["All", ...sortedCountries()].map(c => {
      const n = c === "All" ? photos.length : photos.filter(p => p.country === c).length;
      return `<button class="chip" data-c="${esc(c)}" aria-pressed="${c === filter}">${esc(c === "All" ? t("filter.all") : cname(c))}<small>${n}</small></button>`;
    }).join("");
    const list = currentList();
    setGrid($("allGrid"), list);
    $("empty").hidden = !!list.length;
    $("emptyText").textContent = query ? t("search.none", { x: query + (filter !== "All" ? " · " + cname(filter) : "") }) : "";
    $("clearQ").hidden = !query;
  };
  $("chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    filter = b.dataset.c; renderPhotos();
    track("filter/" + filter, "Filter: " + filter, true);
  });
  $("sort").addEventListener("change", renderPhotos);
  let qTrack = 0;
  $("q").addEventListener("input", () => {
    query = $("q").value.trim(); renderPhotos();
    clearTimeout(qTrack);
    if (query.length >= 3) qTrack = setTimeout(() => track("search/" + fold(query), "Search: " + query, true), 1500);
  });
  $("clearQ").addEventListener("click", () => { $("q").value = ""; query = ""; filter = "All"; renderPhotos(); $("q").focus(); });

  /* ---------- Countries: cards + facts ---------- */
  const span = ys => ys.length ? (Math.min(...ys) === Math.max(...ys) ? "" + Math.min(...ys) : Math.min(...ys) + "–" + Math.max(...ys)) : "";
  const renderCountries = () => {
    $("lands").innerHTML = sortedCountries().map(c => {
      const set = photos.filter(p => p.country === c);
      const cover = set.filter(p => p.cover).pop() || set.find(p => p.best) || set[0];   // newest cover wins
      const sp = span(set.map(p => p.year).filter(Boolean));
      const places = [...new Set(set.map(pname).filter(Boolean))].sort((a, b) => a.localeCompare(b, lang)).join(", ");
      return `<button class="land" data-c="${esc(c)}">
          <div class="img">${img(cover, "", true)}</div>
          <h3>${esc(cname(c))}</h3>
          <p>${esc(tn("photos", set.length))}${sp ? " · " + sp : ""}</p>
          <p>${esc(places)}</p>
        </button>`;
    }).join("");
    const places = new Set(photos.map(p => p.place && p.country + "|" + p.place).filter(Boolean));
    const fact = (n, l) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`;
    const sp = span(photos.map(p => p.year).filter(Boolean));
    $("facts").innerHTML =
      fact(realCountries.length, t("fact.country" + (realCountries.length === 1 ? "_one" : "_other"))) +
      fact(places.size, t("fact.place" + (places.size === 1 ? "_one" : "_other"))) +
      fact(photos.length, t("fact.photo" + (photos.length === 1 ? "_one" : "_other"))) +
      (sp ? fact(sp, t("fact.period")) : "") +
      fact((Math.round(realCountries.length / 195 * 1000) / 10).toLocaleString(lang) + "%", t("fact.world"));
  };
  const goCountry = c => { filter = c; query = ""; $("q").value = ""; renderPhotos(); track("country/" + c, "Country: " + c, true); location.hash = "photos"; };
  $("lands").addEventListener("click", e => {
    const b = e.target.closest(".land"); if (!b) return;
    goCountry(b.dataset.c);
  });

  /* ---------- Stories ---------- */
  const storyMeta = s => {
    const c = cname(s.country), same = fold(c) === fold(field(s, "title"));
    return [same ? "" : c, s.year, tn("photos", s.items.length)].filter(Boolean).join(" · ");
  };
  const renderStoryList = () => {
    $("storyList").innerHTML = stories.map(s => {
      const cover = byFile[s.cover] || s.items.find(p => p.file === s.cover) || s.items[0];
      const text = field(s, "text"), first = Array.isArray(text) ? text[0] || "" : String(text || "");
      const ex = first.length > 160 ? first.slice(0, 157).replace(/\s+\S*$/, "") + "…" : first;
      return `<a class="story-card" href="#story-${esc(s.id)}">
          <div class="img">${img(cover, "", true, s.focus ?? cover.focus)}</div>
          <div class="sc-txt"><h3>${esc(field(s, "title"))}</h3><p class="meta">${esc(storyMeta(s))}</p>
          ${ex ? `<p>${esc(ex)}</p>` : ""}<span class="more">${esc(t("stories.read"))}</span></div>
        </a>`;
    }).join("");
  };
  let curStory = null;
  const renderStory = () => {
    const s = curStory; if (!s) return;
    $("storyTitle").textContent = field(s, "title");
    $("storyMeta").textContent = storyMeta(s);
    const text = field(s, "text");
    $("storyText").innerHTML = (Array.isArray(text) ? text : [text]).filter(Boolean).map(x => "<p>" + esc(x) + "</p>").join("");
    setGrid($("storyGrid"), s.items);
  };
  $("navStories").hidden = !stories.length;

  /* ---------- world map ---------- */
  // Other ways people write country names → the name used on the map
  const ALIAS = {
    "usa": "United States of America", "us": "United States of America", "united states": "United States of America", "america": "United States of America",
    "uk": "United Kingdom", "great britain": "United Kingdom", "england": "United Kingdom", "scotland": "United Kingdom", "wales": "United Kingdom", "northern ireland": "United Kingdom",
    "czech republic": "Czechia", "holland": "Netherlands", "the netherlands": "Netherlands", "türkiye": "Turkey", "turkiye": "Turkey",
    "bosnia and herzegovina": "Bosnia and Herz.", "bosnia": "Bosnia and Herz.", "north macedonia": "Macedonia", "dominican republic": "Dominican Rep.",
    "ivory coast": "Côte d'Ivoire", "cote d'ivoire": "Côte d'Ivoire", "eswatini": "eSwatini", "swaziland": "eSwatini", "uae": "United Arab Emirates",
    "korea": "South Korea", "republic of korea": "South Korea", "vatican city": "Vatican", "faroe islands": "Faeroe Is.",
    "democratic republic of the congo": "Dem. Rep. Congo", "dr congo": "Dem. Rep. Congo", "central african republic": "Central African Rep.",
    "south sudan": "S. Sudan", "equatorial guinea": "Eq. Guinea", "solomon islands": "Solomon Is.", "falkland islands": "Falkland Is.",
    "cape verde": "Cabo Verde", "burma": "Myanmar", "czech": "Czechia", "russian federation": "Russia", "macau": "Macao",
    "antigua and barbuda": "Antigua and Barb.", "saint kitts and nevis": "St. Kitts and Nevis", "saint vincent and the grenadines": "St. Vin. and Gren.",
    "cayman islands": "Cayman Is.", "french polynesia": "Fr. Polynesia", "tahiti": "Fr. Polynesia", "western sahara": "W. Sahara", "east timor": "Timor-Leste"
  };
  let renderMapLabels = () => {};
  if (typeof WORLD !== "undefined") {
    const mapName = c => {
      if (WORLD.shapes[c] || WORLD.dots[c]) return c;
      const a = ALIAS[c.trim().toLowerCase()];
      if (a) return a;
      return Object.keys(WORLD.shapes).concat(Object.keys(WORLD.dots)).find(n => n.toLowerCase() === c.trim().toLowerCase()) || null;
    };
    const visited = {}, unknown = [];
    realCountries.forEach(c => { const m = mapName(c); if (m) (visited[m] = visited[m] || []).push(c); else unknown.push(c); });
    const svg = $("map");
    svg.setAttribute("viewBox", `0 0 ${WORLD.w} ${WORLD.h}`);
    const label = m => visited[m].map(cname).join(", ");
    const count = m => visited[m].reduce((n, c) => n + photos.filter(p => p.country === c).length, 0);
    svg.innerHTML =
      Object.entries(WORLD.shapes).map(([n, d]) => visited[n]
        ? `<path d="${d}" class="on" tabindex="0" data-m="${esc(n)}"><title></title></path>`
        : `<path d="${d}"/>`).join("") +
      Object.entries(WORLD.dots).filter(([n]) => visited[n]).map(([n, [x, y]]) =>
        `<circle cx="${x}" cy="${y}" r="5" class="on dot" tabindex="0" data-m="${esc(n)}"><title></title></circle>`).join("");
    renderMapLabels = () => {
      svg.querySelectorAll("[data-m] title").forEach(tt => { tt.textContent = label(tt.parentNode.dataset.m); });
      $("mapnote").hidden = !unknown.length;
      $("mapnote").textContent = unknown.length ? t("map.notfound", { x: unknown.join(", ") }) : "";
    };
    const tip = $("tip"), wrap = $("mapwrap");
    const showTip = (el, x, y) => {
      const m = el.dataset.m;
      tip.textContent = label(m) + " · " + tn("photos", count(m));
      tip.hidden = false;
      const r = wrap.getBoundingClientRect();
      tip.style.left = Math.min(Math.max(x - r.left, 60), r.width - 60) + "px";
      tip.style.top = (y - r.top) + "px";
    };
    const pts = new Map(); let start = null;
    svg.addEventListener("pointermove", e => {
      const el = e.target.closest("#map [data-m]");
      if (el && e.pointerType === "mouse" && !pts.size) showTip(el, e.clientX, e.clientY); else tip.hidden = true;
    });
    svg.addEventListener("pointerleave", () => { tip.hidden = true; });
    svg.addEventListener("focusin", e => {
      const el = e.target.closest("#map [data-m]"); if (!el) return;
      const b = el.getBoundingClientRect(); showTip(el, b.left + b.width / 2, b.top);
    });
    svg.addEventListener("focusout", () => { tip.hidden = true; });
    const pick = el => { tip.hidden = true; goCountry(visited[el.dataset.m][0]); };

    /* --- zoom & pan --- */
    const W = WORLD.w, H = WORLD.h, MAXZ = 14;
    let view = { x: 0, y: 0, w: W, h: H }, anim = 0, moved = false;
    const small = matchMedia("(max-width:600px)");
    const clampView = v => {
      const w = Math.min(W, Math.max(W / MAXZ, v.w)), h = w * H / W;
      return { w, h, x: Math.min(W - w, Math.max(0, v.x)), y: Math.min(H - h, Math.max(0, v.y)) };
    };
    const apply = () => {
      svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
      const r = (small.matches ? 9 : 5) * view.w / W * (W / svg.clientWidth || 1);
      svg.querySelectorAll(".dot").forEach(c => c.setAttribute("r", Math.max(r, 0.4)));
      const z = W / view.w;
      svg.classList.toggle("zoomed", z > 1.01);
      $("zIn").disabled = z >= MAXZ - 0.01; $("zOut").disabled = $("zReset").disabled = z <= 1.01;
    };
    const setView = (v, smooth) => {
      v = clampView(v); cancelAnimationFrame(anim);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!smooth || reduce) { view = v; apply(); return; }
      const from = { ...view }, t0 = performance.now(), D = 380;
      const tick = now => {
        const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
        view = { x: from.x + (v.x - from.x) * e, y: from.y + (v.y - from.y) * e, w: from.w + (v.w - from.w) * e, h: from.h + (v.h - from.h) * e };
        apply(); if (k < 1) anim = requestAnimationFrame(tick);
      };
      anim = requestAnimationFrame(tick);
    };
    const toMap = (cx, cy) => { const b = svg.getBoundingClientRect(); return [view.x + (cx - b.left) / b.width * view.w, view.y + (cy - b.top) / b.height * view.h]; };
    const zoomAt = (f, cx, cy, smooth) => {
      const b = svg.getBoundingClientRect();
      if (cx == null) { cx = b.left + b.width / 2; cy = b.top + b.height / 2; }
      const [mx, my] = toMap(cx, cy), w = Math.min(W, Math.max(W / MAXZ, view.w / f)), h = w * H / W;
      setView({ x: mx - (cx - b.left) / b.width * w, y: my - (cy - b.top) / b.height * h, w, h }, smooth);
    };
    const fitVisited = (instant) => {
      const els = [...svg.querySelectorAll("[data-m]")]; if (!els.length) return;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      els.forEach(el => { const bb = el.getBBox(); x0 = Math.min(x0, bb.x); y0 = Math.min(y0, bb.y); x1 = Math.max(x1, bb.x + bb.width); y1 = Math.max(y1, bb.y + bb.height); });
      const w = Math.max((x1 - x0) * 1.25, (y1 - y0) * 1.25 * W / H, W / MAXZ * 1.5);
      setView({ x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - w * H / W / 2, w, h: w * H / W }, instant !== true);
    };
    $("zIn").addEventListener("click", () => zoomAt(1.8, null, null, true));
    $("zOut").addEventListener("click", () => zoomAt(1 / 1.8, null, null, true));
    $("zFit").addEventListener("click", () => fitVisited());
    $("zReset").addEventListener("click", () => setView({ x: 0, y: 0, w: W, h: H }, true));
    svg.addEventListener("dblclick", e => { e.preventDefault(); zoomAt(e.shiftKey ? 1 / 2 : 2, e.clientX, e.clientY, true); });
    svg.addEventListener("wheel", e => {
      if (!(e.ctrlKey || e.metaKey)) return;          // plain scrolling keeps scrolling the page
      e.preventDefault(); tip.hidden = true;
      zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0025)), e.clientX, e.clientY);
    }, { passive: false });

    // drag to pan (mouse / one finger), pinch to zoom (two fingers)
    const pinchInfo = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; };
    svg.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = false; cancelAnimationFrame(anim);
      start = pts.size === 2 ? { view: { ...view }, ...pinchInfo() } : { view: { ...view }, x: e.clientX, y: e.clientY };
    });
    svg.addEventListener("pointermove", e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const b = svg.getBoundingClientRect();
      if (pts.size === 2 && start.d) {
        const p = pinchInfo(), f = p.d / start.d;
        const w = Math.min(W, Math.max(W / MAXZ, start.view.w / f)), h = w * H / W;
        const mx = start.view.x + (start.cx - b.left) / b.width * start.view.w, my = start.view.y + (start.cy - b.top) / b.height * start.view.h;
        view = clampView({ x: mx - (p.cx - b.left) / b.width * w, y: my - (p.cy - b.top) / b.height * h, w, h }); apply();
        moved = true; tip.hidden = true;
      } else if (pts.size === 1 && view.w < W - 0.5) {
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (!moved && Math.hypot(dx, dy) < 5) return;
        if (!moved) { try { svg.setPointerCapture(e.pointerId) } catch (er) {} }
        moved = true; tip.hidden = true; svg.classList.add("dragging");
        view = clampView({ ...start.view, x: start.view.x - dx / b.width * start.view.w, y: start.view.y - dy / b.height * start.view.h }); apply();
      }
    });
    const endPt = e => {
      pts.delete(e.pointerId); svg.classList.remove("dragging");
      if (pts.size === 1) { const [p] = pts.values(); start = { view: { ...view }, x: p.x, y: p.y }; }
    };
    svg.addEventListener("pointerup", endPt);
    svg.addEventListener("pointercancel", endPt);
    small.addEventListener("change", apply);
    addEventListener("resize", apply);
    apply();
    // On phones the whole world is small: start zoomed to the countries you photographed
    if (small.matches) {
      const st = () => { if (svg.clientWidth) { fitVisited(true); } };
      if (location.hash === "#countries") requestAnimationFrame(st);
      else addEventListener("hashchange", function once() { if (location.hash === "#countries") { removeEventListener("hashchange", once); requestAnimationFrame(st); } });
    }
    svg.addEventListener("click", e => {
      if (moved) { moved = false; return; }           // that was a drag, not a click
      const el = e.target.closest("#map [data-m]"); if (el) pick(el);
    });
    svg.addEventListener("keydown", e => { const el = e.target.closest("#map [data-m]"); if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(el); } });
  } else {
    $("mapwrap").hidden = true;
  }

  /* ---------- lightbox ---------- */
  let lbList = [], lbIdx = 0, lastFocus = null, lbCur = null;
  // give the viewer image a fixed size, so the switch from preview to full photo never makes it jump
  const fitLb = () => {
    const li = $("lbImg"), p = lbCur; if (!p) return;
    const d = SIZES[p.file] || (li.naturalWidth && [li.naturalWidth, li.naturalHeight]);
    if (!d) { li.style.width = li.style.height = ""; li.addEventListener("load", fitLb, { once: true }); return; }
    const narrow = innerWidth <= 600, stage = li.parentElement;
    const aw = (stage.clientWidth || innerWidth - (narrow ? 0 : 24)) - (narrow ? 0 : 96), ah = innerHeight - (narrow ? 130 : 140);
    const r = d[0] / d[1], natW = SIZES[p.file] ? d[0] : Infinity;
    const w = Math.max(40, Math.min(aw, ah * r, natW));
    li.style.width = Math.round(w) + "px"; li.style.height = Math.round(w / r) + "px";
  };
  addEventListener("resize", fitLb);
  const lbCaption = () => {
    const p = lbList[lbIdx]; if (!p) return;
    $("lbImg").alt = alt(p);
    $("lbCap").innerHTML = (field(p, "title") ? esc(field(p, "title")) + " — " : "") + `<span>${esc(caption(p))}</span>`;
    $("lbNum").textContent = (lbIdx + 1) + " / " + lbList.length;
  };
  const show = () => {
    const p = lbList[lbIdx];
    const li = $("lbImg"), idx = lbIdx;
    lbCur = p; fitLb();
    if (ready[p.file]) { li.src = p.file; }
    else {
      li.src = thumbOf(p);                           // the small preview is usually already loaded → shows instantly
      li.dataset.full = p.file; li.dataset.fellBack = "";
      const full = new Image(); full.decoding = "async";
      full.onload = () => { ready[p.file] = true; if (lbIdx === idx && $("lb").classList.contains("on")) li.src = p.file; };
      full.src = p.file;
    }
    preload(lbList[(lbIdx + 1) % lbList.length]);    // next and previous are ready before you click
    preload(lbList[(lbIdx - 1 + lbList.length) % lbList.length]);
    lbCaption();
    track("photo/" + p.file.split("/").pop().replace(/\.[^.]+$/, ""), "Photo: " + caption(p), true);
  };
  const open = (list, id) => {
    lbList = list; lbIdx = Math.max(0, list.findIndex(p => p.id === id));
    lastFocus = document.activeElement;
    show(); $("lb").classList.add("on"); fitLb(); document.body.style.overflow = "hidden"; $("lbClose").focus();
  };
  const close = () => { $("lb").classList.remove("on"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  const step = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; show(); };
  const listFor = el => { if (el.classList.contains("hero")) return heroList.length ? heroList : photos; const g = grids.get(el.closest(".grid")); return g ? g.list : photos; };

  document.addEventListener("click", e => {
    const f = e.target.closest(".ph, .hero"); if (!f || f.dataset.id == null) return;
    open(listFor(f), +f.dataset.id);
  });
  document.addEventListener("keydown", e => {
    if ($("lb").classList.contains("on")) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      return;
    }
    const f = e.target.closest && e.target.closest(".ph");
    if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(listFor(f), +f.dataset.id); }
  });
  $("lbClose").addEventListener("click", close);
  $("lbPrev").addEventListener("click", () => step(-1));
  $("lbNext").addEventListener("click", () => step(1));
  $("lb").addEventListener("click", e => { if (e.target.id === "lb" || e.target.classList.contains("lb-stage")) close(); });
  let tx = null;
  $("lb").addEventListener("touchstart", e => { tx = e.touches[0].clientX }, { passive: true });
  $("lb").addEventListener("touchend", e => {
    if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  /* ---------- light / dark ---------- */
  $("mode").addEventListener("click", () => {
    const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
    root.setAttribute("data-mode", next);
    store.set("mode", next);
  });

  /* ---------- render everything (again after switching language) ---------- */
  const renderAll = () => {
    renderStatic(); renderSite(); renderShowcase(); renderPhotos(); renderCountries(); renderMapLabels();
    if (stories.length) { renderStoryList(); renderStory(); }
    if ($("lb").classList.contains("on")) lbCaption();
  };
  $("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "nl" : "en";
    store.set("lang", lang);
    renderAll();
    track("lang/" + lang, "Language: " + lang, true);
  });

  /* ---------- page routing (#showcase, #photos, #countries, #stories, #story-…, #about) ---------- */
  const views = ["showcase", "photos", "countries", "stories", "story", "about"];
  const route = () => {
    const h = location.hash.slice(1);
    let v = views.includes(h) ? h : "showcase";
    if (h.startsWith("story-") && storyOf(h.slice(6))) { v = "story"; curStory = storyOf(h.slice(6)); }
    if ((v === "stories" || v === "story") && !stories.length) v = "showcase";
    if (v === "story" && !h.startsWith("story-")) v = "stories";
    views.forEach(n => $("v-" + n).classList.toggle("on", n === v));
    if (v === "story") renderStory();
    const navV = v === "story" ? "stories" : v;
    document.querySelectorAll("nav a").forEach(a => {
      if (a.getAttribute("href") === "#" + navV) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    track(v === "story" ? "/story/" + curStory.id : "/" + (v === "showcase" ? "" : v), v === "story" ? "Story: " + curStory.title : t("nav." + navV));
  };
  renderAll();
  addEventListener("hashchange", route);
  route();
}
