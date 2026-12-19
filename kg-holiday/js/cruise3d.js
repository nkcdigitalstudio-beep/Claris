// =====================================================================
//  ELARIS – CORDILLA CRUISE 3D (route chart, 3D stateroom, 360° tour)
//  You normally don't need to edit this file.
//  Ports, routes, suite texts & tour stops → data.js
// =====================================================================
(() => {
  // India + Sri Lanka coastline for the route chart (SVG path)
  const COAST =
    "M777 680L777 685L773 688L777 685L782 687L790 698L783 703L787 707L787 713L783 723L777 728L777 748L772 755L772 772L768 775L770 780L767 782L768 808L772 817L770 827L773 833L772 843L785 883L798 892L817 893L825 887L837 885L857 877L873 863L878 855L883 837L882 813L875 795L867 788L865 782L860 777L853 752L850 755L845 753L847 743L830 722L823 707L803 692L792 678ZM998 0L363 0L363 5L372 5L365 20L378 20L370 23L377 27L370 37L370 52L377 53L377 60L380 62L383 70L385 85L377 97L377 113L373 117L378 148L385 150L380 153L380 170L385 168L388 162L392 163L392 167L397 168L388 172L388 180L383 180L383 187L387 192L385 200L388 207L395 208L393 212L390 212L390 218L397 232L398 245L405 263L408 282L407 287L412 305L410 310L413 313L418 337L425 342L433 362L438 367L435 370L438 367L440 368L443 387L447 388L453 402L462 407L463 417L468 422L475 447L482 457L492 510L508 542L510 552L533 575L537 587L542 590L550 608L553 627L563 645L572 670L575 697L580 710L583 712L588 730L618 763L633 773L643 775L647 770L653 770L658 765L670 760L675 752L677 732L687 720L697 715L703 715L707 712L725 708L718 700L718 693L732 672L737 668L737 658L742 652L772 652L770 593L765 583L765 577L770 558L788 530L795 493L798 487L795 472L792 468L792 453L787 445L787 428L790 413L783 403L782 393L783 373L790 365L792 357L798 348L812 342L823 342L825 352L833 350L833 345L845 332L845 325L850 318L857 315L877 317L905 303L908 300L910 288L907 288L903 283L908 275L925 262L955 248L983 218L998 210ZM178 0L240 60L268 73L278 73L297 65L303 65L308 60L340 47L340 42L352 23L347 13L348 3L353 2Z";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // =====================================================================
  //  A. INTERACTIVE NAUTICAL ROUTE CHART (SVG)
  // =====================================================================
  const MAP = { lon0: 66, lon1: 84, lat0: 5, lat1: 22, w: 1000, h: 944 };
  const px = (lat, lon) => [
    ((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w,
    ((MAP.lat1 - lat) / (MAP.lat1 - MAP.lat0)) * MAP.h,
  ];

  function smoothPath(pts) {
    // Catmull-Rom → cubic Bezier
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i],
        p1 = pts[i],
        p2 = pts[i + 1],
        p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }

  function initMap(root, opts = {}) {
    const st = {
      route: 0,
      filter: "all",
      playing: true,
      speed: 1,
      zoom: 1,
      t: 0,
      port: null,
    };
    root.innerHTML = `
      <div class="rm-head">
        <div class="pill-row tabs-scroll rm-routes"></div>
      </div>
      <div class="rm-layout">
        <div class="rm-mapcard">
          <div class="rm-toolbar">
            <div class="rm-title"><b class="rm-rname"></b><span class="rm-rmeta"></span></div>
            <div class="rm-tools">
              <button class="gbtn on" data-f="all">All Hotspots</button>
              <button class="gbtn" data-f="landmark">Landmarks</button>
              <button class="gbtn" data-f="resort">Partner Resorts</button>
              <button class="gbtn rm-play">❚❚ Pause</button>
              <button class="gbtn rm-speed">1x</button>
              <button class="gbtn rm-zin" aria-label="Zoom in">＋</button>
              <button class="gbtn rm-zout" aria-label="Zoom out">－</button>
            </div>
          </div>
          <div class="rm-svgwrap"></div>
          <div class="rm-legend"><span><i class="lg-port"></i>Cruise Port</span><span><i class="lg-land"></i>Landmark</span><span><i class="lg-res"></i>Partner Resort</span><em class="rm-sim"></em></div>
        </div>
        <aside class="rm-side">
          <div class="rm-label">Stopover Ports on This Route</div>
          <div class="rm-stops"></div>
          <div class="rm-dossier"></div>
          <div class="rm-label">Active Sea Legs</div>
          <div class="rm-legs"></div>
          <button class="btn btn-gold rm-reserve">Price &amp; Reserve This Route →</button>
        </aside>
      </div>`;

    const svgWrap = $(".rm-svgwrap", root);
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${MAP.w} ${MAP.h}`);
    svg.setAttribute("class", "rm-svg");
    svgWrap.appendChild(svg);

    // static layers
    let grid = "";
    for (let lat = 6; lat <= 20; lat += 2) {
      const y = px(lat, 66)[1];
      grid += `<line x1="0" y1="${y}" x2="${MAP.w}" y2="${y}" class="rm-grid"/><text x="8" y="${y - 4}" class="rm-gridtx">${lat}°N</text>`;
    }
    for (let lon = 68; lon <= 82; lon += 2) {
      const x = px(10, lon)[0];
      grid += `<line x1="${x}" y1="0" x2="${x}" y2="${MAP.h}" class="rm-grid"/><text x="${x + 4}" y="${MAP.h - 8}" class="rm-gridtx">${lon}°E</text>`;
    }
    svg.innerHTML = `
      <defs>
        <radialGradient id="rmSea" cx="40%" cy="55%" r="80%"><stop offset="0" stop-color="#173a8a"/><stop offset="1" stop-color="#0a1642"/></radialGradient>
        <filter id="rmGlow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="${MAP.w}" height="${MAP.h}" fill="url(#rmSea)"/>
      ${grid}
      <path d="${COAST}" class="rm-land"/>
      <text x="${px(15, 69)[0]}" y="${px(15, 69)[1]}" class="rm-region">ARABIAN SEA</text>
      <text x="${px(17.5, 76.2)[0]}" y="${px(17.5, 76.2)[1]}" class="rm-region">PENINSULAR INDIA</text>
      <text x="${px(15.5, 81.2)[0]}" y="${px(15.5, 81.2)[1]}" class="rm-region">BAY OF BENGAL</text>
      <g class="rm-routeg"></g>
      <g class="rm-spots"></g>
      <g class="rm-shipg"><circle r="16" class="rm-shiphalo"/><circle r="8" class="rm-ship"/><text class="rm-shiptx" y="-16">MV Empress</text></g>`;

    const routeG = $(".rm-routeg", svg);
    const spotsG = $(".rm-spots", svg);
    const ship = $(".rm-shipg", svg);

    // spots
    spotsG.innerHTML = CRUISE_SPOTS.map((s, i) => {
      const [x, y] = px(s.lat, s.lon);
      const shape =
        s.type === "resort"
          ? `<rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" class="sp-res"/>`
          : s.type === "landmark"
            ? `<circle r="6" class="sp-land"/>`
            : `<circle r="9" class="sp-port"/><circle r="4" class="sp-portdot"/>`;
      const anchor = s.lon < 75 && s.type !== "port" ? "end" : "start";
      const dx = anchor === "end" ? -12 : 12;
      return `<g class="rm-spot t-${s.type}" data-i="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${shape}<text x="${dx}" y="4" text-anchor="${anchor}">${s.name}</text></g>`;
    }).join("");

    // route tabs
    $(".rm-routes", root).innerHTML = CRUISE_ROUTES.map(
      (r, i) =>
        `<button class="pill pill-sm ${i === 0 ? "active" : ""}" data-r="${i}">${r.name}</button>`,
    ).join("");

    let pathEl = null,
      pathLen = 1;
    function drawRoute() {
      const r = CRUISE_ROUTES[st.route];
      const pts = r.path.map(([la, lo]) => px(la, lo));
      const d = smoothPath(pts);
      routeG.innerHTML = `<path d="${d}" class="rm-trackglow" filter="url(#rmGlow)"/><path d="${d}" class="rm-track"/><path d="${d}" class="rm-dash"/>`;
      // leg labels
      const portPts = r.stops.map((n) => {
        const s = CRUISE_SPOTS.find((x) => x.name === n);
        return px(s.lat, s.lon);
      });
      r.legs.forEach((nm, k) => {
        const a = portPts[k],
          b = portPts[k + 1];
        if (!a || !b) return;
        const mx = (a[0] + b[0]) / 2 - 40,
          my = (a[1] + b[1]) / 2;
        routeG.insertAdjacentHTML(
          "beforeend",
          `<g transform="translate(${mx.toFixed(0)} ${my.toFixed(0)})"><rect x="-4" y="-14" width="96" height="22" rx="6" class="rm-legbox"/><text x="44" y="2" text-anchor="middle" class="rm-legtx">L${k + 1}: ${nm} NM</text></g>`,
        );
      });
      pathEl = $$("path", routeG)[1];
      pathLen = pathEl.getTotalLength();
      st.t = 0;
      // highlight spots on route
      $$(".rm-spot", spotsG).forEach((g) => {
        const s = CRUISE_SPOTS[+g.dataset.i];
        g.classList.toggle("on-route", r.stops.includes(s.name));
      });
      $(".rm-rname", root).textContent = r.name;
      $(".rm-rmeta", root).textContent = ` · ${r.distance} · ${r.type}`;
      $(".rm-stops", root).innerHTML = r.stops
        .filter((n, k) => r.stops.indexOf(n) === k)
        .map(
          (n, k) =>
            `<button class="rm-stop" data-port="${n}"><small>#${k + 1}</small>${n}</button>`,
        )
        .join("");
      $(".rm-legs", root).innerHTML = r.legs
        .map(
          (nm, k) =>
            `<div class="leg-row"><span>Leg ${k + 1}: ${r.stops[k]} → ${r.stops[k + 1]}</span><b>${nm} NM</b></div>`,
        )
        .join("");
      applyZoom();
      showPort(r.stops[1] || r.stops[0]);
    }

    function showPort(name) {
      st.port = name;
      const s = CRUISE_SPOTS.find((x) => x.name === name);
      $$(".rm-stop", root).forEach((b) =>
        b.classList.toggle("active", b.dataset.port === name),
      );
      const near = CRUISE_SPOTS.filter(
        (x) =>
          x.type !== "port" && Math.hypot(x.lat - s.lat, x.lon - s.lon) < 1.2,
      );
      $(".rm-dossier", root).innerHTML = `
        <div class="rm-dhead"><small>Port Stopover Dossier</small><em>${s.lat.toFixed(2)}°N, ${s.lon.toFixed(2)}°E</em></div>
        <h4>${s.name}</h4>
        <p>${s.info}</p>
        <div class="rm-dgrid"><div><small>Schedule Window</small>${s.schedule}</div></div>
        <div class="rm-label">Top Shore Excursions</div>
        <ul class="dp-list">${(s.excursions || []).map((e) => `<li>${e}</li>`).join("")}</ul>
        ${near.length ? `<div class="rm-label">Landmarks & Partner Resorts</div>${near.map((n) => `<div class="spot"><span>${n.type === "resort" ? "◆" : "●"}</span><div>${n.name}<small>${n.note}</small></div></div>`).join("")}` : ""}`;
    }
    function showSpotInfo(s) {
      if (s.type === "port") return showPort(s.name);
      $(".rm-dossier", root).innerHTML = `
        <div class="rm-dhead"><small>${s.type === "resort" ? "Partner Luxury Resort" : "Major Landmark"}</small><em>${s.lat.toFixed(2)}°N, ${s.lon.toFixed(2)}°E</em></div>
        <h4>${s.name}</h4><p>${s.note}</p>`;
    }

    function applyZoom() {
      const r = CRUISE_ROUTES[st.route];
      const pts = r.path.map(([la, lo]) => px(la, lo));
      const xs = pts.map((p) => p[0]),
        ys = pts.map((p) => p[1]);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2,
        cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      const w = MAP.w / st.zoom,
        h = MAP.h / st.zoom;
      const x = Math.max(0, Math.min(MAP.w - w, cx - w / 2)),
        y = Math.max(0, Math.min(MAP.h - h, cy - h / 2));
      svg.setAttribute(
        "viewBox",
        `${x.toFixed(0)} ${y.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`,
      );
      svg.style.setProperty("--zs", 1 / st.zoom);
    }

    // events
    $(".rm-routes", root).addEventListener("click", (e) => {
      const b = e.target.closest("[data-r]");
      if (!b) return;
      st.route = +b.dataset.r;
      $$(".rm-routes .pill", root).forEach((p) =>
        p.classList.toggle("active", p === b),
      );
      st.zoom = 1.6;
      drawRoute();
    });
    $$("[data-f]", root).forEach((b) =>
      b.addEventListener("click", () => {
        st.filter = b.dataset.f;
        $$("[data-f]", root).forEach((x) => x.classList.toggle("on", x === b));
        svg.dataset.filter = st.filter;
      }),
    );
    $(".rm-play", root).onclick = (e) => {
      st.playing = !st.playing;
      e.currentTarget.textContent = st.playing ? "❚❚ Pause" : "▶ Play";
    };
    $(".rm-speed", root).onclick = (e) => {
      st.speed = st.speed === 1 ? 2 : st.speed === 2 ? 4 : 1;
      e.currentTarget.textContent = st.speed + "x";
    };
    $(".rm-zin", root).onclick = () => (
      (st.zoom = Math.min(3, st.zoom + 0.4)),
      applyZoom()
    );
    $(".rm-zout", root).onclick = () => (
      (st.zoom = Math.max(1, st.zoom - 0.4)),
      applyZoom()
    );
    spotsG.addEventListener("click", (e) => {
      const g = e.target.closest(".rm-spot");
      if (g) showSpotInfo(CRUISE_SPOTS[+g.dataset.i]);
    });
    $(".rm-stops", root).addEventListener("click", (e) => {
      const b = e.target.closest("[data-port]");
      if (b) showPort(b.dataset.port);
    });
    $(".rm-reserve", root).onclick = () =>
      opts.onReserve && opts.onReserve(CRUISE_ROUTES[st.route]);

    // animation
    let last = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      const dt = (now - last) / 1000;
      last = now;
      if (!pathEl || !root.offsetParent) return;
      if (st.playing) st.t = (st.t + dt * 0.06 * st.speed) % 1;
      const p = pathEl.getPointAtLength(st.t * pathLen);
      ship.setAttribute(
        "transform",
        `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${(1 / st.zoom) ** 0.5})`,
      );
      const r = CRUISE_ROUTES[st.route];
      const leg = Math.min(r.legs.length, Math.floor(st.t * r.legs.length) + 1);
      $(".rm-sim", root).textContent =
        `MV Empress Live Sim · Leg ${leg}/${r.legs.length}`;
    }
    st.zoom = 1.6;
    drawRoute();
    requestAnimationFrame(tick);
  }

  // =====================================================================
  //  B. SHARED 3D STAGE (Three.js)
  // =====================================================================
  const TIMES = {
    morning: {
      top: 0x5aa9e6,
      bottom: 0xfde7c8,
      sea: 0x1d6aa5,
      sun: 0xffffff,
      sunI: 1.0,
      amb: 0.75,
      lamps: 0,
      stars: 0,
    },
    sunset: {
      top: 0xa3260f,
      bottom: 0xf6a04d,
      sea: 0x3c4f7c,
      sun: 0xffb27a,
      sunI: 0.95,
      amb: 0.6,
      lamps: 0.4,
      stars: 0,
    },
    evening: {
      top: 0x040a1f,
      bottom: 0x1c2d63,
      sea: 0x0b1733,
      sun: 0x8fa2ff,
      sunI: 0.25,
      amb: 0.32,
      lamps: 1.3,
      stars: 1,
    },
  };
  TIMES.day = TIMES.morning;
  TIMES.starlight = TIMES.evening;

  function createStage(holder, cfg = {}) {
    if (typeof THREE === "undefined") {
      holder.innerHTML = `<div class="globe-fallback">3D view needs an internet connection to load.</div>`;
      return null;
    }
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    holder.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(cfg.fov || 70, 1, 0.05, 2000);
    camera.rotation.order = "YXZ";

    // sky dome
    const skyU = {
      top: { value: new THREE.Color() },
      bottom: { value: new THREE.Color() },
    };
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(900, 32, 16),
      new THREE.ShaderMaterial({
        uniforms: skyU,
        side: THREE.BackSide,
        depthWrite: false,
        vertexShader: `varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 top; uniform vec3 bottom; varying float vY; void main(){ float t = smoothstep(-0.05, 0.6, vY); gl_FragColor = vec4(mix(bottom, top, t), 1.0); }`,
      }),
    );
    scene.add(sky);
    // stars
    const sg = new THREE.BufferGeometry();
    const sp = [];
    for (let i = 0; i < 900; i++) {
      const v = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() * 0.9 + 0.05,
        Math.random() - 0.5,
      )
        .normalize()
        .multiplyScalar(850);
      sp.push(v.x, v.y, v.z);
    }
    sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    const stars = new THREE.Points(
      sg,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 2.2,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0,
      }),
    );
    scene.add(stars);

    // ocean
    const seaU = {
      time: { value: 0 },
      sea: { value: new THREE.Color() },
      sky: { value: new THREE.Color() },
    };
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(1600, 1600, 200, 200),
      new THREE.ShaderMaterial({
        uniforms: seaU,
        vertexShader: `uniform float time; varying float vH; varying vec3 vW;
          void main(){ vec3 p = position;
            float h = sin(p.x*0.08 + time*1.2)*0.35 + sin(p.y*0.11 + time*0.9)*0.3 + sin((p.x+p.y)*0.21 + time*2.0)*0.12;
            p.z += h; vH = h; vec4 w = modelMatrix*vec4(p,1.0); vW = w.xyz;
            gl_Position = projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `uniform vec3 sea; uniform vec3 sky; varying float vH; varying vec3 vW;
          void main(){ float d = clamp(length(vW.xz)/700.0, 0.0, 1.0);
            vec3 c = mix(sea, sky, d*0.75);
            c += vec3(0.9,0.85,0.7) * smoothstep(0.55, 0.75, vH) * 0.35;
            gl_FragColor = vec4(c, 1.0); }`,
      }),
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = cfg.seaY ?? -12;
    scene.add(ocean);

    const amb = new THREE.AmbientLight(0xffffff, 0.7);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.35);
    const sun = new THREE.DirectionalLight(0xffffff, 1);
    sun.position.set(-20, 30, -40);
    scene.add(amb, hemi, sun);

    const world = new THREE.Group();
    scene.add(world);
    const lamps = [];

    // labels layer
    const layer = document.createElement("div");
    layer.className = "s3-labels";
    holder.appendChild(layer);
    let labels = [];
    function addLabel(text, pos, cls, onClick) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "s3-label " + (cls || "");
      b.innerHTML = text;
      if (onClick)
        b.addEventListener("click", (e) => (e.stopPropagation(), onClick()));
      layer.appendChild(b);
      labels.push({ el: b, pos: pos.clone() });
      return b;
    }
    function clearWorld() {
      while (world.children.length) world.remove(world.children[0]);
      lamps.length = 0;
      labels.forEach((l) => l.el.remove());
      labels = [];
    }

    // look controls
    const view = {
      yaw: 0,
      pitch: 0,
      tYaw: 0,
      tPitch: 0,
      pos: new THREE.Vector3(0, 1.6, 0),
      tPos: new THREE.Vector3(0, 1.6, 0),
      auto: false,
      dragging: false,
    };
    const el = renderer.domElement;
    el.style.touchAction = "pan-y";
    let lx = 0,
      ly = 0;
    el.addEventListener("pointerdown", (e) => {
      view.dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      el.setPointerCapture(e.pointerId);
      cfg.onUserMove && cfg.onUserMove();
    });
    el.addEventListener("pointermove", (e) => {
      if (!view.dragging) return;
      view.tYaw += (e.clientX - lx) * 0.005;
      view.tPitch = Math.max(
        -1.1,
        Math.min(1.1, view.tPitch + (e.clientY - ly) * 0.004),
      );
      lx = e.clientX;
      ly = e.clientY;
    });
    el.addEventListener("pointerup", () => (view.dragging = false));

    function setTime(name) {
      const t = TIMES[name] || TIMES.morning;
      skyU.top.value.set(t.top);
      skyU.bottom.value.set(t.bottom);
      seaU.sea.value.set(t.sea);
      seaU.sky.value.set(t.bottom);
      sun.color.set(t.sun);
      sun.intensity = t.sunI;
      amb.intensity = t.amb;
      hemi.intensity = t.amb * 0.5;
      stars.material.opacity = t.stars;
      lamps.forEach((l) => (l.intensity = t.lamps * (l.userData.k || 1)));
      stage.time = name;
    }

    function resize() {
      const w = holder.clientWidth,
        h = holder.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(holder);
    resize();
    let visible = true;
    new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(
      holder,
    );

    const frameFns = [];
    const tmp = new THREE.Vector3();
    let t0 = performance.now();
    function loop(now) {
      requestAnimationFrame(loop);
      if (!visible || !holder.offsetParent) return;
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;
      seaU.time.value = now / 1000;
      if (view.auto && !view.dragging) view.tYaw += dt * 0.12;
      view.yaw += (view.tYaw - view.yaw) * 0.08;
      view.pitch += (view.tPitch - view.pitch) * 0.08;
      view.pos.lerp(view.tPos, 0.06);
      camera.position.copy(view.pos);
      camera.rotation.set(view.pitch, view.yaw, 0);
      frameFns.forEach((f) => f(dt, now));
      camera.updateMatrixWorld();
      const w = holder.clientWidth,
        h = holder.clientHeight;
      labels.forEach((l) => {
        tmp.copy(l.pos).project(camera);
        const behind =
          tmp.z > 1 ||
          tmp.x < -1.2 ||
          tmp.x > 1.2 ||
          tmp.y < -1.2 ||
          tmp.y > 1.2;
        l.el.style.display = behind || stage.hideLabels ? "none" : "";
        if (!behind)
          l.el.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px) translate(-50%, -50%)`;
      });
      renderer.render(scene, camera);
    }
    requestAnimationFrame(loop);

    const stage = {
      scene,
      world,
      camera,
      view,
      addLabel,
      clearWorld,
      setTime,
      lamps,
      onFrame: (f) => frameFns.push(f),
      hideLabels: false,
      time: "morning",
      resize,
    };
    return stage;
  }

  // tiny mesh helpers
  const M = {};
  function mat(color, opt = {}) {
    const k = color + JSON.stringify(opt);
    if (!M[k])
      M[k] = new THREE.MeshStandardMaterial(
        Object.assign({ color, roughness: 0.7, metalness: 0.05 }, opt),
      );
    return M[k];
  }
  function box(w, h, d, color, x, y, z, opt) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opt));
    m.position.set(x, y, z);
    return m;
  }
  function cyl(rt, rb, h, color, x, y, z, opt, seg = 24) {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(rt, rb, h, seg),
      mat(color, opt),
    );
    m.position.set(x, y, z);
    return m;
  }
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // =====================================================================
  //  C. 3D STATEROOM WALKTHROUGH
  // =====================================================================
  function initStateroom(root, opts = {}) {
    const S = STATEROOM_3D;
    const st = { suite: 0, stop: 0, auto: false, doors: true, time: "sunset" };
    root.innerHTML = `
      <div class="s3-head">
        <div>
          <span class="iv-chip">♛ Interactive 3D Stateroom Walkthrough</span> <span class="s3-size"></span>
          <h3 class="s3-title"></h3>
        </div>
        <div class="s3-headbtns">
          ${S.suites.map((s, i) => `<button class="gbtn" data-suite="${i}">${s.name}</button>`).join("")}
          <button class="gbtn s3-auto">▶ Auto Walkthrough</button>
        </div>
      </div>
      <div class="s3-bar">
        <div class="s3-stops">${S.stops.map((s, i) => `<button class="gbtn" data-stop="${i}">${s.name}</button>`).join("")}</div>
        <div class="s3-tools">
          <button class="gbtn on s3-doors">⇆ Balcony Doors Open</button>
          <button class="gbtn" data-time="morning">☀ Morning</button>
          <button class="gbtn" data-time="sunset">◐ Sunset</button>
          <button class="gbtn" data-time="evening">☾ Evening</button>
          <button class="gbtn on s3-specs">👁 Specs</button>
          <button class="gbtn s3-reset" aria-label="Reset">⟲</button>
        </div>
      </div>
      <div class="s3-view">
        <div class="s3-canvas"></div>
        <div class="s3-badge"></div>
        <div class="s3-card hidden"></div>
        <div class="s3-hint">Drag to look around · Tap a gold tag for details</div>
      </div>
      <div class="s3-foot"><p class="s3-desc"></p><button class="btn btn-gold s3-reserve">Reserve This Suite →</button></div>`;

    const stage = createStage($(".s3-canvas", root), {
      fov: 72,
      seaY: -14,
      onUserMove: () => stopAuto(),
    });
    if (!stage) return;
    let glass = [],
      cams = [];

    function build() {
      stage.clearWorld();
      const suite = S.suites[st.suite];
      const W = suite.width,
        D = 6.2,
        H = 2.7,
        BAL = 2.4;
      const g = stage.world;
      const WALL = 0xf3efe7,
        OAK = 0xa87b4f,
        TEAK = 0x9a6a3c,
        NAVY = 0x1f3658,
        BRASS = 0xc9a45c,
        MARBLE = 0xf2f0ec;
      // floor, ceiling, walls
      g.add(box(W, 0.1, D, OAK, 0, -0.05, -D / 2));
      g.add(box(W, 0.1, D, 0xfbfaf6, 0, H + 0.05, -D / 2));
      g.add(box(W, H, 0.1, WALL, 0, H / 2, 0.05));
      g.add(box(0.1, H, D + BAL, WALL, -W / 2 - 0.05, H / 2, -(D + BAL) / 2));
      g.add(box(0.1, H, D + BAL, WALL, W / 2 + 0.05, H / 2, -(D + BAL) / 2));
      g.add(box(W, 0.12, BAL, WALL, 0, H + 0.06, -D - BAL / 2)); // balcony roof
      // rug
      g.add(box(2.6, 0.02, 2.2, 0xd9cdb8, -W / 4, 0.01, -3.2));
      // glass wall (3 sliding panels) + frame
      g.add(
        box(W, 0.12, 0.14, BRASS, 0, H - 0.06, -D, {
          metalness: 0.6,
          roughness: 0.3,
        }),
      );
      g.add(
        box(W, 0.06, 0.14, BRASS, 0, 0.03, -D, {
          metalness: 0.6,
          roughness: 0.3,
        }),
      );
      glass = [];
      const pw = W / 3;
      for (let i = 0; i < 3; i++) {
        const p = new THREE.Mesh(
          new THREE.BoxGeometry(pw - 0.04, H - 0.18, 0.03),
          new THREE.MeshStandardMaterial({
            color: 0xbfe3ff,
            transparent: true,
            opacity: 0.16,
            roughness: 0.05,
            metalness: 0.1,
          }),
        );
        const closedX = -W / 2 + pw / 2 + i * pw;
        p.position.set(closedX, H / 2, -D - 0.02 + i * 0.04);
        p.userData = { closedX, openX: W / 2 - pw / 2 - 0.02 };
        g.add(p);
        glass.push(p);
      }
      // balcony
      g.add(box(W, 0.08, BAL, TEAK, 0, -0.04, -D - BAL / 2));
      for (let x = -W / 2; x <= W / 2; x += 0.35)
        g.add(box(0.02, 0.005, BAL, 0x6e4a28, x, 0.005, -D - BAL / 2));
      g.add(
        box(W, 1.05, 0.03, 0xcfe8ff, 0, 0.55, -D - BAL, {
          transparent: true,
          opacity: 0.25,
        }),
      );
      g.add(
        box(W, 0.06, 0.08, BRASS, 0, 1.08, -D - BAL, {
          metalness: 0.6,
          roughness: 0.3,
        }),
      );
      // loungers
      [-W / 2 + 0.9, -W / 2 + 2.0].forEach((x) => {
        g.add(box(0.7, 0.25, 1.7, 0xf6f3ee, x, 0.18, -D - 1.2));
        const back = box(0.7, 0.08, 0.7, 0xf6f3ee, x, 0.45, -D - 0.45);
        back.rotation.x = -0.7;
        g.add(back);
      });
      g.add(
        cyl(0.22, 0.22, 0.5, BRASS, -W / 2 + 1.45, 0.25, -D - 0.6, {
          metalness: 0.5,
        }),
      );
      if (suite.id === "chairman") {
        const jac = cyl(
          1.0,
          1.0,
          0.55,
          0xffffff,
          W / 2 - 1.5,
          0.28,
          -D - 1.2,
          {},
          40,
        );
        g.add(jac);
        const water = new THREE.Mesh(
          new THREE.CylinderGeometry(0.9, 0.9, 0.05, 40),
          new THREE.MeshStandardMaterial({
            color: 0x3fd4e8,
            emissive: 0x0a6f80,
            emissiveIntensity: 0.5,
            roughness: 0.1,
          }),
        );
        water.position.set(W / 2 - 1.5, 0.53, -D - 1.2);
        g.add(water);
        stage.addLabel(
          "📍 Private Jacuzzi",
          V(W / 2 - 1.5, 0.9, -D - 1.2),
          "",
          () => card(6),
        );
      }
      // ---- living salon (left) ----
      const lx = -W / 2;
      g.add(box(0.9, 0.42, 2.6, NAVY, lx + 0.55, 0.21, -3.0)); // sofa seat
      g.add(box(0.25, 0.75, 2.6, NAVY, lx + 0.18, 0.45, -3.0)); // sofa back
      g.add(box(1.8, 0.42, 0.9, NAVY, lx + 1.3, 0.21, -4.35)); // L part
      g.add(box(1.8, 0.75, 0.25, NAVY, lx + 1.3, 0.45, -4.8));
      [-2.3, -3.0, -3.7].forEach((z) =>
        g.add(box(0.15, 0.35, 0.45, 0xe9d8b4, lx + 0.4, 0.6, z)),
      );
      g.add(cyl(0.55, 0.55, 0.06, MARBLE, lx + 1.6, 0.42, -3.1));
      g.add(
        cyl(0.12, 0.2, 0.4, BRASS, lx + 1.6, 0.2, -3.1, { metalness: 0.6 }),
      );
      // bar & butler pantry on back wall
      g.add(box(1.8, 1.0, 0.55, 0x5a3b22, lx + 1.4, 0.5, -0.35));
      g.add(
        box(1.85, 0.05, 0.6, BRASS, lx + 1.4, 1.02, -0.35, {
          metalness: 0.7,
          roughness: 0.25,
        }),
      );
      g.add(
        cyl(0.12, 0.1, 0.26, 0xe7d334, lx + 1.0, 1.17, -0.35, {
          metalness: 0.4,
        }),
      );
      for (let i = 0; i < 4; i++)
        g.add(cyl(0.035, 0.035, 0.3, 0x2f5d3a, lx + 1.5 + i * 0.12, 1.2, -0.3));
      // TV on left wall
      g.add(box(0.05, 0.75, 1.3, 0x111111, lx + 0.03, 1.45, -3.0));
      // ---- slat divider ----
      for (let k = 0, z = -1.6; z > -4.6; z -= 0.22, k++)
        g.add(
          box(0.08, H - 0.05, 0.06, k % 3 === 0 ? BRASS : OAK, 0.4, H / 2, z),
        );
      // ---- bedroom (right) ----
      const bx = W / 2 - 1.5;
      g.add(box(2.0, 0.35, 2.2, 0xe8e2d6, bx, 0.18, -3.0));
      g.add(box(1.95, 0.22, 2.1, 0xffffff, bx, 0.46, -3.0));
      g.add(box(2.0, 0.05, 1.1, NAVY, bx, 0.59, -3.5));
      g.add(box(0.7, 0.18, 0.4, 0xffffff, bx - 0.45, 0.66, -2.1));
      g.add(box(0.7, 0.18, 0.4, 0xffffff, bx + 0.45, 0.66, -2.1));
      for (let x = -1.1; x <= 1.1; x += 0.11)
        g.add(box(0.07, 1.4, 0.08, OAK, bx + x, 0.7, -1.85));
      g.add(
        cyl(0.2, 0.2, 0.5, BRASS, bx - 1.35, 0.25, -2.0, { metalness: 0.5 }),
      );
      const lampMesh = cyl(0.14, 0.2, 0.25, 0xfff0c8, bx - 1.35, 0.65, -2.0, {
        emissive: 0xffd28a,
        emissiveIntensity: 0.6,
      });
      g.add(lampMesh);
      // ---- marble bath (back right) ----
      g.add(box(0.1, H, 1.6, MARBLE, W / 2 - 2.6, H / 2, -0.8));
      const tub = box(1.6, 0.55, 0.8, MARBLE, W / 2 - 1.3, 0.28, -0.6, {
        roughness: 0.2,
      });
      g.add(tub);
      g.add(
        box(1.4, 0.06, 0.6, 0x9ad9e6, W / 2 - 1.3, 0.54, -0.6, {
          roughness: 0.05,
        }),
      );
      g.add(box(0.5, 0.9, 0.5, MARBLE, W / 2 - 0.3, 0.45, -1.3));
      g.add(
        cyl(0.025, 0.025, 0.4, BRASS, W / 2 - 0.3, 1.1, -1.3, {
          metalness: 0.8,
        }),
      );
      // ceiling lamps
      [
        [-W / 4, -2.5],
        [W / 4, -3.0],
        [W / 2 - 1.3, -0.8],
      ].forEach(([x, z], i) => {
        const l = new THREE.PointLight(0xffc98a, 0, 7);
        l.position.set(x, H - 0.3, z);
        l.userData.k = i === 2 ? 0.6 : 1;
        g.add(l);
        stage.lamps.push(l);
        g.add(
          cyl(0.12, 0.12, 0.03, 0xfff3d6, x, H - 0.02, z, {
            emissive: 0xffe2a8,
            emissiveIntensity: 0.8,
          }),
        );
      });
      // hotspot labels
      stage.addLabel(
        "📍 " + S.hotspots[0].name,
        V(lx + 1.4, 1.55, -0.35),
        "",
        () => card(0),
      );
      stage.addLabel("📍 " + S.hotspots[1].name, V(0, 2.1, -D), "", () =>
        card(1),
      );
      stage.addLabel("📍 " + S.hotspots[2].name, V(bx, 1.0, -3.0), "", () =>
        card(2),
      );
      stage.addLabel(
        "📍 " + S.hotspots[3].name,
        V(lx + 0.8, 0.95, -3.4),
        "",
        () => card(3),
      );
      stage.addLabel(
        "📍 " + S.hotspots[4].name,
        V(-W / 2 + 1.4, 0.8, -D - 1.2),
        "",
        () => card(4),
      );
      stage.addLabel(
        "📍 " + S.hotspots[5].name,
        V(W / 2 - 1.3, 0.95, -0.6),
        "",
        () => card(5),
      );

      // camera stops: [position, yaw, pitch]
      cams = [
        [V(-W / 2 + 1.0, 1.55, -1.0), -0.55, -0.12],
        [V(W / 2 - 0.35, 1.7, -5.3), Math.PI - 0.55, -0.22],
        [V(W / 2 - 2.2, 1.55, -1.3), -2.2, -0.3],
        [V(0, 1.6, -D - 0.6), 0, -0.04],
      ];
      setDoors(st.doors, true);
      stage.setTime(st.time);
      $(".s3-title", root).textContent = suite.title;
      $(".s3-size", root).textContent = suite.size;
      $$("[data-suite]", root).forEach((b) =>
        b.classList.toggle("on", +b.dataset.suite === st.suite),
      );
      go(st.stop, true);
    }

    function go(i, instant) {
      st.stop = i;
      const [p, yaw, pitch] = cams[i];
      stage.view.tPos.copy(p);
      // keep yaw continuous
      let ty = yaw;
      while (ty - stage.view.yaw > Math.PI) ty -= Math.PI * 2;
      while (ty - stage.view.yaw < -Math.PI) ty += Math.PI * 2;
      stage.view.tYaw = ty;
      stage.view.tPitch = pitch;
      if (instant) {
        stage.view.pos.copy(p);
        stage.view.yaw = ty;
        stage.view.pitch = pitch;
      }
      $$("[data-stop]", root).forEach((b) =>
        b.classList.toggle("on", +b.dataset.stop === i),
      );
      $(".s3-badge", root).textContent =
        `◎ ${String(Math.round(((ty * 180) / Math.PI + 360) % 360)).padStart(3, "0")}° ${S.stops[i].label}`;
      $(".s3-desc", root).textContent = S.stops[i].desc;
    }
    function card(i) {
      const h = S.hotspots[i];
      const c = $(".s3-card", root);
      c.classList.remove("hidden");
      c.innerHTML = `<button class="s3-x" aria-label="Close">✕</button><small>${h.tag}</small><strong>${h.name}</strong><em>Finish: ${h.finish}</em><p>${h.desc}</p>`;
      $(".s3-x", c).onclick = () => c.classList.add("hidden");
    }
    function setDoors(open, instant) {
      st.doors = open;
      glass.forEach((p, i) => {
        p.userData.target = open
          ? p.userData.openX - (2 - i) * 0.02
          : p.userData.closedX;
        if (instant) p.position.x = p.userData.target;
      });
      const b = $(".s3-doors", root);
      b.classList.toggle("on", open);
      b.textContent = open ? "⇆ Balcony Doors Open" : "⇆ Balcony Doors Closed";
    }
    stage.onFrame(() =>
      glass.forEach(
        (p) =>
          (p.position.x +=
            ((p.userData.target ?? p.position.x) - p.position.x) * 0.08),
      ),
    );

    let autoTimer = null;
    function stopAuto() {
      st.auto = false;
      clearInterval(autoTimer);
      $(".s3-auto", root).classList.remove("on");
      $(".s3-auto", root).textContent = "▶ Auto Walkthrough";
    }
    $(".s3-auto", root).onclick = () => {
      if (st.auto) return stopAuto();
      st.auto = true;
      $(".s3-auto", root).classList.add("on");
      $(".s3-auto", root).textContent = "❚❚ Stop Walkthrough";
      go((st.stop + 1) % cams.length);
      autoTimer = setInterval(() => go((st.stop + 1) % cams.length), 4500);
    };
    $$("[data-suite]", root).forEach(
      (b) => (b.onclick = () => ((st.suite = +b.dataset.suite), build())),
    );
    $$("[data-stop]", root).forEach(
      (b) => (b.onclick = () => (stopAuto(), go(+b.dataset.stop))),
    );
    $(".s3-doors", root).onclick = () => setDoors(!st.doors);
    $$("[data-time]", root).forEach(
      (b) =>
        (b.onclick = () => (
          (st.time = b.dataset.time),
          stage.setTime(st.time),
          markTime()
        )),
    );
    function markTime() {
      $$("[data-time]", root).forEach((b) =>
        b.classList.toggle("on", b.dataset.time === st.time),
      );
    }
    $(".s3-specs", root).onclick = (e) => {
      stage.hideLabels = !stage.hideLabels;
      e.currentTarget.classList.toggle("on", !stage.hideLabels);
    };
    $(".s3-reset", root).onclick = () => (stopAuto(), go(0));
    $(".s3-reserve", root).onclick = () =>
      opts.onReserve && opts.onReserve(S.suites[st.suite]);
    build();
    markTime();
    return { setSuite: (i) => ((st.suite = i), build()) };
  }

  // =====================================================================
  //  D. 360° SHIP VIRTUAL TOUR
  // =====================================================================
  function initTour(root) {
    const T = SHIP_TOUR_3D;
    const st = { scene: 0, time: "sunset", playing: true };
    root.innerHTML = `
      <div class="s3-view tour-view">
        <div class="s3-canvas"></div>
        <div class="tour-top">
          <span class="gbtn tour-count"></span>
          <div class="tour-tools">
            <button class="gbtn on tour-play">❚❚ Pause Virtual Tour</button>
            <button class="gbtn" data-time="day">☀ Day</button>
            <button class="gbtn" data-time="sunset">◐ Sunset</button>
            <button class="gbtn" data-time="starlight">✦ Starlight</button>
            <button class="gbtn on tour-pins">📍 Pins</button>
          </div>
        </div>
        <div class="s3-card tour-card"></div>
        <div class="s3-hint">Drag anywhere to look 360° · Tap cyan portals to walk decks</div>
      </div>
      <div class="tour-stops">${T.map((s, i) => `<button class="tour-stop" data-scene="${i}"><small>${s.deck}</small><strong>${s.name}</strong><span>${s.short}</span></button>`).join("")}</div>`;

    const stage = createStage($(".s3-canvas", root), { fov: 75, seaY: -6 });
    if (!stage) return;
    stage.view.auto = true;
    let spin = [];

    function portal(text, pos, target) {
      stage.addLabel("↗ " + text, pos, "portal", () => show(target));
    }
    function pin(text, pos) {
      stage.addLabel("📍 " + text, pos, "");
    }

    function buildLido() {
      const g = stage.world;
      const TEAK = 0xb98a5a;
      g.add(box(40, 0.2, 60, TEAK, 0, -0.1, -12));
      for (let x = -20; x <= 20; x += 0.6)
        g.add(box(0.03, 0.01, 60, 0x8a6238, x, 0.005, -12));
      const water = new THREE.Mesh(
        new THREE.BoxGeometry(7, 0.1, 18),
        new THREE.MeshStandardMaterial({
          color: 0x5fe0ef,
          emissive: 0x0d8aa0,
          emissiveIntensity: 0.45,
          roughness: 0.1,
          metalness: 0.1,
        }),
      );
      water.position.set(0, 0.06, -14);
      g.add(water);
      g.add(
        box(7.8, 0.16, 0.4, 0xffffff, 0, 0.08, -4.8),
        box(7.8, 0.16, 0.4, 0xffffff, 0, 0.08, -23.2),
        box(0.4, 0.16, 18.8, 0xffffff, -3.7, 0.08, -14),
        box(0.4, 0.16, 18.8, 0xffffff, 3.7, 0.08, -14),
      );
      [-1, 1].forEach((s) => {
        g.add(cyl(1.6, 1.6, 0.5, 0xffffff, s * 6.2, 0.25, -24));
        const jw = new THREE.Mesh(
          new THREE.CylinderGeometry(1.4, 1.4, 0.05, 32),
          mat(0x6fe6f2, { emissive: 0x0b8ea3, emissiveIntensity: 0.5 }),
        );
        jw.position.set(s * 6.2, 0.5, -24);
        g.add(jw);
      });
      // circular aqua bar
      g.add(cyl(2.4, 2.4, 1.1, 0x1e3a8a, -9, 0.55, -8));
      g.add(cyl(2.6, 2.6, 0.12, 0xffffff, -9, 1.15, -8));
      g.add(cyl(0.18, 0.18, 3.6, 0xffffff, -9, 2.9, -8));
      g.add(cyl(4.2, 4.2, 0.18, 0xffffff, -9, 4.7, -8, {}, 32));
      // umbrellas + loungers
      [-1, 1].forEach((s) => {
        for (let z = -6; z >= -22; z -= 4) {
          if (s < 0 && z > -11) continue;
          g.add(box(1.0, 0.25, 2.0, 0xffffff, s * 7.5, 0.25, z));
          g.add(box(0.9, 0.06, 0.9, 0xe5c76b, s * 7.5, 0.42, z - 0.6));
          g.add(cyl(0.05, 0.05, 2.6, 0xffffff, s * 9.0, 1.3, z));
          const u = new THREE.Mesh(
            new THREE.ConeGeometry(1.8, 0.6, 16),
            mat(0xffffff),
          );
          u.position.set(s * 9.0, 2.7, z);
          g.add(u);
        }
      });
      // glass rail + canopy
      g.add(
        box(40, 1.1, 0.05, 0xcfe8ff, 0, 0.55, -41, {
          transparent: true,
          opacity: 0.25,
        }),
      );
      g.add(
        box(0.05, 1.1, 60, 0xcfe8ff, -20, 0.55, -12, {
          transparent: true,
          opacity: 0.25,
        }),
      );
      g.add(
        box(0.05, 1.1, 60, 0xcfe8ff, 20, 0.55, -12, {
          transparent: true,
          opacity: 0.25,
        }),
      );
      const canopy = box(26, 0.3, 6, 0xffffff, 0, 6, 6);
      g.add(canopy);
      g.add(
        cyl(0.25, 0.25, 6, 0xffffff, -12, 3, 6),
        cyl(0.25, 0.25, 6, 0xffffff, 12, 3, 6),
      );
      // lights
      [
        [0, -14],
        [-9, -8],
      ].forEach(([x, z]) => {
        const l = new THREE.PointLight(0x7ff0ff, 0, 25);
        l.position.set(x, 1.5, z);
        g.add(l);
        stage.lamps.push(l);
      });
      pin("Circular Aqua Bar", V(-9, 2.2, -8));
      pin("Turquoise Resort Pool", V(0, 1.0, -14));
      pin("Sunbreeze Lounger Wing", V(7.5, 1.3, -14));
      portal(
        "Ascend Forward: Sky Observation Deck <em>(Deck 11)</em>",
        V(-2, 3.2, -26),
        2,
      );
      portal(
        "Step Inside: Starlight Dining Lounge <em>(Deck 5)</em>",
        V(6, 3.0, -26),
        1,
      );
      stage.view.tPos.set(0, 2.6, 2);
    }

    function buildDining() {
      const g = stage.world;
      const FLOOR = 0xb9ab92,
        GOLD = 0xd6b25e;
      g.add(box(30, 0.1, 30, FLOOR, 0, -0.05, -8, { roughness: 0.3 }));
      g.add(box(30, 0.1, 30, 0x2a2140, 0, 8, -8));
      g.add(
        box(0.1, 8, 30, 0x3b2a1e, -15, 4, -8),
        box(0.1, 8, 30, 0x3b2a1e, 15, 4, -8),
        box(30, 8, 0.1, 0x3b2a1e, 0, 4, 7),
      );
      // window wall to ocean (open)
      for (let x = -14; x <= 14; x += 4)
        g.add(
          box(0.3, 8, 0.3, GOLD, x, 4, -23, { metalness: 0.6, roughness: 0.3 }),
        );
      g.add(box(30, 0.3, 0.3, GOLD, 0, 7.8, -23, { metalness: 0.6 }));
      // mezzanine tier
      const mez = new THREE.Mesh(
        new THREE.TorusGeometry(9, 0.25, 8, 64),
        mat(GOLD, { metalness: 0.6, roughness: 0.3 }),
      );
      mez.rotation.x = Math.PI / 2;
      mez.position.set(0, 4.2, -8);
      g.add(mez);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(8.6, 10, 64),
        mat(0x4a3426, { side: THREE.DoubleSide }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, 3.95, -8);
      g.add(ring);
      g.add(box(26, 0.02, 22, 0x3b2d5c, 0, 0.01, -9));
      // round tables
      for (let x = -10; x <= 10; x += 4)
        for (let z = -2; z >= -18; z -= 4) {
          if (Math.hypot(x, z + 8) < 3) continue;
          g.add(cyl(0.9, 0.9, 0.06, 0xffffff, x, 0.78, z));
          g.add(cyl(0.95, 0.7, 0.72, 0xf5f1e8, x, 0.38, z));
          g.add(
            cyl(0.05, 0.05, 0.25, 0xffe9a8, x, 0.95, z, {
              emissive: 0xffc86b,
              emissiveIntensity: 0.8,
            }),
          );
          [0, 1.57, 3.14, 4.71].forEach((a) => {
            const cx = x + Math.cos(a) * 1.25,
              cz = z + Math.sin(a) * 1.25;
            g.add(box(0.45, 0.45, 0.45, 0x7a1f2b, cx, 0.23, cz));
            const back = box(
              0.45,
              0.55,
              0.08,
              0x7a1f2b,
              x + Math.cos(a) * 1.5,
              0.7,
              z + Math.sin(a) * 1.5,
            );
            back.rotation.y = -a + Math.PI / 2;
            g.add(back);
          });
        }
      // chandelier
      const ch = new THREE.Group();
      for (let r = 0; r < 4; r++)
        for (let i = 0; i < 14 + r * 4; i++) {
          const a = (i / (14 + r * 4)) * Math.PI * 2;
          const s = new THREE.Mesh(
            new THREE.SphereGeometry(0.12, 8, 8),
            mat(0xfff6d8, { emissive: 0xffe3a0, emissiveIntensity: 1 }),
          );
          s.position.set(
            Math.cos(a) * (1 + r * 0.7),
            -r * 0.6,
            Math.sin(a) * (1 + r * 0.7),
          );
          ch.add(s);
        }
      ch.position.set(0, 7.2, -8);
      g.add(ch);
      spin.push(ch);
      const cl = new THREE.PointLight(0xffd79a, 1.4, 30);
      cl.position.set(0, 5.5, -8);
      cl.userData.k = 1;
      g.add(cl);
      stage.lamps.push(cl);
      // piano
      g.add(
        box(1.6, 1.0, 1.0, 0x0a0a0a, 11, 0.5, -16, {
          roughness: 0.2,
          metalness: 0.3,
        }),
      );
      pin("Crystal Chandelier Centerpiece", V(0, 5.8, -8));
      pin("Live Piano Corner", V(11, 1.6, -16));
      pin("Ocean Wake Windows", V(-6, 3, -22.5));
      portal("Up to Lido Pool Deck <em>(Deck 10)</em>", V(-12, 2.5, 4), 0);
      portal("Ascend to Sky Observation <em>(Deck 11)</em>", V(12, 2.5, 4), 2);
      stage.view.tPos.set(0, 2.2, 4);
    }

    function buildSky() {
      const g = stage.world;
      const TEAK = 0xb98a5a,
        BRASS = 0xc9a45c;
      const deck = new THREE.Mesh(
        new THREE.CircleGeometry(14, 48, 0, Math.PI),
        mat(TEAK),
      );
      deck.rotation.x = -Math.PI / 2;
      g.add(deck);
      g.add(box(28, 0.2, 10, TEAK, 0, -0.1, 5));
      // glass prow rail (semicircle)
      for (let i = 0; i <= 40; i++) {
        const a = Math.PI + (i / 40) * Math.PI;
        const x = Math.cos(a) * 14,
          z = Math.sin(a) * 14;
        const pane = box(2.3, 1.2, 0.05, 0xcfe8ff, x, 0.6, z, {
          transparent: true,
          opacity: 0.28,
        });
        pane.rotation.y = -a + Math.PI / 2;
        g.add(pane);
        if (i % 4 === 0)
          g.add(cyl(0.05, 0.05, 1.25, BRASS, x, 0.62, z, { metalness: 0.7 }));
      }
      // telescopes
      [-6, 0, 6].forEach((x) => {
        g.add(cyl(0.08, 0.12, 1.2, BRASS, x, 0.6, -10.5, { metalness: 0.7 }));
        const t = cyl(0.12, 0.18, 1.1, BRASS, x, 1.3, -10.8, {
          metalness: 0.8,
          roughness: 0.25,
        });
        t.rotation.x = Math.PI / 2.4;
        g.add(t);
      });
      // yoga mats
      [-8, -5.5, -3, 3, 5.5, 8].forEach((x, i) =>
        g.add(
          box(0.8, 0.03, 2, [0x7dd3c0, 0xf4a6a6, 0xc4b5fd][i % 3], x, 0.02, -4),
        ),
      );
      // radar mast
      g.add(cyl(0.35, 0.5, 9, 0xffffff, 0, 4.5, 6));
      g.add(box(3, 0.2, 0.2, 0xffffff, 0, 8, 6));
      const radar = box(3.2, 0.35, 0.25, 0x222b3a, 0, 9.4, 6);
      g.add(radar);
      spin.push(radar);
      const dish = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 16, 16),
        mat(0xffffff),
      );
      dish.position.set(1.4, 8.6, 6);
      g.add(dish);
      pin("Brass Sea Telescopes", V(0, 2.2, -10.8));
      pin("Radar & Satellite Mast", V(0, 10.2, 6));
      pin("Sunrise Yoga Mats", V(5.5, 0.8, -4));
      portal("Back to Lido Pool Deck <em>(Deck 10)</em>", V(-9, 2.4, 3), 0);
      portal("Starlight Dining Lounge <em>(Deck 5)</em>", V(9, 2.4, 3), 1);
      stage.view.tPos.set(0, 2.4, 2);
    }

    function show(i) {
      st.scene = i;
      stage.clearWorld();
      spin = [];
      [buildLido, buildDining, buildSky][i]();
      stage.view.pos.copy(stage.view.tPos);
      stage.view.tYaw = stage.view.yaw = 0;
      stage.view.tPitch = stage.view.pitch = -0.12;
      stage.setTime(st.time);
      const s = T[i];
      $(".tour-card", root).innerHTML =
        `<small>${s.infoTag}</small><strong>${s.infoTitle}</strong><p>${s.infoText}</p>`;
      $(".tour-count", root).textContent =
        `Stop ${i + 1} / ${T.length} · ${s.name}`;
      $$(".tour-stop", root).forEach((b) =>
        b.classList.toggle("active", +b.dataset.scene === i),
      );
    }
    stage.onFrame((dt) => spin.forEach((o) => (o.rotation.y += dt * 0.6)));

    $$(".tour-stop", root).forEach(
      (b) => (b.onclick = () => show(+b.dataset.scene)),
    );
    $(".tour-play", root).onclick = (e) => {
      st.playing = !st.playing;
      stage.view.auto = st.playing;
      e.currentTarget.classList.toggle("on", st.playing);
      e.currentTarget.textContent = st.playing
        ? "❚❚ Pause Virtual Tour"
        : "▶ Play Virtual Tour";
    };
    $$("[data-time]", root).forEach(
      (b) =>
        (b.onclick = () => {
          st.time = b.dataset.time;
          stage.setTime(st.time);
          $$("[data-time]", root).forEach((x) =>
            x.classList.toggle("on", x === b),
          );
        }),
    );
    $(`[data-time="${st.time}"]`, root).classList.add("on");
    $(".tour-pins", root).onclick = (e) => {
      stage.hideLabels = !stage.hideLabels;
      e.currentTarget.classList.toggle("on", !stage.hideLabels);
    };
    show(0);
    return { show };
  }

  window.ElarisCruise3D = { initMap, initStateroom, initTour };
})();
