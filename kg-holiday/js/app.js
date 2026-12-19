// =====================================================================
//  ELARIS – TRAVEL & HOLIDAYS · App logic
//  Content lives in js/data.js. This file builds the page from it.
// =====================================================================
(() => {
  // ---------- STATE ----------
  const state = {
    currency: "INR",
    heroIdx: 0,
    expMode: "luxe",
    expStyle: "all",
    expSearch: "",
    expSort: "featured",
    destIdx: 0,
    unit: "C",
    tierIdx: 1,
    calcGuests: 2,
    calcInf: 9,
    resBrand: "all",
    resRating: "all",
    resLoc: "all",
    launchTab: "all",
    neffWater: "all",
    neffType: "all",
    cordGal: "all",
    port: "all",
    venue: "all",
    hotelTab: "all",
    hotelSearch: "",
    hotelSort: "savings",
    archIdx: 0,
    galTab: "all",
    holds: loadHolds(),
  };

  // ---------- HELPERS ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function money(inr) {
    const c = RATES[state.currency];
    return c.symbol + Math.round(inr * c.rate).toLocaleString(c.locale);
  }
  function img(src, alt) {
    return `<img src="${src}" alt="${alt.replace(/"/g, "&quot;")}" loading="lazy" onerror="this.classList.add('img-fail')" />`;
  }
  function waLink(msg) {
    return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
  }
  function openWa(msg) {
    window.open(waLink(msg), "_blank", "noopener");
  }
  function list(items) {
    return items.map((i) => `<li>${i}</li>`).join("");
  }
  function cToF(c) {
    return Math.round((c * 9) / 5 + 32);
  }
  function temp(c) {
    return state.unit === "C" ? `${c}°C` : `${cToF(c)}°F`;
  }
  function loadHolds() {
    try {
      return JSON.parse(localStorage.getItem("elaris_holds") || "[]");
    } catch (e) {
      return [];
    }
  }
  function saveHolds() {
    try {
      localStorage.setItem("elaris_holds", JSON.stringify(state.holds));
    } catch (e) {}
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3000);
  }

  function prefill(service, notes) {
    const sel = $("#inqService");
    const match = [...sel.options].find((o) => o.text === service);
    if (match) sel.value = match.text;
    if (notes) $("#inqNotes").value = notes;
    $("#contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#inqName").focus({ preventScroll: true }), 700);
  }

  function setActive(container, btn) {
    $$(".pill", container).forEach((b) =>
      b.classList.toggle("active", b === btn),
    );
  }

  // =====================================================================
  //  CAROUSEL ENGINE — every [data-carousel] becomes a slider
  // =====================================================================
  function initCarousel(root) {
    if (root._ready) return;
    root._ready = true;
    const track = $(".car-track", root);
    const prev = $(".prev", root);
    const next = $(".next", root);
    const bar = $(".car-progress span", root);
    const nav = $(".car-nav", root);
    track.tabIndex = 0;

    const stepSize = () => {
      const first = track.children[0];
      if (!first) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const w = first.offsetWidth + gap;
      const perView = Math.max(1, Math.floor((track.clientWidth + gap) / w));
      return perView * w;
    };
    const atEnd = () =>
      track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 4) {
        nav.style.visibility = "hidden";
        return;
      }
      nav.style.visibility = "visible";
      bar.style.width = (track.clientWidth / track.scrollWidth) * 100 + "%";
      bar.style.left = (track.scrollLeft / track.scrollWidth) * 100 + "%";
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = atEnd();
    };

    prev.addEventListener("click", () => track.scrollBy({ left: -stepSize() }));
    next.addEventListener("click", () => track.scrollBy({ left: stepSize() }));
    track.addEventListener("scroll", update, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") track.scrollBy({ left: stepSize() });
      if (e.key === "ArrowLeft") track.scrollBy({ left: -stepSize() });
    });

    // Mouse drag (touch uses native swipe)
    let down = false,
      startX = 0,
      startLeft = 0,
      moved = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest("button, a, input, select, label")) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = track.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) {
        moved = true;
        track.classList.add("dragging");
      }
      if (moved) track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) setTimeout(() => track.classList.remove("dragging"), 0);
    });

    // Autoplay (only for carousels with data-autoplay)
    const ms = Number(root.dataset.autoplay || 0);
    if (ms) {
      let hover = false;
      root.addEventListener("mouseenter", () => (hover = true));
      root.addEventListener("mouseleave", () => (hover = false));
      setInterval(() => {
        if (hover || document.hidden) return;
        const r = root.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        if (atEnd()) track.scrollTo({ left: 0 });
        else track.scrollBy({ left: stepSize() });
      }, ms);
    }

    root._update = update;
    root._reset = () => {
      track.style.scrollBehavior = "auto";
      track.scrollLeft = 0;
      track.style.scrollBehavior = "";
      requestAnimationFrame(update);
    };
    window.addEventListener("resize", update);
    requestAnimationFrame(update);
  }
  function refreshCarousel(trackEl) {
    const root = trackEl.closest("[data-carousel]");
    if (!root) return;
    initCarousel(root);
    root._reset();
  }
  function updateCarouselsIn(el) {
    $$("[data-carousel]", el).forEach((c) => c._update && c._update());
  }

  // =====================================================================
  //  1. HERO
  // =====================================================================
  let heroTimer;
  function renderHero() {
    $("#heroSlides").innerHTML = HERO_SLIDES.map(
      (s, i) =>
        `<div class="hero-slide ${i === 0 ? "active" : ""}">${img(s.img, s.kicker)}</div>`,
    ).join("");
    $("#heroDots").innerHTML = HERO_SLIDES.map(
      (s, i) =>
        `<button class="${i === 0 ? "active" : ""}" data-i="${i}" aria-label="Slide ${i + 1}"></button>`,
    ).join("");
    $("#climateTicker").innerHTML = CLIMATE_TICKER.map(
      ([p, t]) => `<span><b>${p}</b> ${t}</span>`,
    ).join("<span>·</span>");
    goHero(0);
  }
  function goHero(i) {
    const n = HERO_SLIDES.length;
    state.heroIdx = (i + n) % n;
    $$(".hero-slide").forEach((s, k) =>
      s.classList.toggle("active", k === state.heroIdx),
    );
    $$("#heroDots button").forEach((d, k) =>
      d.classList.toggle("active", k === state.heroIdx),
    );
    const kicker = $("#heroKicker");
    kicker.style.opacity = 0;
    setTimeout(() => {
      kicker.textContent = HERO_SLIDES[state.heroIdx].kicker;
      kicker.style.opacity = 1;
    }, 250);
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goHero(state.heroIdx + 1), 6500);
  }

  // =====================================================================
  //  2. ABOUT
  // =====================================================================
  function renderAbout() {
    const h = HIGHLIGHT;
    const im = $("#highlightImg");
    im.src = h.img;
    im.onerror = () => im.classList.add("img-fail");
    $("#highlightCard").innerHTML = `
      <h4>${h.title}</h4>
      <p>${h.sub}</p>
      <dl>
        <dt>Destination</dt><dd>${h.place}</dd>
        <dt>Weather</dt><dd>${h.weather}</dd>
        <dt>Best Time</dt><dd>${h.bestTime}</dd>
      </dl>`;
    $("#aboutFeatures").innerHTML = ABOUT_FEATURES.map(
      ([t, s, ic], i) =>
        `<div class="feature" style="--i:${i}"><i>${ic}</i><div><strong>${t}</strong><small>${s}</small></div></div>`,
    ).join("");
    setupAboutAnimations();
  }

  // ----- About section animations -----
  function setupAboutAnimations() {
    const sec = $("#about");
    if (!sec || sec.dataset.anim) return;
    sec.dataset.anim = "1";
    sec.classList.add("ab-anim");
    // stop the generic fade so our own animation runs
    $$(".reveal", sec).forEach((el) => el.classList.remove("reveal"));

    const visual = $(".about-visual", sec);
    const textCol = visual.nextElementSibling;
    textCol.classList.add("ab-text");

    // heading: split into words that rise one by one
    const h2 = $(".section-title", textCol);
    h2.innerHTML = h2.textContent
      .trim()
      .split(/\s+/)
      .map(
        (w, i) =>
          `<span class="ab-word"><span style="--i:${i}">${w}</span></span>`,
      )
      .join(" ");
    $$(".eyebrow, .lead, .muted, .about-quote", textCol).forEach((el, i) => {
      el.classList.add("ab-fade");
      el.style.setProperty("--d", i);
    });

    // highlight card rows
    $$("#highlightCard dt, #highlightCard dd", sec).forEach((el, i) =>
      el.style.setProperty("--i", Math.floor(i / 2)),
    );

    // gold sparkles + light sweep on the photo
    const fx = document.createElement("div");
    fx.className = "ab-fx";
    fx.innerHTML =
      '<span class="ab-sweep"></span>' +
      Array.from(
        { length: 14 },
        (_, i) =>
          `<i style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 90}%;--t:${4 + (i % 5)}s;--dl:${(i % 7) * 0.6}s"></i>`,
      ).join("");
    visual.insertBefore(fx, $(".highlight-card", visual));

    // play when the section comes into view
    const io = new IntersectionObserver(
      (en) => {
        if (en[0].isIntersecting) {
          sec.classList.add("ab-in");
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(sec);

    // 3D tilt of the photo with the mouse
    if (matchMedia("(hover: hover)").matches) {
      visual.addEventListener("mousemove", (e) => {
        const r = visual.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        visual.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
        visual.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
        visual.style.setProperty("--mx", `${(x * -18).toFixed(1)}px`);
        visual.style.setProperty("--my", `${(y * -18).toFixed(1)}px`);
      });
      visual.addEventListener("mouseleave", () => {
        ["--rx", "--ry", "--mx", "--my"].forEach((v) =>
          visual.style.removeProperty(v),
        );
      });
    }
  }

  // =====================================================================
  //  3. EXPERIENCES (Domestic Luxe + College IV + All Experiences)
  // =====================================================================
  const CAT_MODES = ["all", "leisure", "bespoke", "corporate"];

  function renderExperiences() {
    const mode = state.expMode;
    const isLuxe = mode === "luxe";
    const isIV = mode === "iv";
    const isCat = CAT_MODES.includes(mode);
    const q = state.expSearch.trim().toLowerCase();

    // ----- header texts -----
    $("#expEyebrow").textContent = "Bespoke Curation & Domestic Luxury";
    $("#expTitle").textContent = "Experiences Beyond Ordinary";
    $("#expSub").textContent =
      "Explore our premier Indian domestic luxury itineraries spanning Munnar, Udaipur, Coorg, Ladakh, Shimla, and Hampi, alongside world-class bespoke holiday portfolios.";
    renderIvPanel(isIV);
    $("#expCarousel").classList.toggle("four-up", isCat);

    // ----- pick + filter + sort items -----
    let items;
    if (isCat) {
      items = EXP_CATEGORIES.filter(
        (c) => mode === "all" || c.group === mode,
      ).filter(
        (c) =>
          !q || [c.name, c.badge, c.desc].join(" ").toLowerCase().includes(q),
      );
      if (state.expSort === "price-asc") items.sort((a, b) => a.from - b.from);
      if (state.expSort === "price-desc") items.sort((a, b) => b.from - a.from);
    } else {
      const src = isLuxe ? LUXE_DATA : IV_DATA;
      items = src.filter((it) => {
        if (!q) return true;
        return [
          it.title,
          it.state,
          it.city || "",
          it.desc || "",
          it.badge,
          ...(it.inclusions || []),
          ...(it.depts || []),
          ...(it.plants || []),
          it.highlights || "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      });
      if (state.expSort === "price-asc")
        items.sort((a, b) => a.price - b.price);
      if (state.expSort === "price-desc")
        items.sort((a, b) => b.price - a.price);
    }

    // ----- count line -----
    const countText = {
      luxe: "Handcrafted Indian Domestic Luxury Itineraries",
      iv: "Verified Engineering & College IV Circuits",
      all: "Signature Holiday Experiences",
      leisure: "Leisure & Romantic Experiences",
      bespoke: "Ultra-Bespoke Portfolios",
      corporate: "Corporate & MICE Programmes",
    }[mode];
    $("#expCount").innerHTML = `<strong>${items.length}</strong> ${countText}`;
    $("#expMeta").textContent = isIV
      ? "All-Inclusive Student Pricing (Travel + Food + Stay + Permits)"
      : isLuxe
        ? "Direct Executive Bookings · 10% Rate Advantage"
        : "Bespoke Portfolios · Curated by Senior Travel Directors";

    // ----- cards -----
    const track = $("#expTrack");
    if (!items.length) {
      track.innerHTML = `<div class="car-empty">No experiences match your search.</div>`;
    } else if (isCat) {
      track.innerHTML = items.map(catCard).join("");
    } else if (isIV) {
      track.innerHTML = items.map(ivCard).join("");
    } else {
      track.innerHTML = items.map(luxeCard).join("");
    }
    refreshCarousel(track);
  }

  // ----- Domestic Luxe card -----
  function luxeCard(it) {
    const i = LUXE_DATA.indexOf(it);
    return `
      <article class="card">
        <div class="media">
          ${img(it.img, it.title)}
          <span class="media-badge">${it.badge}</span>
          <span class="media-badge city-badge">${it.city}</span>
          <div class="media-price">
            <small>Starting from</small>
            <strong>${money(it.price)}</strong>
            <span>${it.unit} (${it.duration})</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta"><span>📍 ${it.state}</span><span>🕑 ${it.duration}</span></div>
          <h3 class="card-title">${it.title}</h3>
          <p class="card-desc">${it.desc}</p>
          <div class="card-access">✈ ${it.access}</div>
          <div class="list-label">Curated Inclusions</div>
          <ul class="dot-list">${list(it.inclusions)}</ul>
          <button class="link-btn" data-exp-detail="${i}">View Day-by-Day Dossier ⌄</button>
          <div class="card-actions">
            <button class="btn btn-dark btn-sm" data-exp-reserve="${i}">Reserve Journey →</button>
            <a class="wa-mini" href="${waLink("Hi ELARIS, I am interested in: " + it.title)}" target="_blank" rel="noopener" title="WhatsApp">✆</a>
          </div>
        </div>
      </article>`;
  }

  // ----- College IV card -----
  function ivCard(it) {
    const i = IV_DATA.indexOf(it);
    return `
      <article class="card iv-card">
        <div class="media">
          ${img(it.img, it.title)}
          <span class="media-badge">${it.badge}</span>
          <span class="media-badge right">${it.duration}</span>
          <div class="media-price">
            <small>Student Tariff</small>
            <strong>${money(it.price)}</strong>
            <span>/ student (all-inclusive)</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${it.title}</h3>
          <div class="list-label">Recommended Departments:</div>
          <div class="chips">${it.depts.map((d) => `<span class="chip">${d}</span>`).join("")}</div>
          <div class="plant-box">
            <div class="list-label">🏭 Permitted Industrial Plants:</div>
            <ul>${list(it.plants)}</ul>
          </div>
          <div class="highlight-box"><b>✦ Included Highlights:</b> ${it.highlights}</div>
          <div class="iv-line">🚌 ${it.coach}</div>
          ${it.faculty ? `<div class="iv-line green-line">👤 ${it.faculty}</div>` : ""}
          <button class="link-btn" data-exp-detail="${i}">View Day-by-Day Schedule ⌄</button>
          <div class="card-actions">
            <button class="btn btn-dark btn-sm" data-iv-calc="${i}">Estimate Batch →</button>
            <a class="wa-mini" href="${waLink("Hi ELARIS, college IV enquiry for: " + it.title)}" target="_blank" rel="noopener" title="WhatsApp">✆</a>
          </div>
        </div>
      </article>`;
  }

  // ----- All Experiences category card -----
  function catCard(c) {
    const i = EXP_CATEGORIES.indexOf(c);
    return `
      <article class="card cat-card" data-cat-open="${i}" tabindex="0">
        <div class="media">
          ${img(c.img, c.name)}
          <span class="media-badge">${c.badge}</span>
          <span class="cat-arrow">↗</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${c.name}</h3>
          <p class="card-desc">${c.desc}</p>
          <div class="cat-foot"><span>🕑 ${c.days}</span><span>FROM <b>${money(c.from)}</b></span></div>
        </div>
      </article>`;
  }

  // ----- IV header panel -----
  function renderIvPanel(show) {
    const p = $("#ivPanel");
    p.classList.toggle("iv-hidden", !show);
    if (!show || p.dataset.ready) return;
    p.dataset.ready = "1";
    p.innerHTML = `
      <div class="iv-panel-head">
        <div>
          <span class="iv-chip">🎓 ${IV_INFO.eyebrow}</span>
          <h3>${IV_INFO.title}</h3>
          <p>${IV_INFO.desc}</p>
        </div>
        <div class="iv-panel-actions">
          <button class="btn btn-wa" data-iv-quote>Get Official College Quotation</button>
          <button class="btn btn-outline-light" data-iv-calc="0">IV Budget Calculator ↓</button>
        </div>
      </div>
      <div class="iv-trust">
        ${IV_INFO.trust.map(([t, s]) => `<div><strong>${t}</strong><small>${s}</small></div>`).join("")}
      </div>`;
  }

  // ----- Detail popup (Luxe dossier / IV schedule) -----
  function expDetail(i) {
    const isIV = state.expMode === "iv";
    const it = (isIV ? IV_DATA : LUXE_DATA)[i];
    const body = isIV
      ? `
        <div class="modal-grid">
          <div><small>Duration</small>${it.duration}</div>
          <div><small>Student Tariff</small>${money(it.price)} / student (all-inclusive)</div>
          <div style="grid-column:1/-1"><small>Recommended Departments</small>${it.depts.join(" · ")}</div>
        </div>
        <h4>Permitted Industrial Plants</h4>
        <ul class="dot-list">${list(it.plants)}</ul>
        <h4>Included Highlights</h4>
        <ul class="dot-list">${list(it.highlights.split(" · "))}</ul>
        <h4>Transport & Faculty</h4>
        <ul class="dot-list"><li>${it.coach}</li>${it.faculty ? `<li>${it.faculty}</li>` : ""}</ul>`
      : `
        <p class="muted">${it.desc}</p>
        <div class="modal-grid">
          <div><small>Duration</small>${it.duration}</div>
          <div><small>Starting from</small>${money(it.price)} ${it.unit}</div>
          <div style="grid-column:1/-1"><small>Access</small>${it.access}</div>
        </div>
        <h4>Curated Inclusions</h4>
        <ul class="dot-list">${list(it.inclusions)}</ul>`;
    openModal(`
      <img class="modal-hero" src="${it.img}" alt="" onerror="this.classList.add('img-fail')" />
      <div class="modal-body">
        <div class="eyebrow">${it.badge} · ${it.state}</div>
        <h2>${it.title}</h2>
        ${body}
        <p class="tiny">The full day-by-day ${isIV ? "schedule" : "dossier"} is shared by our concierge on request.</p>
        <div class="modal-actions">
          ${
            isIV
              ? `<button class="btn btn-gold" data-iv-calc="${i}">Estimate Batch →</button>`
              : `<button class="btn btn-gold" data-close-then="exp-reserve" data-i="${i}">Reserve Journey</button>`
          }
          <a class="btn btn-wa" href="${waLink("Hi ELARIS, please share the day-by-day plan for: " + it.title)}" target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
      </div>`);
  }
  function expReserve(i) {
    const isIV = state.expMode === "iv";
    const it = (isIV ? IV_DATA : LUXE_DATA)[i];
    prefill(
      isIV ? "College IV Trip" : "Luxury Holidays (Ultra-Bespoke)",
      `Interested in: ${it.title} (${it.duration})`,
    );
  }

  // ----- Category popup -----
  function catDetail(i) {
    const c = EXP_CATEGORIES[i];
    const service =
      c.group === "corporate"
        ? "Corporate & MICE"
        : "Luxury Holidays (Ultra-Bespoke)";
    openModal(`
      <img class="modal-hero" src="${c.img}" alt="" onerror="this.classList.add('img-fail')" />
      <div class="modal-body">
        <div class="eyebrow">${c.badge}</div>
        <h2>${c.name}</h2>
        <p class="muted">${c.desc}</p>
        <div class="modal-grid">
          <div><small>Typical Duration</small>${c.days}</div>
          <div><small>Starting From</small>${money(c.from)}</div>
        </div>
        <p class="tiny">Every ${c.name.toLowerCase()} programme is tailor-made. Share your dates, group size and preferences for a private proposal.</p>
        <div class="modal-actions">
          <button class="btn btn-gold" id="catEnquireBtn">Request Private Proposal</button>
          <a class="btn btn-wa" href="${waLink("Hi ELARIS, I'd like a proposal for " + c.name)}" target="_blank" rel="noopener">WhatsApp Concierge</a>
        </div>
      </div>`);
    $("#catEnquireBtn").onclick = () => {
      closeModal();
      prefill(service, `Interested in: ${c.name} (${c.days})`);
    };
  }

  // ----- Official college quotation form (sends to WhatsApp) -----
  function ivQuote() {
    openModal(`
      <div class="modal-body">
        <div class="eyebrow">College Industrial Visit</div>
        <h2>Get Official College Quotation</h2>
        <p class="muted">Share your institution details. Our IV desk sends an official quotation with permissions & itinerary.</p>
        <div class="form-grid">
          <div class="form-field full"><label>College / Institution Name *</label><input id="ivqCollege" placeholder="e.g. ABC College of Engineering" /></div>
          <div class="form-field"><label>Staff Coordinator Name *</label><input id="ivqName" /></div>
          <div class="form-field"><label>Mobile Number *</label><input id="ivqPhone" type="tel" placeholder="+91" /></div>
          <div class="form-field"><label>Department</label><input id="ivqDept" placeholder="e.g. Mechanical, 3rd year" /></div>
          <div class="form-field"><label>No. of Students</label><input id="ivqStudents" type="number" min="10" value="60" /></div>
          <div class="form-field full"><label>Preferred IV Circuit</label><select id="ivqCircuit">${IV_DATA.map((c) => `<option>${c.title}</option>`).join("")}</select></div>
          <div class="form-field"><label>Preferred Travel Month</label><input id="ivqMonth" type="month" /></div>
        </div>
        <div class="form-status" id="ivqStatus"></div>
        <div class="modal-actions"><button class="btn btn-wa" id="ivqSend">Send Quotation Request on WhatsApp</button></div>
      </div>`);
    $("#ivqSend").onclick = () => {
      const college = $("#ivqCollege").value.trim();
      const name = $("#ivqName").value.trim();
      const phone = $("#ivqPhone").value.trim();
      if (!college || !name || phone.replace(/\D/g, "").length < 8) {
        $("#ivqStatus").className = "form-status err";
        $("#ivqStatus").textContent =
          "Please fill college name, coordinator name and mobile number.";
        return;
      }
      openWa(`Official College IV Quotation Request
College: ${college}
Coordinator: ${name}
Mobile: ${phone}
Department: ${$("#ivqDept").value.trim() || "-"}
Students: ${$("#ivqStudents").value}
Circuit: ${$("#ivqCircuit").value}
Travel month: ${$("#ivqMonth").value || "flexible"}`);
      $("#ivqStatus").className = "form-status ok";
      $("#ivqStatus").textContent =
        "WhatsApp opened with your request — press send.";
    };
  }

  // ----- IV budget calculator -----
  function ivCalc(i) {
    openModal(`
      <div class="modal-body">
        <div class="eyebrow">IV Budget Calculator</div>
        <h2>Estimate Your College Batch</h2>
        <div class="form-grid">
          <div class="form-field full"><label>IV Circuit</label><select id="ivcCircuit">${IV_DATA.map((c, k) => `<option value="${k}" ${k === i ? "selected" : ""}>${c.title} (${c.duration})</option>`).join("")}</select></div>
          <div class="form-field full"><label>Number of Students: <b id="ivcCountOut">60</b></label><input id="ivcCount" type="range" min="10" max="300" step="5" value="60" /></div>
        </div>
        <div class="modal-grid">
          <div><small>Per Student (all-inclusive)</small><b id="ivcPer"></b></div>
          <div><small>Complimentary Faculty Rooms</small><b id="ivcFaculty"></b></div>
          <div style="grid-column:1/-1"><small>Estimated Batch Total</small><b id="ivcTotal" style="font-size:1.4rem"></b></div>
        </div>
        <p class="tiny">Estimate only. Final quotation depends on travel dates, room sharing and plant permissions.</p>
        <div class="modal-actions">
          <button class="btn btn-wa" id="ivcSend">Send Estimate on WhatsApp</button>
          <button class="btn btn-gold" id="ivcQuote">Get Official Quotation</button>
        </div>
      </div>`);
    const calc = () => {
      const c = IV_DATA[Number($("#ivcCircuit").value)];
      const n = Number($("#ivcCount").value);
      $("#ivcCountOut").textContent = n;
      $("#ivcPer").textContent = money(c.price);
      $("#ivcFaculty").textContent =
        `${Math.floor(n / IV_INFO.freeFacultyPer)} free (1 per ${IV_INFO.freeFacultyPer} students)`;
      $("#ivcTotal").textContent = money(c.price * n);
      return { c, n };
    };
    $("#ivcCircuit").onchange = calc;
    $("#ivcCount").oninput = calc;
    calc();
    $("#ivcSend").onclick = () => {
      const { c, n } = calc();
      openWa(`Hi ELARIS, IV batch estimate:
• ${c.title} (${c.duration})
• Students: ${n}
• Per student: ${money(c.price)}
• Estimated total: ${money(c.price * n)}
Please send the official quotation.`);
    };
    $("#ivcQuote").onclick = ivQuote;
  }

  // ----- clicks for the new Experiences buttons -----
  document.addEventListener("click", (e) => {
    const t = e.target.closest(
      "[data-cat-open],[data-iv-quote],[data-iv-calc]",
    );
    if (!t) return;
    if (t.dataset.catOpen !== undefined)
      return catDetail(Number(t.dataset.catOpen));
    if (t.dataset.ivQuote !== undefined) return ivQuote();
    if (t.dataset.ivCalc !== undefined) return ivCalc(Number(t.dataset.ivCalc));
  });

  // =====================================================================
  //  4. DESTINATIONS — 3D GLOBE + WEATHER RADAR
  // =====================================================================
  let globe = null;

  function renderDestinations() {
    $("#destPills").innerHTML = DESTINATIONS.map(
      (d, i) =>
        `<button class="pill pill-sm ${i === state.destIdx ? "active" : ""}" data-dest="${i}">📍 ${d.name}</button>`,
    ).join("");

    if (!globe && window.ElarisGlobe) {
      globe = window.ElarisGlobe.init($("#globeCanvas"), DESTINATIONS, {
        onSelect: (i) => selectDest(i),
        onRealFail: () =>
          toast("Real colour map needs internet — showing gold map."),
      });
      if (globe) {
        bindGlobeControls();
        globe.setReal(true); // start with the real-colour Earth
        setTimeout(() => globe.focus(state.destIdx), 400);
      }
    } else if (!window.ElarisGlobe) {
      $("#globeCanvas").innerHTML =
        `<div class="globe-fallback">Add js/globe.js to show the 3D globe.</div>`;
    }
    renderDestPanel();
    renderRadar();
  }

  function bindGlobeControls() {
    const toggle = (id, fn) => {
      const b = $(id);
      b.onclick = () => {
        const on = !b.classList.contains("on");
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on);
        fn(on);
      };
    };
    toggle("#gReal", (on) => globe.setReal(on));
    toggle("#gArcs", (on) => globe.setArcs(on));
    toggle("#gSpin", (on) => globe.setSpin(on));
    $("#gReset").onclick = () => globe.reset();
  }

  function selectDest(i, scroll) {
    state.destIdx = i;
    $$("#destPills .pill").forEach((p, k) =>
      p.classList.toggle("active", k === i),
    );
    $$("#radarStrip .radar-chip").forEach((c) =>
      c.classList.toggle("active", Number(c.dataset.dest) === i),
    );
    const pill = $(`#destPills [data-dest="${i}"]`);
    if (pill)
      pill.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    if (globe) globe.focus(i);
    renderDestPanel();
    if (scroll)
      $(".globe-layout").scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  }

  function renderDestPanel() {
    const d = DESTINATIONS[state.destIdx];
    $("#globeTip").innerHTML =
      `<small>${d.region} · ${d.country}</small><strong>${d.name}</strong><span>${d.tagline}</span>`;
    $("#destPanel").innerHTML = `
      <div class="dp-head">
        <div>
          <div class="dp-region">${d.region}</div>
          <h3>${d.name}</h3>
          <div class="dp-country">${d.country}</div>
        </div>
        <div class="dp-price">
          <small>From</small>
          <strong>${d.from ? money(d.from) : "On Request"}</strong>
          <span>per person (7 days)</span>
        </div>
      </div>
      <div class="dp-tagline">✦ ${d.tagline}</div>
      <p class="dp-about">${d.about}</p>
      <div class="dp-grid">
        <div><small>🗓 Best Season</small>${d.bestSeason}</div>
        <div><small>🕑 Flight Time</small>${d.flight}</div>
      </div>
      <div class="dp-airport">🛬 ${d.airport}</div>
      <div class="dp-label">Curated Signature Highlights</div>
      <ul class="dp-list">${d.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
      <div class="dp-forecast">
        <div>
          <small>Active Sanctuary Forecast</small>
          <strong>${temp(d.temp)}</strong>
          <span>${d.cond}</span>
        </div>
        ${
          d.lagoon
            ? `<ul>
                <li><b>Lagoon Water:</b> ${d.lagoon}</li>
                <li><b>Atmosphere & UV:</b> ${d.atmosphere}</li>
                <li><b>${d.season}</b></li>
                <li><b>Packing:</b> ${d.packing}</li>
              </ul>`
            : ""
        }
      </div>
      <div class="dp-actions">
        <button class="btn btn-gold" data-plan-dest="${state.destIdx}">Plan Journey →</button>
        <button class="btn btn-outline-light" id="flyLandBtn">✈ Fly &amp; Land</button>
        <a class="btn btn-outline-light" href="${waLink("Hi ELARIS, please share the full dossier for " + d.name)}" target="_blank" rel="noopener">Full Dossier</a>
      </div>`;
    $("#flyLandBtn").onclick = () => {
      if (globe) {
        globe.flyTo(state.destIdx);
        $(".globe-card").scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    };
  }

  function renderRadar() {
    $("#radarStrip").innerHTML = DESTINATIONS.map(
      (d, i) => `
        <button class="radar-chip ${i === state.destIdx ? "active" : ""}" data-dest="${i}">
          <small>${d.short || d.name}</small><strong>${temp(d.temp)}</strong><span>${d.cond}</span>
        </button>`,
    ).join("");
  }

  // =====================================================================
  //  5. MEMBERSHIPS + CALCULATOR
  // =====================================================================
  function renderTiers() {
    const track = $("#tiersTrack");
    track.innerHTML = TIERS.map(
      (t, i) => `
      <article class="tier-card ${t.featured ? "featured" : ""}">
        ${t.featured ? '<div class="popular-tag">Most Coveted Choice</div>' : ""}
        <div class="tier-top"><span>${t.years} Years Validated Journey</span><span>${t.nights} nights / year</span></div>
        <h3 class="tier-name">${t.name}</h3>
        <p class="tier-tagline">${t.tagline}</p>
        <div class="tier-price">${money(t.price)}<small>all-inclusive</small></div>
        <div class="tier-actual">Actual value:<s>${money(t.actual)}</s><b>(${Math.round((1 - t.price / t.actual) * 100)}% discount)</b></div>
        <div class="tier-scope"><b>Coverage Scope:</b> ${t.scope}</div>
        <div class="list-label">Member Inclusions</div>
        <ul class="dot-list">${list(t.inclusions)}</ul>
        <div class="list-label">Exclusive Privileges</div>
        <ul class="dot-list">${list(t.privileges)}</ul>
        <div class="tier-actions">
          <button class="btn ${t.featured ? "btn-gold" : "btn-dark"}" data-tier-book="${i}">Book ${t.name.split(" ")[0]} Online</button>
          <button class="btn btn-outline-dark" data-tier-enquire="${i}">Enquire About ${t.name.split(" ")[0]}</button>
        </div>
      </article>`,
    ).join("");
    initCarousel(track.closest("[data-carousel]"));
    $("#calcTier").innerHTML = TIERS.map(
      (t, i) =>
        `<button class="pill pill-sm ${i === state.tierIdx ? "active" : ""}" data-tier="${i}">${t.name.split(" ")[0]}</button>`,
    ).join("");
    updateCalc();
  }
  function updateCalc() {
    const t = TIERS[state.tierIdx];
    const g = state.calcGuests;
    const scale = g / 2; // published prices are for 2 guests
    const price = t.price * scale;
    const perYear = (t.actual / t.years) * scale;
    let retail = 0;
    for (let k = 0; k < t.years; k++)
      retail += perYear * Math.pow(1 + state.calcInf / 100, k);
    const savings = Math.max(0, retail - price);
    const totalNights = t.nights * t.years;
    $("#calcGuestsOut").textContent = `${g} Guest${g > 1 ? "s" : ""}`;
    $("#calcNights").textContent = `${totalNights} Nights`;
    $("#calcEffective").textContent =
      `${money(price / totalNights / g)} / guest / night effective`;
    $("#calcRetail").textContent = money(retail);
    $("#calcRetailNote").textContent =
      `${g} guest${g > 1 ? "s" : ""} @ ${state.calcInf}% annual tariff rise`;
    $("#calcSavings").textContent = money(savings);
    $("#calcPct").textContent =
      `${Math.round((savings / retail) * 100)}% Total Inflation-Hedged Value`;
    $("#calcBookBtn").textContent = `Book ${t.name.split(" ")[0]} Online →`;
  }
  function tierBook(i) {
    const t = TIERS[i];
    openWa(
      `Hi ELARIS, I would like to book the ${t.name} (${money(t.price)}, ${t.years} years, ${t.nights} nights/year). Please share payment details.`,
    );
  }

  // =====================================================================
  //  6. RESORT DIRECTORY
  // =====================================================================
  function renderResorts() {
    const items = RESORT_DIR.filter(
      (r) =>
        (state.resBrand === "all" || r.brand === state.resBrand) &&
        (state.resRating === "all" || String(r.stars) === state.resRating) &&
        (state.resLoc === "all" || r.loc === state.resLoc),
    );
    const track = $("#resTrack");
    track.innerHTML = items.length
      ? items
          .map((r) => {
            const i = RESORT_DIR.indexOf(r);
            const cm = r.brand === "Club Mahindra";
            const d = r.detail;
            return `
        <article class="card">
          <div class="media">
            ${img(r.img, r.name)}
            <span class="media-badge">${r.stars}-Star Certified</span>
          </div>
          <div class="card-body">
            <div class="res-head">
              <span class="brand-logo ${cm ? "brand-cm" : "brand-st"}">${cm ? "CM" : "STR"}</span>
              <div><strong>${r.name}</strong><small>${r.brand} · ${r.loc}</small></div>
            </div>
            <div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
            ${
              d
                ? `<p class="card-desc">${d.about}</p>
                   <div class="kaavya-rate"><small>Tariff from · Direct</small><strong>${money(d.direct)}</strong> / night<span>OTA ${money(d.ota)} · Save ${money(d.ota - d.direct)}</span></div>`
                : `<p class="card-desc">Room categories, sizes and live tariffs shared on request by our resort desk.</p>`
            }
            <div class="card-actions">
              ${d ? `<button class="btn btn-outline-dark btn-sm" data-res-detail="${i}">Room Details</button>` : ""}
              <button class="btn btn-dark btn-sm" data-res-book="${i}">${d ? "Reserve (-10%)" : "Check Availability"}</button>
            </div>
          </div>
        </article>`;
          })
          .join("")
      : `<div class="car-empty">No resorts match these filters.</div>`;
    refreshCarousel(track);
  }
  function resortDetail(i) {
    const r = RESORT_DIR[i];
    const d = r.detail;
    const studio = d.rooms[0];
    openModal(`
      <img class="modal-hero" src="${r.img}" alt="" onerror="this.classList.add('img-fail')" />
      <div class="modal-body">
        <div class="eyebrow">${r.brand} · ${r.stars}-Star Certified</div>
        <h2>${r.name}</h2>
        <p class="muted">${d.place}<br />${d.about}</p>
        <h4>Room Categories & Exact Sizes</h4>
        <div class="modal-grid">${d.rooms.map((rm) => `<div><small>${rm.name}</small>${rm.size}</div>`).join("")}</div>
        <div class="modal-grid">
          <div><small>Occupancy (${studio.name})</small>${studio.occ}</div>
          <div><small>Bed Configuration</small>${studio.bed}</div>
          <div><small>Scenic View</small>${studio.view}</div>
          <div><small>In-Room Amenities</small>${d.amenities.join(" · ")}</div>
        </div>
        <h4>Daily Experiences Schedule</h4>
        <div class="sched">${d.schedule.map(([t, time, desc]) => `<div><b>${t}</b><em>${time}</em><p>${desc}</p></div>`).join("")}</div>
        <div class="modal-grid">
          <div><small>OTA Tariff</small><s>${money(d.ota)}</s></div>
          <div><small>KAAVYA Direct / night</small><b>${money(d.direct)}</b> · Save ${money(d.ota - d.direct)}</div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-gold" data-close-then="res-book" data-i="${i}">Reserve Studio Suite (-10%)</button>
        </div>
      </div>`);
  }
  function resortBook(i) {
    prefill("Hotel Booking (-10%)", `Resort: ${RESORT_DIR[i].name}`);
  }

  // =====================================================================
  //  7. NEWLY LAUNCHED EXPEDITIONS + ESTIMATOR
  // =====================================================================
  function renderLaunchTabs() {
    $("#expTabs").innerHTML = EXPEDITION_TABS.map(
      ([id, label]) =>
        `<button class="pill pill-sm ${id === state.launchTab ? "active" : ""}" data-launch-tab="${id}">${label}</button>`,
    ).join("");
  }
  function renderLaunches() {
    const items = EXPEDITIONS.filter(
      (e) => state.launchTab === "all" || e.cat === state.launchTab,
    );
    const track = $("#launchTrack");
    track.innerHTML = items
      .map((e) => {
        const i = EXPEDITIONS.indexOf(e);
        return `
      <article class="card exp-card">
        <div class="media">
          ${img(e.img, e.title)}
          <span class="media-badge">${e.label}</span>
          <div class="media-title"><small>${e.duration}</small><h3>${e.title}</h3></div>
        </div>
        <div class="card-body">
          <div class="rate-row">
            <span class="beat-tag">10% Direct Rate Beat</span>
            <span class="ota">OTA: ${money(e.ota)}</span>
          </div>
          <div class="rate-row"><span class="direct">${money(e.direct)}</span><small>KAAVYA Direct / Guest</small></div>
          <div class="info-lines">
            <span>📍 ${e.places}</span>
            <span>🗓 ${e.season}</span>
            <span>👥 ${e.capacity}</span>
          </div>
          <p class="card-desc">${e.sub}</p>
          <div class="list-label">Inaugural Signatures</div>
          <ul class="dot-list">${list(e.signatures.slice(0, 2))}</ul>
          <div class="card-actions">
            <button class="btn btn-outline-dark btn-sm" data-launch-detail="${i}">Day-by-Day Dossier</button>
            <button class="btn btn-dark btn-sm" data-launch-book="${i}">Reserve (-10%)</button>
          </div>
        </div>
      </article>`;
      })
      .join("");
    refreshCarousel(track);
  }
  function launchDetail(i) {
    const e = EXPEDITIONS[i];
    openModal(`
      <img class="modal-hero" src="${e.img}" alt="" onerror="this.classList.add('img-fail')" />
      <div class="modal-body">
        <div class="eyebrow">${e.label}</div>
        <h2>${e.title}</h2>
        <p class="muted">${e.sub}</p>
        <div class="modal-grid">
          <div><small>Destinations</small>${e.places}</div>
          <div><small>Season</small>${e.season}</div>
          <div><small>Duration</small>${e.duration}</div>
          <div><small>Capacity</small>${e.capacity}</div>
          <div><small>OTA Rate</small><s>${money(e.ota)}</s></div>
          <div><small>KAAVYA Direct / Guest</small><b>${money(e.direct)}</b></div>
        </div>
        <h4>Inaugural Signatures</h4>
        <ul class="dot-list">${list(e.signatures)}</ul>
        <h4>Included Launch Perks</h4>
        <ul class="dot-list">${list(e.perks)}</ul>
        <div class="modal-actions">
          <button class="btn btn-gold" data-close-then="launch-book" data-i="${i}">Reserve (-10%)</button>
          <a class="btn btn-wa" href="${waLink("Hi ELARIS, please send the full day-by-day dossier for: " + e.title)}" target="_blank" rel="noopener">Request Dossier on WhatsApp</a>
        </div>
      </div>`);
  }
  function launchBook(i) {
    prefill(
      "Newly Launched Expedition",
      `Expedition: ${EXPEDITIONS[i].title} (${EXPEDITIONS[i].duration})`,
    );
  }

  function setupEstimator() {
    $("#estExp").innerHTML = EXPEDITIONS.map(
      (e, i) => `<option value="${i}">${e.title}</option>`,
    ).join("");
    $("#estHub").innerHTML = EST_HUBS.map((h) => `<option>${h}</option>`).join(
      "",
    );
    $("#estAddons").innerHTML = EST_ADDONS.map(
      ([name, cost], i) =>
        `<label><input type="checkbox" data-addon="${i}" /> ${name}</label>`,
    ).join("");
    ["#estExp", "#estHub", "#estNights", "#estGuests"].forEach((s) =>
      $(s).addEventListener("change", updateEstimator),
    );
    $("#estAddons").addEventListener("change", updateEstimator);
    updateEstimator();
  }
  function estimate() {
    const e = EXPEDITIONS[Number($("#estExp").value)];
    const nights = Number($("#estNights").value);
    const guests = Number($("#estGuests").value);
    const addons = $$("#estAddons input:checked").map(
      (c) => EST_ADDONS[Number(c.dataset.addon)],
    );
    const perGuestNight = e.ota / e.nights;
    const ota =
      perGuestNight * nights * guests + addons.reduce((s, a) => s + a[1], 0);
    const total = ota * 0.9;
    return {
      e,
      nights,
      guests,
      addons,
      ota,
      total,
      saved: ota - total,
      hub: $("#estHub").value,
    };
  }
  function updateEstimator() {
    const r = estimate();
    $("#estOta").textContent = money(r.ota);
    $("#estSaved").textContent = money(r.saved) + " saved";
    $("#estTotal").textContent = money(r.total);
  }
  function estimateText() {
    const r = estimate();
    return `Hi ELARIS, my expedition estimate:
• ${r.e.title}
• Departure hub: ${r.hub}
• ${r.nights} nights · ${r.guests} guest(s)
• Add-ons: ${r.addons.map((a) => a[0]).join(", ") || "None"}
• OTA rate: ${money(r.ota)}
• KAAVYA direct total: ${money(r.total)}`;
  }

  // =====================================================================
  //  8. NEFFIDITY CRUISES
  // =====================================================================
  function renderNeffidity() {
    $("#neffStats").innerHTML = NEFF_STATS.map(
      ([l, v, s]) =>
        `<div class="stat-box"><small>${l}</small><strong>${v}</strong><span>${s}</span></div>`,
    ).join("");
    const items = NEFF_VOYAGES.filter(
      (v) =>
        (state.neffWater === "all" || v.water === state.neffWater) &&
        (state.neffType === "all" || v.type === state.neffType),
    );
    const track = $("#neffTrack");
    track.innerHTML = items.length
      ? items
          .map((v) => {
            const i = NEFF_VOYAGES.indexOf(v);
            return `
        <article class="card neff-card">
          <div class="media">
            ${img(v.img, v.title)}
            <span class="media-badge">${v.water === "kerala" ? "Kerala" : "Goa"} Waters</span>
            <div class="media-price"><small>Passes From</small><strong>${money(v.tiers[0][2])}</strong><span>${v.vessel}</span></div>
          </div>
          <div class="card-body">
            <div class="card-meta"><span class="party-tag ${v.type === "day" ? "party-day" : "party-night"}">${v.type === "day" ? "☀ Day Party" : "☾ Night Party"}</span><span>${v.time}</span></div>
            <h3 class="card-title">${v.title}</h3>
            <p class="card-desc">${v.desc}</p>
            <div class="card-access">⚓ ${v.jetty}</div>
            <div class="tier-mini">
              ${v.tiers.map(([n, c, p]) => `<div><span>${n}<small>${c}</small></span><b>${money(p)}</b></div>`).join("")}
            </div>
            <div class="card-actions">
              <button class="btn btn-outline-dark btn-sm" data-neff-detail="${i}">Full Details</button>
              <button class="btn btn-dark btn-sm" data-neff-book="${i}">Book Cruise</button>
            </div>
          </div>
        </article>`;
          })
          .join("")
      : `<div class="car-empty">No voyages for this filter.</div>`;
    refreshCarousel(track);
  }
  function neffDetail(i) {
    const v = NEFF_VOYAGES[i];
    openModal(`
      <img class="modal-hero" src="${v.img}" alt="" onerror="this.classList.add('img-fail')" />
      <div class="modal-body">
        <div class="eyebrow">${v.type === "day" ? "Day" : "Night"} Party Voyage · ${v.water === "kerala" ? "Kerala" : "Goa"} Waters</div>
        <h2>${v.title}</h2>
        <p class="muted">${v.desc}</p>
        <div class="modal-grid">
          <div><small>Vessel</small>${v.vessel}</div>
          <div><small>Schedule</small>${v.time}</div>
          <div><small>Music</small>${v.music}</div>
          <div><small>Dress Code</small>${v.dress}</div>
          <div style="grid-column:1/-1"><small>Boarding Jetty</small>${v.jetty}</div>
          <div style="grid-column:1/-1"><small>Cruise Route</small>${v.route}</div>
        </div>
        <h4>Culinary & Bar Highlights</h4>
        <ul class="dot-list">${list(v.food)}</ul>
        <h4>Deck Party & Sound Experience</h4>
        <ul class="dot-list">${list(v.deck)}<li>${v.capacity}</li></ul>
        <h4>Pass Tiers</h4>
        <div class="tier-mini">${v.tiers.map(([n, c, p]) => `<div><span>${n}<small>${c}</small></span><b>${money(p)}</b></div>`).join("")}</div>
        <div class="modal-actions">
          <a class="btn btn-wa" href="${waLink("Hi ELARIS, I want to book: " + v.title)}" target="_blank" rel="noopener">Book on WhatsApp</a>
          <button class="btn btn-gold" data-close-then="neff-book" data-i="${i}">Send Enquiry</button>
        </div>
      </div>`);
  }
  function neffBook(i) {
    prefill("Neffidity Party Cruise", `Voyage: ${NEFF_VOYAGES[i].title}`);
  }

  // =====================================================================
  //  9. CORDILLA CRUISE
  // =====================================================================
  function renderCordilla() {
    $("#cordStats").innerHTML = CORDILLA.stats
      .map(
        ([l, v, s]) =>
          `<div class="stat-box"><small>${l}</small><strong>${v}</strong><span>${s}</span></div>`,
      )
      .join("");
    $("#cordFacts").innerHTML = CORDILLA.facts
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
    // hero banner
    $("#cordHeroImg").src = CORDILLA_HERO.img;
    $("#cordHeroEyebrow").textContent = CORDILLA_HERO.eyebrow;
    $("#cordHeroTitle").textContent = CORDILLA_HERO.title;
    $("#cordHeroText").textContent = CORDILLA_HERO.text;
    $$("[data-go-panel]").forEach(
      (b) =>
        (b.onclick = () => {
          showCordPanel(b.dataset.goPanel);
          $("#cordTabs").scrollIntoView({ behavior: "smooth", block: "start" });
        }),
    );
    // 11-deck directory
    $("#deckTabs").innerHTML = CORDILLA_DECKS.map(
      (d, i) =>
        `<button class="pill pill-sm ${i === 0 ? "active" : ""}" data-deck="${i}">${d.tab}</button>`,
    ).join("");
    const showDeck = (i) => {
      const d = CORDILLA_DECKS[i];
      $$("#deckTabs .pill").forEach((b, k) =>
        b.classList.toggle("active", k === i),
      );
      $("#deckInfo").innerHTML = `
        <h3 class="sub-title">${d.tab} · ${d.title}</h3>
        <p><b style="color:var(--gold-300)">${d.sub}</b><br />${d.desc}</p>
        <ul class="dot-list">${list(d.items)}</ul>`;
    };
    $("#deckTabs").onclick = (e) => {
      const b = e.target.closest("[data-deck]");
      if (b) showDeck(+b.dataset.deck);
    };
    showDeck(0);

    $("#fareRoute").innerHTML = CORDILLA.itineraries
      .map(
        (it, i) => `<option value="${i}">${it.title} (${it.nights})</option>`,
      )
      .join("");
    $("#fareCabin").innerHTML = CORDILLA.cabins
      .map(
        (c, i) =>
          `<option value="${i}" ${c.id === "mini" ? "selected" : ""}>${c.name} (${c.decks})</option>`,
      )
      .join("");
    const dt = new Date(Date.now() + 7 * 864e5);
    $("#fareDate").value = dt.toISOString().slice(0, 10);

    renderCordGallery();
    renderItineraries();
    renderCabins();
    renderVenues();
    updateFare();
  }
  function renderCordGallery() {
    const track = $("#cordGalTrack");
    track.innerHTML = CORDILLA.gallery
      .filter((g) => state.cordGal === "all" || g.cat === state.cordGal)
      .map(
        (g) =>
          `<article class="photo-card">${img(g.img, g.title)}<div class="cap"><small>${g.tag}</small><h4>${g.title}</h4><p>${g.desc}</p></div></article>`,
      )
      .join("");
    refreshCarousel(track);
  }
  function renderItineraries() {
    const track = $("#itinTrack");
    const items = CORDILLA.itineraries.filter(
      (it) => state.port === "all" || it.portTags.includes(state.port),
    );
    track.innerHTML = items.length
      ? items
          .map((it) => {
            const i = CORDILLA.itineraries.indexOf(it);
            return `
        <article class="card dark-card">
          <div class="card-body">
            <div class="card-meta"><span class="beat-tag">${it.tag}</span><span>${it.nights}</span></div>
            <h3 class="card-title">${it.title}</h3>
            <p class="card-desc">⚓ ${it.ports}</p>
            <p class="card-desc">🗓 Season: ${it.season}</p>
            <ul class="dot-list">${list(it.points)}</ul>
            ${it.days ? `<div class="day-list">${it.days.map(([d, t, x]) => `<div><b>${d}</b><em>${t}</em><br />${x}</div>`).join("")}</div>` : ""}
            <div class="fare-line"><small>Starting Fare / Guest</small><strong>${money(it.base)}</strong></div>
            <button class="btn btn-gold btn-sm" data-itin-price="${i}">Select &amp; Price</button>
          </div>
        </article>`;
          })
          .join("")
      : `<div class="car-empty">No sailings from this port.</div>`;
    refreshCarousel(track);
  }
  function renderCabins() {
    const track = $("#cabinTrack");
    track.innerHTML = CORDILLA.cabins
      .map(
        (c, i) => `
      <article class="card">
        <div class="media">
          ${img(c.img, c.name)}
          <span class="media-badge">${c.decks}</span>
          ${c.vip ? '<span class="media-badge right">VIP Choice</span>' : ""}
          <div class="media-title"><small>${c.sub}</small><h3>${c.name}</h3></div>
        </div>
        <div class="card-body">
          <div class="card-meta"><span>${c.size}</span></div>
          <ul class="dot-list">${list(c.features)}</ul>
          <div class="rate-row"><small>From / Guest</small><span class="direct">${money(c.price)}</span></div>
          <button class="btn btn-dark btn-sm" data-cabin-pick="${i}">Choose This Suite</button>
        </div>
      </article>`,
      )
      .join("");
    refreshCarousel(track);
  }
  function renderVenues() {
    const track = $("#venueTrack");
    track.innerHTML = CORDILLA.venues
      .filter((v) => state.venue === "all" || v.cat === state.venue)
      .map(
        (v) => `
      <article class="card dark-card venue-card">
        <div class="card-meta"><span class="beat-tag">${v.cat}</span><span>${v.deck}</span></div>
        <h3 class="card-title">${v.name}</h3>
        <p class="card-desc">${v.desc}</p>
        <div class="venue-time">🕑 ${v.time}</div>
      </article>`,
      )
      .join("");
    refreshCarousel(track);
  }
  function fareCalc() {
    const route = CORDILLA.itineraries[Number($("#fareRoute").value)];
    const cabin = CORDILLA.cabins[Number($("#fareCabin").value)];
    const adults = Math.max(1, Number($("#fareAdults").value) || 1);
    const kids = Math.max(0, Number($("#fareKids").value) || 0);
    const interiorBase = CORDILLA.cabins[0].price;
    const perAdult = route.base * (cabin.price / interiorBase);
    const full = perAdult * adults;
    const member = $("#fareMember").checked;
    return {
      route,
      cabin,
      adults,
      kids,
      full,
      total: member ? full * 0.9 : full,
      member,
      date: $("#fareDate").value,
    };
  }
  function updateFare() {
    const f = fareCalc();
    $("#fareLabel").textContent =
      `Estimated All-Inclusive Cruise Quote (${f.adults} Adult${f.adults > 1 ? "s" : ""}${f.kids ? ` + ${f.kids} Kid${f.kids > 1 ? "s" : ""} free` : ""})`;
    $("#fareTotal").textContent = money(f.total);
    $("#fareOrig").textContent = f.member ? money(f.full) : "";
  }
  function fareText() {
    const f = fareCalc();
    return `Hi ELARIS, Cordilla Cruise quote:
• ${f.route.title} (${f.route.nights})
• Cabin: ${f.cabin.name}
• ${f.adults} adult(s), ${f.kids} kid(s)
• Sail date: ${f.date || "flexible"}
• Estimated: ${money(f.total)}${f.member ? " (KAAVYA -10%)" : ""}`;
  }
  function showCordPanel(name) {
    setActive($("#cordTabs"), $(`#cordTabs [data-panel="${name}"]`));
    $$(".cord-panel").forEach((p) =>
      p.classList.toggle("active", p.dataset.panel === name),
    );
    const panel = $(`.cord-panel[data-panel="${name}"]`);
    $$("[data-carousel]", panel).forEach((c) => {
      initCarousel(c);
      requestAnimationFrame(c._update);
    });
    initCruise3D(name);
  }

  // 3D parts load only when their tab is opened first time
  const cruise3dReady = {};
  function initCruise3D(name) {
    const C = window.ElarisCruise3D;
    if (!C || cruise3dReady[name]) return;
    if (name === "routes") {
      cruise3dReady[name] = true;
      C.initMap($("#routeMap"), {
        onReserve: (r) => {
          $("#fareRoute").value = r.fare;
          updateFare();
          showCordPanel("fare");
        },
      });
    }
    if (name === "rooms") {
      cruise3dReady[name] = true;
      C.initStateroom($("#stateroom3d"), {
        onReserve: (suite) => {
          const idx = CORDILLA.cabins.findIndex((c) => c.id === suite.id);
          if (idx >= 0) $("#fareCabin").value = idx;
          updateFare();
          showCordPanel("fare");
        },
      });
    }
    if (name === "tour") {
      cruise3dReady[name] = true;
      C.initTour($("#shipTour"));
    }
  }

  // =====================================================================
  //  10. HOTELS (OTA comparison)
  // =====================================================================
  const hotelRate = (h) => Math.round(Math.min(h.mmt, h.agoda, h.app) * 0.9);
  const hotelSave = (h) => Math.min(h.mmt, h.agoda, h.app) - hotelRate(h);

  function renderHotelTabs() {
    $("#otaBenefits").innerHTML = OTA_BENEFITS.map(
      ([t, s]) =>
        `<div class="feature"><i>✓</i><div><strong>${t}</strong><small>${s}</small></div></div>`,
    ).join("");
    $("#hotelTabs").innerHTML = HOTEL_TABS.map(
      ([id, l]) =>
        `<button class="pill pill-sm ${id === state.hotelTab ? "active" : ""}" data-hotel-tab="${id}">${l}</button>`,
    ).join("");
    $("#pricePolicy").textContent = PRICE_POLICY;
  }
  function renderHotels() {
    const q = state.hotelSearch.trim().toLowerCase();
    let items = HOTELS.filter(
      (h) =>
        (state.hotelTab === "all" || h.cat === state.hotelTab) &&
        (!q || [h.name, h.loc, h.room].join(" ").toLowerCase().includes(q)),
    );
    if (state.hotelSort === "savings")
      items.sort((a, b) => hotelSave(b) - hotelSave(a));
    if (state.hotelSort === "price-asc")
      items.sort((a, b) => hotelRate(a) - hotelRate(b));
    if (state.hotelSort === "price-desc")
      items.sort((a, b) => hotelRate(b) - hotelRate(a));
    const track = $("#hotelTrack");
    track.innerHTML = items.length
      ? items
          .map((h) => {
            const i = HOTELS.indexOf(h);
            const held = state.holds.includes(i);
            return `
        <article class="card">
          <div class="media">
            ${img(h.img, h.name)}
            <span class="media-badge">${h.badge}</span>
            <div class="media-title"><small>${h.loc}</small><h3>${h.name}</h3></div>
          </div>
          <div class="card-body">
            <p class="card-desc"><b>${h.room}</b></p>
            <table class="ota-table">
              <tr><td>MakeMyTrip</td><td>${money(h.mmt)}</td></tr>
              <tr><td>Agoda</td><td>${money(h.agoda)}</td></tr>
              <tr><td>Official Brand App</td><td>${money(h.app)}</td></tr>
            </table>
            <div class="kaavya-rate">
              <small>KAAVYA Direct Member Rate</small>
              <strong>${money(hotelRate(h))}</strong> / night
              <span>10% Guaranteed Less · Save ${money(hotelSave(h))}/night</span>
            </div>
            <ul class="dot-list">${list(h.perks)}</ul>
            <div class="card-actions">
              <button class="btn btn-dark btn-sm" data-hotel-claim="${i}">Claim 10% Less</button>
              <button class="btn btn-outline-dark btn-sm hold-btn ${held ? "held" : ""}" data-hotel-hold="${i}">${held ? "Release Hold" : "Hold Quote"}</button>
            </div>
          </div>
        </article>`;
          })
          .join("")
      : `<div class="car-empty">No hotels match your search.</div>`;
    refreshCarousel(track);
  }
  function toggleHold(i) {
    if (state.holds.includes(i)) {
      state.holds = state.holds.filter((x) => x !== i);
      toast("Quote hold released.");
    } else {
      state.holds.push(i);
      toast("Quote held · see ♥ at the top.");
    }
    saveHolds();
    renderHolds();
    $$(`[data-hotel-hold="${i}"]`).forEach((b) => {
      const held = state.holds.includes(i);
      b.classList.toggle("held", held);
      b.textContent = held ? "Release Hold" : "Hold Quote";
    });
  }
  function renderHolds() {
    state.holds = state.holds.filter((i) => HOTELS[i]);
    $("#holdBadge").textContent = state.holds.length;
    $("#holdsItems").innerHTML = state.holds.length
      ? state.holds
          .map((i) => {
            const h = HOTELS[i];
            return `<div class="hold-item">${img(h.img, h.name)}<div><strong>${h.name}</strong><small>${money(hotelRate(h))} / night</small></div><button data-hotel-hold="${i}" aria-label="Remove">✕</button></div>`;
          })
          .join("")
      : `<p class="muted" style="text-align:center;margin-top:40px">No held quotes yet. Tap “Hold Quote” on any hotel.</p>`;
  }

  // =====================================================================
  //  11. ARCHITECTURE
  // =====================================================================
  function renderArchitecture() {
    $("#archTabs").innerHTML = ARCHITECTURE.properties
      .map(
        (p, i) =>
          `<button class="pill pill-sm ${i === state.archIdx ? "active" : ""}" data-arch="${i}">${p.grade} · ${p.name}</button>`,
      )
      .join("");
    const p = ARCHITECTURE.properties[state.archIdx];
    $("#archStage").innerHTML =
      `${img(p.img, p.name)}<div class="arch-cap"><small>${p.grade} · KAAVYA GROUPS Sanctuary</small><h3>${p.name}</h3><p>${p.loc} · ${p.size}</p></div>`;
    $("#archFurnish").innerHTML = list(ARCHITECTURE.furnishings);
    const track = $("#vantageTrack");
    if (!track.children.length) {
      track.innerHTML = ARCHITECTURE.vantage
        .map(
          ([t, s, d, src], i) =>
            `<article class="photo-card">${img(src, d)}<div class="cap"><small>${i + 1} · ${t}</small><h4>${s}</h4><p>${d}</p></div></article>`,
        )
        .join("");
      refreshCarousel(track);
    }
  }

  // =====================================================================
  //  12. GALLERY
  // =====================================================================
  function renderGallery() {
    $("#galTabs").innerHTML = GALLERY_TABS.map(
      ([id, l]) =>
        `<button class="pill pill-sm ${id === state.galTab ? "active" : ""}" data-gal-tab="${id}">${l}</button>`,
    ).join("");
    const track = $("#galTrack");
    track.innerHTML = GALLERY.filter(
      (g) => state.galTab === "all" || g.cat === state.galTab,
    )
      .map(
        (g) => `
      <article class="gallery-slide">
        ${img(g.img, g.title)}
        <span class="loc">📍 ${g.loc}</span>
        <div class="cap"><small>${g.tag}</small><h3>${g.title}</h3><p>${g.desc}</p></div>
      </article>`,
      )
      .join("");
    refreshCarousel(track);
  }

  // =====================================================================
  //  13–14. PILLARS & TESTIMONIALS
  // =====================================================================
  function renderPillars() {
    const track = $("#pillarTrack");
    track.innerHTML = PILLARS.map(
      ([t, d, s, l], i) => `
      <article class="pillar-card">
        <small>PILLAR 0${i + 1}</small>
        <h3>${t}</h3>
        <p>${d}</p>
        <div class="pillar-stat"><strong>${s}</strong><span>${l}</span></div>
      </article>`,
    ).join("");
    initCarousel(track.closest("[data-carousel]"));
  }
  function renderTestimonials() {
    const track = $("#testTrack");
    track.innerHTML = TESTIMONIALS.map(
      (t) => `
      <article class="testimonial">
        <span class="verified">Verified Patron</span>
        <div class="stars">★ ★ ★ ★ ★</div>
        <blockquote>“${t.quote}”</blockquote>
        <strong>${t.name}</strong>
        <span>${t.role}</span>
        <span>${t.meta}</span>
      </article>`,
    ).join("");
    initCarousel(track.closest("[data-carousel]"));
  }

  // =====================================================================
  //  15. CONTACT + FOOTER
  // =====================================================================
  function renderContact() {
    $("#contactLines").innerHTML = `
      <div><small>24/7 WhatsApp Concierge</small><a href="${waLink("Hi ELARIS")}" target="_blank" rel="noopener">${CONTACT.whatsappDisplay}</a></div>
      <div><small>Telephone Concierge</small><p>${CONTACT.phones}</p></div>
      <div><small>Executive Mail & Leads</small><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
      <div><small>Corporate Headquarters & Registered Office</small><p>${CONTACT.address}</p><a href="${CONTACT.mapsUrl}" target="_blank" rel="noopener">Open Directions on Maps ↗</a> · Liaison: ${CONTACT.liaison}</div>`;
    $("#contactWaBtn").href = waLink("Hi ELARIS, I'd like to plan a journey.");
    $("#fabWa").href = waLink(
      "Hi ELARIS, I'd like to speak with the concierge.",
    );
    $$(".js-wa-display").forEach(
      (e) => (e.textContent = CONTACT.whatsappDisplay),
    );
    $("#footAddress").innerHTML =
      `Registered Corporate Office: ${CONTACT.address} · <a href="${CONTACT.mapsUrl}" target="_blank" rel="noopener">View on Google Maps ↗</a>`;
    $("#socialList").innerHTML = SOCIAL.map(
      ([n, h, c, url]) =>
        `<li><a href="${url}" target="_blank" rel="noopener">${n} · ${h}</a> <small>(${c})</small></li>`,
    ).join("");
    const destOpts =
      DESTINATIONS.map((d) => `<option>${d.name}</option>`).join("") +
      "<option>India – Domestic Holidays</option>";
    $("#inqDest").innerHTML = destOpts;
    $("#finderDest").innerHTML = destOpts;
    $("#yearSpan").textContent = new Date().getFullYear();
  }
  function enquiryText() {
    return `New Enquiry — ELARIS
Name: ${$("#inqName").value.trim()}
Mobile: ${$("#inqPhone").value.trim()}
Email: ${$("#inqEmail").value.trim()}
Destination: ${$("#inqDest").value}
Travel date: ${$("#inqDate").value || "flexible"}
Travellers: ${$("#inqGuests").value}
Service: ${$("#inqService").value}
Requests: ${$("#inqNotes").value.trim() || "-"}`;
  }

  // =====================================================================
  //  MODAL
  // =====================================================================
  function openModal(html) {
    $("#modalBody").innerHTML = html;
    $("#modalOverlay").classList.add("open");
    $(".modal").scrollTop = 0;
  }
  function closeModal() {
    $("#modalOverlay").classList.remove("open");
  }

  // =====================================================================
  //  SECTION DOTS + SCROLL EFFECTS
  // =====================================================================
  function setupSectionDots() {
    const sections = $$("section[data-label]");
    $("#sectionDots").innerHTML =
      `<a href="#hero" data-id="hero"><span>Home</span></a>` +
      sections
        .map(
          (s) =>
            `<a href="#${s.id}" data-id="${s.id}"><span>${s.dataset.label}</span></a>`,
        )
        .join("");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting)
            $$("#sectionDots a").forEach((a) =>
              a.classList.toggle("active", a.dataset.id === en.target.id),
            );
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [$("#hero"), ...sections].forEach((s) => io.observe(s));
  }

  // =====================================================================
  //  EVENTS
  // =====================================================================
  function bindEvents() {
    window.addEventListener(
      "scroll",
      () => $("#siteHeader").classList.toggle("scrolled", scrollY > 50),
      { passive: true },
    );
    $("#openMobileBtn").onclick = () => $("#mobileNav").classList.add("open");
    $("#closeMobileBtn").onclick = () =>
      $("#mobileNav").classList.remove("open");
    $$("#mobileNav a").forEach((a) =>
      a.addEventListener("click", () =>
        $("#mobileNav").classList.remove("open"),
      ),
    );

    $("#currencySelect").onchange = (e) => {
      state.currency = e.target.value;
      renderPrices();
      toast(`Prices shown in ${state.currency}`);
    };

    // Hero
    $("#heroPrev").onclick = () => goHero(state.heroIdx - 1);
    $("#heroNext").onclick = () => goHero(state.heroIdx + 1);
    $("#heroDots").onclick = (e) => {
      const b = e.target.closest("button");
      if (b) goHero(Number(b.dataset.i));
    };
    $("#journeyFinder").onsubmit = (e) => {
      e.preventDefault();
      const i = DESTINATIONS.findIndex(
        (d) => d.name === $("#finderDest").value,
      );
      if (i >= 0) selectDest(i);
      $("#destinations").scrollIntoView({ behavior: "smooth" });
    };

    // Experiences
    $("#expModeTabs").onclick = (e) => {
      const b = e.target.closest("[data-mode]");
      if (!b) return;
      state.expMode = b.dataset.mode;
      setActive($("#expModeTabs"), b);
      renderExperiences();
    };
    $("#expStyleTabs").onclick = (e) => {
      const b = e.target.closest("[data-style]");
      if (!b) return;
      state.expStyle = b.dataset.style;
      setActive($("#expStyleTabs"), b);
      renderExperiences();
    };
    $("#expSearch").oninput = (e) => {
      state.expSearch = e.target.value;
      renderExperiences();
    };
    $("#expSort").onchange = (e) => {
      state.expSort = e.target.value;
      renderExperiences();
    };

    // Weather unit
    $("#unitToggle").onclick = (e) => {
      const b = e.target.closest("[data-unit]");
      if (!b) return;
      state.unit = b.dataset.unit;
      setActive($("#unitToggle"), b);
      renderRadar();
      renderDestPanel();
    };

    // Membership calculator
    $("#calcTier").onclick = (e) => {
      const b = e.target.closest("[data-tier]");
      if (!b) return;
      state.tierIdx = Number(b.dataset.tier);
      setActive($("#calcTier"), b);
      updateCalc();
    };
    $("#calcGuests").oninput = (e) => {
      state.calcGuests = Number(e.target.value);
      updateCalc();
    };
    $("#calcInflation").onclick = (e) => {
      const b = e.target.closest("[data-inf]");
      if (!b) return;
      state.calcInf = Number(b.dataset.inf);
      setActive($("#calcInflation"), b);
      updateCalc();
    };
    $("#calcBookBtn").onclick = () => tierBook(state.tierIdx);

    // Resorts filters
    $("#resBrand").onchange = (e) => (
      (state.resBrand = e.target.value),
      renderResorts()
    );
    $("#resRating").onchange = (e) => (
      (state.resRating = e.target.value),
      renderResorts()
    );
    $("#resLoc").onchange = (e) => (
      (state.resLoc = e.target.value),
      renderResorts()
    );

    // Launch tabs + estimator buttons
    $("#expTabs").onclick = (e) => {
      const b = e.target.closest("[data-launch-tab]");
      if (!b) return;
      state.launchTab = b.dataset.launchTab;
      setActive($("#expTabs"), b);
      renderLaunches();
    };
    $("#estWaBtn").onclick = () => openWa(estimateText());
    $("#estDocketBtn").onclick = () =>
      prefill(
        "Newly Launched Expedition",
        estimateText().replace("Hi ELARIS, my expedition estimate:\n", ""),
      );

    // Neffidity
    $("#neffWater").onclick = (e) => {
      const b = e.target.closest("[data-water]");
      if (!b) return;
      state.neffWater = b.dataset.water;
      setActive($("#neffWater"), b);
      renderNeffidity();
    };
    $("#neffType").onclick = (e) => {
      const b = e.target.closest("[data-type]");
      if (!b) return;
      state.neffType = b.dataset.type;
      setActive($("#neffType"), b);
      renderNeffidity();
    };

    // Cordilla
    $("#cordTabs").onclick = (e) => {
      const b = e.target.closest("[data-panel]");
      if (b) showCordPanel(b.dataset.panel);
    };
    $("#cordGalTabs").onclick = (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      state.cordGal = b.dataset.cat;
      setActive($("#cordGalTabs"), b);
      renderCordGallery();
    };
    $("#portTabs").onclick = (e) => {
      const b = e.target.closest("[data-port]");
      if (!b) return;
      state.port = b.dataset.port;
      setActive($("#portTabs"), b);
      renderItineraries();
    };
    $("#venueTabs").onclick = (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      state.venue = b.dataset.cat;
      setActive($("#venueTabs"), b);
      renderVenues();
    };
    [
      "#fareRoute",
      "#fareCabin",
      "#fareAdults",
      "#fareKids",
      "#fareMember",
      "#fareDate",
    ].forEach((s) => {
      $(s).addEventListener("input", updateFare);
      $(s).addEventListener("change", updateFare);
    });
    $("#fareWaBtn").onclick = () => openWa(fareText());
    $("#fareBookBtn").onclick = () =>
      prefill(
        "Cordilla Cruise",
        fareText().replace("Hi ELARIS, Cordilla Cruise quote:\n", ""),
      );

    // Hotels
    $("#hotelTabs").onclick = (e) => {
      const b = e.target.closest("[data-hotel-tab]");
      if (!b) return;
      state.hotelTab = b.dataset.hotelTab;
      setActive($("#hotelTabs"), b);
      renderHotels();
    };
    $("#hotelSearch").oninput = (e) => (
      (state.hotelSearch = e.target.value),
      renderHotels()
    );
    $("#hotelSort").onchange = (e) => (
      (state.hotelSort = e.target.value),
      renderHotels()
    );
    $("#openHoldsBtn").onclick = () => $("#holdsOverlay").classList.add("open");
    $("#holdsClose").onclick = () =>
      $("#holdsOverlay").classList.remove("open");
    $("#holdsEnquire").onclick = () => {
      $("#holdsOverlay").classList.remove("open");
      const names = state.holds.map((i) => HOTELS[i].name);
      prefill(
        "Hotel Booking (-10%)",
        names.length ? `Held quotes: ${names.join(", ")}` : "",
      );
    };

    // Architecture & gallery
    $("#archTabs").onclick = (e) => {
      const b = e.target.closest("[data-arch]");
      if (!b) return;
      state.archIdx = Number(b.dataset.arch);
      renderArchitecture();
    };
    $("#galTabs").onclick = (e) => {
      const b = e.target.closest("[data-gal-tab]");
      if (!b) return;
      state.galTab = b.dataset.galTab;
      renderGallery();
    };

    // Delegated clicks for buttons inside rendered cards/modals
    document.addEventListener("click", (e) => {
      const t = e.target.closest(
        "[data-exp-detail],[data-exp-reserve],[data-dest],[data-plan-dest],[data-tier-book],[data-tier-enquire],[data-res-detail],[data-res-book],[data-launch-detail],[data-launch-book],[data-neff-detail],[data-neff-book],[data-itin-price],[data-cabin-pick],[data-hotel-claim],[data-hotel-hold],[data-close-then]",
      );
      if (!t) return;
      const d = t.dataset;
      if (d.closeThen) {
        closeModal();
        const i = Number(d.i);
        ({
          "exp-reserve": expReserve,
          "res-book": resortBook,
          "launch-book": launchBook,
          "neff-book": neffBook,
        })[d.closeThen](i);
        return;
      }
      if (d.expDetail) return expDetail(Number(d.expDetail));
      if (d.expReserve) return expReserve(Number(d.expReserve));
      if (d.dest !== undefined && !t.closest("#destPanel"))
        return selectDest(Number(d.dest), t.classList.contains("radar-chip"));
      if (d.planDest)
        return (
          prefill(
            "Luxury Holidays (Ultra-Bespoke)",
            `Destination: ${DESTINATIONS[Number(d.planDest)].name}`,
          ),
          ($("#inqDest").value = DESTINATIONS[Number(d.planDest)].name)
        );
      if (d.tierBook) return tierBook(Number(d.tierBook));
      if (d.tierEnquire) return prefill(TIERS[Number(d.tierEnquire)].name);
      if (d.resDetail) return resortDetail(Number(d.resDetail));
      if (d.resBook) return resortBook(Number(d.resBook));
      if (d.launchDetail) return launchDetail(Number(d.launchDetail));
      if (d.launchBook) return launchBook(Number(d.launchBook));
      if (d.neffDetail) return neffDetail(Number(d.neffDetail));
      if (d.neffBook) return neffBook(Number(d.neffBook));
      if (d.itinPrice) {
        $("#fareRoute").value = d.itinPrice;
        updateFare();
        return showCordPanel("fare");
      }
      if (d.cabinPick) {
        $("#fareCabin").value = d.cabinPick;
        updateFare();
        return showCordPanel("fare");
      }
      if (d.hotelClaim) {
        const h = HOTELS[Number(d.hotelClaim)];
        return prefill(
          "Hotel Booking (-10%)",
          `Hotel: ${h.name} — ${h.room} (KAAVYA rate ${money(hotelRate(h))}/night)`,
        );
      }
      if (d.hotelHold) return toggleHold(Number(d.hotelHold));
    });

    // Modal close
    $("#modalClose").onclick = closeModal;
    $$(".overlay").forEach((ov) =>
      ov.addEventListener(
        "click",
        (e) => e.target === ov && ov.classList.remove("open"),
      ),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape")
        $$(".overlay.open, .mobile-nav.open").forEach((el) =>
          el.classList.remove("open"),
        );
    });

    // Enquiry form → WhatsApp
    $("#inquiryForm").onsubmit = (e) => {
      e.preventDefault();
      const name = $("#inqName").value.trim();
      const phone = $("#inqPhone").value.trim();
      const email = $("#inqEmail").value.trim();
      const status = $("#formStatus");
      if (
        !name ||
        phone.replace(/\D/g, "").length < 8 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        status.className = "form-status err";
        status.textContent =
          "Please enter your full name, a valid mobile number and email address.";
        return;
      }
      openWa(enquiryText());
      status.className = "form-status ok";
      status.textContent = `Thank you, ${name}. WhatsApp has opened with your enquiry — press send and our concierge will respond within 90 minutes.`;
    };
    $("#inqWaBtn").onclick = () =>
      openWa("Hi ELARIS, I'd like help planning a journey.");
    $("#newsletterForm").onsubmit = (e) => {
      e.preventDefault();
      $("#newsletterEmail").value = "";
      toast("Thank you — you're on the Private Gazette list.");
    };
  }

  // Re-render everything that shows a price (used on currency change)
  function renderPrices() {
    renderExperiences();
    renderDestPanel();
    renderTiers();
    renderResorts();
    renderLaunches();
    updateEstimator();
    renderNeffidity();
    renderItineraries();
    renderCabins();
    updateFare();
    renderHotels();
    renderHolds();
  }

  // Scroll reveal
  function setupReveal() {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 },
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  // ---------- INIT ----------
  renderHero();
  renderAbout();
  renderExperiences();
  renderDestinations();
  renderTiers();
  renderResorts();
  renderLaunchTabs();
  renderLaunches();
  setupEstimator();
  renderNeffidity();
  renderCordilla();
  renderHotelTabs();
  renderHotels();
  renderHolds();
  renderArchitecture();
  renderGallery();
  renderPillars();
  renderTestimonials();
  renderContact();
  bindEvents();
  setupSectionDots();
  setupReveal();
  $$("[data-carousel]").forEach(initCarousel);
})();
