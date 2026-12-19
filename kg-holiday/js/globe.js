// =====================================================================
//  ELARIS – 3D GLOBE (Three.js)
//  Draws the rotating Earth, destination pins, flight arcs and labels.
//  You normally don't need to edit this file. Places & prices → data.js
// =====================================================================
(() => {
  // Land map as rows of dots: "lat:dotsInRow:landRuns|..."
  const LAND =
    "-54.4:130:40|-52.8:136:40-41|-51.2:140:41-42|-49.6:145:42-44,100|-48:150:44-47|-46.4:155:45-47,150|-44.8:159:47-49,153-154|-43.2:164:49-51,148,160|-41.6:168:50-53,152,164|-40:172:51-55,170|-38.4:176:52-59,158-159,173-174|-36.8:180:53-61,160-164|-35.2:183:55-61,162-167,179|-33.6:187:56-65,103-106,153-157,164-171|-32:190:57-67,105-109,156-162,165-175|-30.4:194:58-68,106-113,159-178|-28.8:197:59-71,108-115,161-182|-27.2:200:61-72,108-117,163-184|-25.6:202:61-73,109-118,165-186|-24:205:62-75,111-122,127-129,167-188|-22.4:208:63-79,112-124,129-131,170-190|-20.8:210:64-80,113-124,131-132,173-191|-19.2:212:65-82,113-126,132-134,178-191|-17.6:214:65-83,114-128,133-135,180-189,191-193|-16:216:64-84,115-131,135-137,183-189,193-194|-14.4:217:63-84,116-132,137-138,184-189,194-195|-12.8:219:63-85,117-133,139,189-192,196|-11.2:220:63-86,118-134,203|-9.6:221:62-88,119-134,186,201|-8:222:62-89,119-134,179-181,196-199,201|-6.4:223:62-89,119-135,177-178,197-202|-4.8:224:61-88,119-135,176-177,186,188,197-202,206|-3.2:224:62-87,119-136,175-177,182-183,186-187,190-192,195-200|-1.6:224:62-80,82-83,118-137,173,175-176,180-184,186-187,191,194|0:225:62-81,118-138,175-176,181-185,187|1.6:224:63-80,118-139,173-176,180-185,191|3.2:224:64-79,118-140,173,175,182-184|4.8:224:64-79,107,115-141,171-172,175,183-185|6.4:223:64-75,105-141,161,174,188|8:222:63-74,103-141,160,172,186-188|9.6:221:59,64-65,67-72,102-141,157-159,175,186-187|11.2:220:58,65,67,101-136,139-140,156-158,170,173-175|12.8:219:56-58,99-136,155-157,171-175,184|14.4:217:53-57,98-132,134-137,153-156,168-173,181|16:216:49-50,52-54,98-131,134-138,152-156,167-172,180|17.6:214:47-54,64,97-129,132-139,150-155,163-169,179|19.2:212:14,44-48,52-53,63-64,96-127,130-139,149-155,161-167,170|20.8:210:13,43-47,52-53,59-60,95-126,128-138,146-155,159-166|22.4:208:43-46,55,57,94-124,127-138,144-169|24:205:39,42-46,94-122,124-134,141-169,171|25.6:202:38,40-45,55,93-119,122-128,132,134-167|27.2:200:36-37,39-45,54,93-118,120-126,129-166|28.8:197:36-45,53,93-115,118-124,126-164|30.4:194:36-49,51-52,92-106,108-122,124-161|32:190:33-51,90-102,106-107,113-158|33.6:187:32-51,90-98,112-155,161-162|35.2:183:30-52,88-89,91-96,104,108,110-151,156,159-162|36.8:180:29-51,87-88,91-95,97,101,104,106-150,153-154,158-159|38.4:176:28-50,84-87,98-99,101-145,149-150,156|40:172:27-50,82-85,90,93,96,99-142,144-146,153|41.6:168:26-50,80-84,90,93-96,99-100,103-144,149|43.2:164:25-49,78-82,87,89-94,100-142,146-147|44.8:159:25-49,51,79-84,86-91,94,96-139,142,144|46.4:155:24-50,77-92,94-136|48:150:23-46,50-52,73-132|49.6:145:21,23-44,49-50,73-128,130|51.2:140:20-46,68-125|52.8:136:20-46,64-68,70-120,127|54.4:130:5,18-34,36-43,62,64,68-69,71-113,121-122|56:125:17-31,36-40,61,65,67,70-109,117-118|57.6:120:7,15-28,34-38,57-58,64-65,67-106,112-113|59.2:115:6-7,13-26,33-34,59-62,65-102,109|60.8:109:5-8,10-25,31-32,41,56-59,61-101,104-105|62.4:104:4-24,29,32,37-39,54-56,58-98,100-102|64:98:5-26,29-30,35-37,43-44,52-97|65.6:92:0-1,3-23,27-29,33-35,40-41,49-54,56-91|67.2:87:0,4-23,26-27,31-34,47-52,55-86|68.8:81:3-16,18-21,24,29-34,44-48,51-52,54-80|70.4:75:4-6,14-15,17,19-22,26-31,42-43,52-70|72:69:10,12-13,15,17-19,24-29,44,49-58,61-62|73.6:63:10,14-17,22-27,41,46-49,56|75.2:57:10-11,13-15,19-24,41-45,50|76.8:51:8,13,16-22,40|78.4:45:8-10,12-19,35|80:39:9-11,13-17,29";

  const REAL_EARTH_URL =
    "https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg";
  const HUB = { name: "India Hub", lat: 13.08, lon: 80.27 }; // flights start here (Chennai)
  const DEG = Math.PI / 180;

  function vec(lat, lon, r) {
    const phi = (90 - lat) * DEG;
    const theta = (lon + 180) * DEG;
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta),
    );
  }

  function init(container, places, opts = {}) {
    if (typeof THREE === "undefined") {
      container.innerHTML = `<div class="globe-fallback">3D globe needs an internet connection to load. Please check your connection and refresh.</div>`;
      return null;
    }
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      container.innerHTML = `<div class="globe-fallback">Your browser does not support 3D graphics.</div>`;
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const BASE_Z = 4.3;
    camera.position.set(0, 0, BASE_Z);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const sun = new THREE.DirectionalLight(0xfff3d6, 0.95);
    sun.position.set(-3, 2, 4);
    scene.add(sun);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const sp = [];
    for (let i = 0; i < 1400; i++) {
      const v = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5,
      )
        .normalize()
        .multiplyScalar(30 + Math.random() * 20);
      sp.push(v.x, v.y, v.z);
    }
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          color: 0xffffff,
          size: 0.08,
          transparent: true,
          opacity: 0.7,
        }),
      ),
    );

    // Earth group (everything that rotates with the planet)
    const earth = new THREE.Group();
    scene.add(earth);

    const oceanMat = new THREE.MeshPhongMaterial({
      color: 0x0f3a66,
      emissive: 0x061a33,
      shininess: 10,
      specular: 0x1a2a3a,
    });
    const globeMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 64),
      oceanMat,
    );
    earth.add(globeMesh);

    // Land dots
    const rows = LAND.split("|");
    let count = 0;
    const dots = [];
    rows.forEach((row) => {
      const [latS, nS, runs] = row.split(":");
      const lat = parseFloat(latS);
      const n = parseInt(nS, 10);
      runs.split(",").forEach((r) => {
        const [a, b] = r.split("-").map(Number);
        for (let i = a; i <= (isNaN(b) ? a : b); i++)
          dots.push([lat, -180 + ((i + 0.5) * 360) / n]);
      });
    });
    count = dots.length;
    const dotGeo = new THREE.CircleGeometry(0.0085, 6);
    const dotMat = new THREE.MeshBasicMaterial({
      color: 0xe9cf8f,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const dotMesh = new THREE.InstancedMesh(dotGeo, dotMat, count);
    const dummy = new THREE.Object3D();
    dots.forEach(([la, lo], i) => {
      const p = vec(la, lo, 1.003);
      dummy.position.copy(p);
      dummy.lookAt(p.clone().multiplyScalar(2));
      dummy.updateMatrix();
      dotMesh.setMatrixAt(i, dummy.matrix);
    });
    earth.add(dotMesh);

    // Atmosphere glow
    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.14, 64, 64),
      new THREE.ShaderMaterial({
        vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 3.0); gl_FragColor = vec4(0.45,0.7,1.0,1.0) * i; }`,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      }),
    );
    scene.add(atmo);

    // Pins
    const pinGroup = new THREE.Group();
    earth.add(pinGroup);
    const pins = places.map((p, i) => {
      const pos = vec(p.lat, p.lon, 1.0);
      const g = new THREE.Group();
      g.position.copy(pos);
      g.lookAt(pos.clone().multiplyScalar(2));
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xf3c862 }),
      );
      head.position.z = 0.03;
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.004, 0.004, 0.03, 8),
        new THREE.MeshBasicMaterial({ color: 0xf3c862 }),
      );
      stem.rotation.x = Math.PI / 2;
      stem.position.z = 0.015;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.03, 0.04, 32),
        new THREE.MeshBasicMaterial({
          color: 0xf3c862,
          transparent: true,
          opacity: 0.8,
          side: THREE.DoubleSide,
        }),
      );
      ring.position.z = 0.002;
      g.add(head, stem, ring);
      head.userData.index = i;
      pinGroup.add(g);
      return { group: g, head, ring, pos };
    });
    // Hub marker
    const hubPos = vec(HUB.lat, HUB.lon, 1.0);
    const hub = new THREE.Mesh(
      new THREE.SphereGeometry(0.016, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
    );
    hub.position.copy(hubPos.clone().multiplyScalar(1.01));
    earth.add(hub);

    // Flight arcs (jet corridors) + moving jets
    const arcGroup = new THREE.Group();
    earth.add(arcGroup);
    const jets = places.map((p) => {
      const a = hubPos.clone();
      const b = vec(p.lat, p.lon, 1.0);
      const dist = a.distanceTo(b);
      const mid = a
        .clone()
        .add(b)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(1 + dist * 0.35);
      const curve = new THREE.QuadraticBezierCurve3(
        a.multiplyScalar(1.01),
        mid,
        b.multiplyScalar(1.01),
      );
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(64)),
        new THREE.LineBasicMaterial({
          color: 0xf3c862,
          transparent: true,
          opacity: 0.45,
        }),
      );
      const jet = new THREE.Mesh(
        new THREE.SphereGeometry(0.012, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      arcGroup.add(line, jet);
      return { curve, jet, t: Math.random(), line };
    });

    // HTML labels
    const labelLayer = document.createElement("div");
    labelLayer.className = "globe-labels";
    container.appendChild(labelLayer);
    const labels = places.map((p, i) => {
      const b = document.createElement("button");
      b.className = "globe-label";
      b.type = "button";
      b.textContent = p.short || p.name;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        opts.onSelect && opts.onSelect(i);
      });
      labelLayer.appendChild(b);
      return b;
    });

    // ---------- state ----------
    let spin = true;
    let active = -1;
    let targetX = 0.35,
      targetY = -1.2; // start facing Indian Ocean
    earth.rotation.set(targetX, targetY, 0);
    let focusing = false;
    let camTargetZ = BASE_Z;
    let dragging = false,
      lastX = 0,
      lastY = 0,
      moved = 0;

    function rotationFor(lat, lon) {
      const p = vec(lat, lon, 1);
      return { y: -Math.atan2(p.x, p.z), x: lat * DEG };
    }
    function focus(i) {
      active = i;
      const r = rotationFor(places[i].lat, places[i].lon);
      // shortest path for Y
      let cur = earth.rotation.y;
      let ty = r.y;
      while (ty - cur > Math.PI) ty -= 2 * Math.PI;
      while (ty - cur < -Math.PI) ty += 2 * Math.PI;
      targetY = ty;
      targetX = r.x;
      focusing = true;
      labels.forEach((l, k) => l.classList.toggle("active", k === i));
    }
    function flyTo(i) {
      focus(i);
      camTargetZ = 2.7;
      clearTimeout(flyTo._t);
      flyTo._t = setTimeout(() => (camTargetZ = BASE_Z), 3200);
    }
    function reset() {
      camTargetZ = BASE_Z;
      targetX = 0.35;
      targetY = earth.rotation.y;
      focusing = true;
    }
    let realTex = null,
      realWanted = false;
    function applyReal(on) {
      if (on && realTex) {
        oceanMat.map = realTex;
        oceanMat.color.set(0xffffff);
        oceanMat.emissive.set(0x111111);
        dotMesh.visible = false;
      } else {
        oceanMat.map = null;
        oceanMat.color.set(0x0f3a66);
        oceanMat.emissive.set(0x061a33);
        dotMesh.visible = true;
      }
      oceanMat.needsUpdate = true;
    }
    function setReal(on) {
      realWanted = on;
      if (on && !realTex) {
        new THREE.TextureLoader().load(
          REAL_EARTH_URL,
          (tex) => {
            realTex = tex;
            applyReal(realWanted);
          },
          undefined,
          () => opts.onRealFail && opts.onRealFail(),
        );
        return;
      }
      applyReal(on);
    }

    // ---------- interaction ----------
    const el = renderer.domElement;
    el.style.touchAction = "pan-y";
    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX,
        dy = e.clientY - lastY;
      moved += Math.abs(dx) + Math.abs(dy);
      lastX = e.clientX;
      lastY = e.clientY;
      earth.rotation.y += dx * 0.006;
      earth.rotation.x = Math.max(
        -1.1,
        Math.min(1.1, earth.rotation.x + dy * 0.004),
      );
      targetY = earth.rotation.y;
      targetX = earth.rotation.x;
      focusing = false;
    });
    const raycaster = new THREE.Raycaster();
    el.addEventListener("pointerup", (e) => {
      dragging = false;
      if (moved > 6) return;
      const r = el.getBoundingClientRect();
      const m = new THREE.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -((e.clientY - r.top) / r.height) * 2 + 1,
      );
      raycaster.setFromCamera(m, camera);
      const hit = raycaster.intersectObjects(pins.map((p) => p.head))[0];
      if (hit && opts.onSelect) opts.onSelect(hit.object.userData.index);
    });

    // ---------- sizing ----------
    function resize() {
      const w = container.clientWidth,
        h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(container);
    resize();

    // pause when off-screen
    let visible = true;
    new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(
      container,
    );

    // ---------- render loop ----------
    const tmp = new THREE.Vector3();
    const camDir = new THREE.Vector3();
    let t0 = performance.now();
    function loop(now) {
      requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;

      if (focusing) {
        earth.rotation.y += (targetY - earth.rotation.y) * 0.06;
        earth.rotation.x += (targetX - earth.rotation.x) * 0.06;
        if (
          Math.abs(targetY - earth.rotation.y) < 0.002 &&
          Math.abs(targetX - earth.rotation.x) < 0.002
        )
          focusing = false;
      } else if (spin && !dragging && active === -1) {
        earth.rotation.y += dt * 0.12;
      } else if (spin && !dragging && camTargetZ === BASE_Z) {
        earth.rotation.y += dt * 0.03;
      }
      camera.position.z += (camTargetZ - camera.position.z) * 0.05;

      const pulse = ((now / 1000) % 1.6) / 1.6;
      pins.forEach((p, i) => {
        const s = i === active ? 1 + pulse * 1.8 : 1 + pulse * 0.8;
        p.ring.scale.set(s, s, s);
        p.ring.material.opacity = (1 - pulse) * (i === active ? 1 : 0.6);
        p.head.scale.setScalar(i === active ? 1.5 : 1);
      });
      if (arcGroup.visible) {
        jets.forEach((j) => {
          j.t = (j.t + dt * 0.18) % 1;
          j.jet.position.copy(j.curve.getPoint(j.t));
        });
      }

      // labels
      camera.getWorldDirection(camDir);
      const w = container.clientWidth,
        h = container.clientHeight;
      pins.forEach((p, i) => {
        p.head.getWorldPosition(tmp);
        const facing = tmp
          .clone()
          .normalize()
          .dot(camera.position.clone().normalize());
        const sc = tmp.project(camera);
        const lb = labels[i];
        if (facing < 0.15) {
          lb.style.opacity = 0;
          lb.style.pointerEvents = "none";
        } else {
          lb.style.opacity = Math.min(1, (facing - 0.15) * 4);
          lb.style.pointerEvents = "auto";
          lb.style.transform = `translate(${((sc.x + 1) / 2) * w}px, ${((1 - sc.y) / 2) * h}px) translate(-50%, -150%)`;
        }
      });

      renderer.render(scene, camera);
    }
    requestAnimationFrame(loop);

    return {
      focus,
      flyTo,
      reset,
      setReal,
      setArcs: (on) => (arcGroup.visible = on),
      setSpin: (on) => (spin = on),
    };
  }

  window.ElarisGlobe = { init };
})();
