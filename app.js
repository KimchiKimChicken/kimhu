/* Site logic — you normally don't need to edit this file. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const root = document.documentElement;

  /* ---------- data ---------- */
  const photos = PHOTOS.map((p, i) => ({ ...p, id: i }));
  const best = photos.filter(p => p.best);
  const countries = [...new Set(photos.map(p => p.country))].sort((a, b) => a.localeCompare(b));
  const caption = p => [p.place, p.country].filter(Boolean).join(", ") + (p.year ? " · " + p.year : "");
  const alt = p => p.title || ("Photo from " + [p.place, p.country].filter(Boolean).join(", "));

  /* ---------- site text ---------- */
  $("siteName").textContent = SITE.name;
  $("siteTag").textContent = SITE.tagline;
  document.title = SITE.name + " " + SITE.tagline;
  $("copy").textContent = "© " + new Date().getFullYear() + " " + SITE.name;
  $("total").textContent = photos.length + " photos · " + countries.length + " countries";
  $("portrait").src = SITE.portrait;
  $("aboutText").innerHTML = SITE.about.map(t => "<p>" + esc(t) + "</p>").join("");
  const g = SITE.gear || {};
  const gList = (h, l) => l && l.length ? `<div><h3>${h}</h3><ul>${l.map(x => "<li>" + esc(x) + "</li>").join("")}</ul></div>` : "";
  $("gear").innerHTML = (g.current?.length || g.past?.length)
    ? `<h3 class="gear-h">My gear</h3><div class="gear-cols">${gList("Current", g.current)}${gList("Shot with in the past", g.past)}</div>` : "";
  $("contact").innerHTML =
    (SITE.contactNote ? `<p class="note">${esc(SITE.contactNote)}</p>` : "") +
    (SITE.email ? `<div><span>Email</span><br><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></div>` : "") +
    (SITE.instagram ? `<div><span>Instagram</span><br><a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${esc(SITE.instagram.replace(/^https?:\/\/(www\.)?/, ""))}</a></div>` : "");

  if (SITE.instagram) {
    const handle = "@" + SITE.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "");
    $("igTop").href = SITE.instagram; $("igTop").hidden = false;
    $("igFoot").href = SITE.instagram; $("igFoot").textContent = handle; $("igFoot").hidden = false;
  }

  /* ---------- contact form (Web3Forms) ---------- */
  const form = $("cform");
  if (!SITE.formKey) form.hidden = true;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const st = $("fStatus"), btn = $("fBtn");
    const name = $("fName").value.trim(), email = $("fEmail").value.trim(), msg = $("fMsg").value.trim();
    st.className = "fmsg err";
    if (!name || !email || !msg) { st.textContent = "Please fill in your name, email and message."; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { st.textContent = "Please check your email address."; return; }
    if ($("fBot").checked) return;   // spam bot
    if (!SITE.formKey || SITE.formKey === "YOUR_ACCESS_KEY_HERE") {
      st.textContent = "The form isn't connected yet — add your Web3Forms key in photos.js."; return;
    }
    btn.disabled = true; st.className = "fmsg"; st.textContent = "Sending…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.formKey, subject: "New message from your photography website",
          from_name: SITE.name + " Photography", name, email, message: msg, botcheck: false
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || "failed");
      form.reset(); st.className = "fmsg ok"; st.textContent = "Thank you! Your message has been sent.";
    } catch (err) {
      st.className = "fmsg err";
      st.textContent = "Sorry, sending didn't work." + (SITE.email ? " You can also email me at " + SITE.email + "." : "");
    } finally { btn.disabled = false; }
  });

  /* ---------- theme toggle ---------- */
  $("mode").addEventListener("click", () => {
    const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
    root.setAttribute("data-mode", next);
    try { localStorage.setItem("mode", next) } catch (e) {}
  });

  /* ---------- gallery rendering ---------- */
  const tile = p => `<figure class="ph" tabindex="0" data-id="${p.id}">
      <img src="${esc(p.file)}" alt="${esc(alt(p))}" loading="lazy">
      <figcaption>${p.title ? esc(p.title) + "<br>" : ""}${esc(caption(p))}</figcaption>
    </figure>`;

  // Showcase
  const heroP = best[0] || photos[0];
  if (heroP) {
    $("hero").dataset.id = heroP.id;
    $("hero").innerHTML = `<img src="${esc(heroP.file)}" alt="${esc(alt(heroP))}"><figcaption>${esc(caption(heroP))}</figcaption>`;
  }
  $("bestGrid").innerHTML = best.slice(1).map(tile).join("");

  // All photos
  let filter = "All";
  const chips = () => {
    const list = ["All", ...countries];
    $("chips").innerHTML = list.map(c => {
      const n = c === "All" ? photos.length : photos.filter(p => p.country === c).length;
      return `<button class="chip" data-c="${esc(c)}" aria-pressed="${c === filter}">${esc(c)}<small>${n}</small></button>`;
    }).join("");
  };
  const currentList = () => {
    const list = photos.filter(p => filter === "All" || p.country === filter);
    const s = $("sort").value;
    if (s === "new") list.sort((a, b) => (b.year || 0) - (a.year || 0) || a.id - b.id);
    if (s === "old") list.sort((a, b) => (a.year || 0) - (b.year || 0) || a.id - b.id);
    if (s === "country") list.sort((a, b) => a.country.localeCompare(b.country) || (a.place || "").localeCompare(b.place || ""));
    return list;
  };
  const renderAll = () => { chips(); $("allGrid").innerHTML = currentList().map(tile).join(""); };
  $("chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    filter = b.dataset.c; renderAll();
  });
  $("sort").addEventListener("change", renderAll);
  renderAll();

  // Countries
  $("landCount").textContent = countries.length + " countries";
  $("lands").innerHTML = countries.map(c => {
    const set = photos.filter(p => p.country === c);
    const cover = set.find(p => p.cover) || set.find(p => p.best) || set[0];
    const years = set.map(p => p.year).filter(Boolean);
    const span = years.length ? (Math.min(...years) === Math.max(...years) ? Math.min(...years) : Math.min(...years) + "–" + Math.max(...years)) : "";
    const places = [...new Set(set.map(p => p.place).filter(Boolean))].join(", ");
    return `<button class="land" data-c="${esc(c)}">
        <div class="img"><img src="${esc(cover.file)}" alt="${esc(alt(cover))}" loading="lazy"></div>
        <h3>${esc(c)}</h3>
        <p>${set.length} photo${set.length === 1 ? "" : "s"}${span ? " · " + span : ""}</p>
        <p>${esc(places)}</p>
      </button>`;
  }).join("");
  $("lands").addEventListener("click", e => {
    const b = e.target.closest(".land"); if (!b) return;
    filter = b.dataset.c; renderAll();
    location.hash = "photos";
  });

  /* ---------- lightbox ---------- */
  let lbList = [], lbIdx = 0, lastFocus = null;
  const show = () => {
    const p = lbList[lbIdx];
    $("lbImg").src = p.file; $("lbImg").alt = alt(p);
    $("lbCap").innerHTML = (p.title ? esc(p.title) + " — " : "") + `<span>${esc(caption(p))}</span>`;
    $("lbNum").textContent = (lbIdx + 1) + " / " + lbList.length;
  };
  const open = (list, id) => {
    lbList = list; lbIdx = Math.max(0, list.findIndex(p => p.id === id));
    lastFocus = document.activeElement;
    show(); $("lb").classList.add("on"); document.body.style.overflow = "hidden"; $("lbClose").focus();
  };
  const close = () => { $("lb").classList.remove("on"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  const step = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; show(); };
  const listFor = el => el.closest("#v-photos") ? currentList() : best.length ? best : photos;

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

  /* ---------- page routing (#showcase, #photos, #countries, #about) ---------- */
  const views = ["showcase", "photos", "countries", "about"];
  const route = () => {
    const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : "showcase";
    views.forEach(n => $("v-" + n).classList.toggle("on", n === v));
    document.querySelectorAll("nav a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + v));
    document.querySelectorAll("nav a[aria-current]").forEach(a => a.setAttribute("aria-current", "page"));
    window.scrollTo(0, 0);
  };
  addEventListener("hashchange", route);
  route();
}
