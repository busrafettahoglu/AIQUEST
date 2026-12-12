(function () {
  const root = document.querySelector("[data-flower]");
  if (!root) return;

  const concepts = [
    { id: "learning", name: "Learning", href: "learn.html#learning", tip: "A model learns by nudging its connections a little each time an example reveals a pattern." },
    { id: "prediction", name: "Prediction", href: "learn.html#prediction", tip: "From those patterns it estimates what is likely next. Likely is not the same as true." },
    { id: "creativity", name: "Creativity", href: "learn.html#creativity", tip: "New work appears when learned patterns are recombined. The surprise still comes from earlier examples." },
    { id: "bias", name: "Bias", href: "learn.html#bias", tip: "Uneven or unfair examples become part of the pattern. The network can treat that harm as normal." },
    { id: "decision", name: "Decision-making", href: "learn.html#decision-making", tip: "A decision is many small signals added together. No single node makes the choice alone." }
  ];

  const NS = "http://www.w3.org/2000/svg";
  const cx = 500;
  const cy = 512;

  function el(name, attrs) {
    const node = document.createElementNS(NS, name);
    Object.keys(attrs).forEach((key) => node.setAttribute(key, attrs[key]));
    return node;
  }

  function point(origin, angle, radius) {
    return {
      x: +(origin.x + Math.cos(angle) * radius).toFixed(1),
      y: +(origin.y + Math.sin(angle) * radius).toFixed(1)
    };
  }

  function petalPath(spec) {
    const origin = spec.origin;
    const p = (turn, radius) => point(origin, spec.axis + turn, radius);
    const base = p(0, spec.base);
    const tip = p(spec.lean, spec.len);
    const shoulderL = p(-spec.spread * 0.55, spec.len * 0.86);
    const hipL = p(-spec.spread, spec.len * 0.46);
    const shoulderR = p(spec.spread * 0.62, spec.len * 0.8);
    const hipR = p(spec.spread * 0.96, spec.len * 0.4);
    const neckL = p(-spec.spread * 0.28, spec.len * 0.16);
    const neckR = p(spec.spread * 0.32, spec.len * 0.14);
    return "M " + base.x + " " + base.y +
      " C " + neckL.x + " " + neckL.y + " " + hipL.x + " " + hipL.y + " " + shoulderL.x + " " + shoulderL.y +
      " C " + p(-spec.spread * 0.22, spec.len * 1.02).x + " " + p(-spec.spread * 0.22, spec.len * 1.02).y +
      " " + p(spec.lean, spec.len * 1.04).x + " " + p(spec.lean, spec.len * 1.04).y +
      " " + tip.x + " " + tip.y +
      " C " + p(spec.spread * 0.28, spec.len * 0.98).x + " " + p(spec.spread * 0.28, spec.len * 0.98).y +
      " " + shoulderR.x + " " + shoulderR.y + " " + hipR.x + " " + hipR.y +
      " C " + neckR.x + " " + neckR.y + " " + p(0.04, spec.base * 0.6).x + " " + p(0.04, spec.base * 0.6).y +
      " " + base.x + " " + base.y + " Z";
  }

  const petals = [
    { axis: -1.5, len: 392, spread: 0.86, base: 54, lean: -0.05, ox: -10, oy: -6, main: "#D98F9D", fold: "#F4DDE2", delay: "-1.2s", duration: "9.5s" },
    { axis: -0.22, len: 348, spread: 0.7, base: 62, lean: 0.08, ox: 16, oy: -4, main: "#E7A8B3", fold: "#F8E6EB", delay: "-3.4s", duration: "8.2s" },
    { axis: 1.08, len: 378, spread: 0.8, base: 46, lean: 0.03, ox: 8, oy: 14, main: "#D48996", fold: "#F3D5DC", delay: "-0.4s", duration: "10.4s" },
    { axis: 2.28, len: 334, spread: 0.64, base: 58, lean: -0.09, ox: -6, oy: 18, main: "#EAB6C0", fold: "#F4DDE2", delay: "-2.2s", duration: "7.6s" },
    { axis: 3.48, len: 366, spread: 0.76, base: 50, lean: 0.06, ox: -18, oy: 4, main: "#D99AAB", fold: "#F7E4E8", delay: "-4.6s", duration: "9s" }
  ].map((spec, index) => Object.assign(spec, {
    origin: { x: cx + spec.ox, y: cy + spec.oy },
    concept: concepts[index]
  }));

  const svg = el("svg", {
    viewBox: "40 40 920 920",
    role: "group",
    "aria-label": "A flower. Each petal can be explored."
  });
  const defs = el("defs", {});
  svg.appendChild(defs);

  const bloom = el("g", { class: "bloom" });
  svg.appendChild(bloom);

  const foliage = el("g", { class: "foliage", "aria-hidden": "true" });
  foliage.appendChild(el("path", {
    fill: "#A8BFA1",
    d: "M478 690 C410 650 318 674 236 612 C292 668 274 748 352 786 C414 814 458 760 492 716 Z"
  }));
  foliage.appendChild(el("path", {
    fill: "#C5D6BF",
    d: "M458 704 C400 678 332 692 278 652 C324 700 392 742 452 716 Z"
  }));
  foliage.appendChild(el("path", {
    fill: "#B7CBAE",
    d: "M530 704 C598 652 706 676 786 608 C724 670 742 754 656 792 C592 816 548 768 518 724 Z"
  }));
  foliage.appendChild(el("path", {
    fill: "#D5E2D0",
    d: "M552 716 C612 682 690 698 742 654 C690 706 620 746 556 722 Z"
  }));
  foliage.appendChild(el("path", {
    fill: "#A8BFA1",
    d: "M486 748 C478 830 506 900 470 962 C512 958 534 888 528 804 C522 770 510 752 500 736 Z"
  }));
  bloom.appendChild(foliage);

  const tucked = el("g", { class: "foliage", "aria-hidden": "true" });
  tucked.appendChild(el("path", {
    fill: "#F4DDE2",
    d: petalPath({
      origin: { x: cx + 4, y: cy + 8 },
      axis: 4.35,
      len: 300,
      spread: 0.58,
      base: 70,
      lean: 0.12
    })
  }));
  bloom.appendChild(tucked);

  petals.forEach((spec) => {
    const concept = spec.concept;
    const d = petalPath(spec);
    const clip = el("clipPath", { id: "clip-" + concept.id });
    clip.appendChild(el("path", { d: d }));
    defs.appendChild(clip);

    const host = el("a", { class: "petal", href: concept.href });
    host.dataset.name = concept.name;
    host.dataset.tip = concept.tip;
    host.setAttribute("aria-label", concept.name + ". " + concept.tip);

    const sway = el("g", { class: "petal-sway" });
    sway.style.animationDuration = spec.duration;
    sway.style.animationDelay = spec.delay;
    if (spec.axis > 1 && spec.axis < 4) sway.style.animationDirection = "reverse";

    const tones = el("g", { class: "tones" });
    tones.appendChild(el("path", { class: "petal-shape main", d: d, fill: spec.main }));
    const fold = petalPath({
      origin: {
        x: spec.origin.x + Math.cos(spec.axis + Math.PI / 2) * spec.spread * 18,
        y: spec.origin.y + Math.sin(spec.axis + Math.PI / 2) * spec.spread * 18
      },
      axis: spec.axis + spec.lean,
      len: spec.len * 0.72,
      spread: spec.spread * 0.48,
      base: spec.base + 36,
      lean: spec.lean * 0.4
    });
    tones.appendChild(el("path", { class: "petal-shape fold", d: fold, fill: spec.fold }));
    sway.appendChild(tones);

    const network = el("g", { class: "network", "clip-path": "url(#clip-" + concept.id + ")" });
    const dots = [
      [0.46, -0.12],
      [0.54, 0.08],
      [0.62, -0.02],
      [0.5, 0.2],
      [0.58, -0.22],
      [0.68, 0.14]
    ].map((pair) => point(spec.origin, spec.axis + pair[1], spec.len * pair[0]));
    [[0, 1], [1, 2], [0, 4], [1, 3], [2, 5]].forEach((pair) => {
      const a = dots[pair[0]];
      const b = dots[pair[1]];
      network.appendChild(el("line", {
        class: "net-line",
        x1: a.x, y1: a.y, x2: b.x, y2: b.y
      }));
    });
    dots.forEach((dot) => {
      network.appendChild(el("circle", { class: "net-dot", cx: dot.x, cy: dot.y, r: 3.4 }));
    });
    sway.appendChild(network);
    sway.appendChild(el("path", { class: "hit", d: d }));
    host.appendChild(sway);
    bloom.appendChild(host);
  });

  const center = el("g", { class: "center", "aria-hidden": "true" });
  const stamens = [
    { a: 0.2, r: 10, rx: 16, ry: 10, fill: "#F4E7C4" },
    { a: 1.1, r: 16, rx: 18, ry: 11, fill: "#E7CF8E" },
    { a: 2.0, r: 12, rx: 15, ry: 9, fill: "#F7F1E4" },
    { a: 2.9, r: 20, rx: 17, ry: 10, fill: "#E8D7A4" },
    { a: 3.8, r: 14, rx: 14, ry: 9, fill: "#F3E6C8" },
    { a: 4.7, r: 22, rx: 16, ry: 10, fill: "#D9C48A" },
    { a: 5.5, r: 8, rx: 13, ry: 8, fill: "#F7F1E4" },
    { a: 0.7, r: 28, rx: 12, ry: 8, fill: "#EED9A2" },
    { a: 2.45, r: 30, rx: 11, ry: 7, fill: "#F4E7C4" },
    { a: 4.05, r: 26, rx: 12, ry: 8, fill: "#E4C98A" }
  ];
  stamens.forEach((stamen) => {
    const spot = point({ x: cx + 2, y: cy - 2 }, stamen.a, stamen.r);
    center.appendChild(el("ellipse", {
      cx: spot.x,
      cy: spot.y,
      rx: stamen.rx,
      ry: stamen.ry,
      fill: stamen.fill,
      transform: "rotate(" + ((stamen.a * 180 / Math.PI) + 18).toFixed(1) + " " + spot.x + " " + spot.y + ")"
    }));
  });
  bloom.appendChild(center);

  root.appendChild(svg);

  const tip = document.createElement("div");
  tip.className = "flower-tip";
  tip.setAttribute("role", "tooltip");
  tip.hidden = true;
  tip.innerHTML = '<p class="flower-tip-title"></p><p class="flower-tip-body"></p>';
  root.appendChild(tip);
  const tipTitle = tip.querySelector(".flower-tip-title");
  const tipBody = tip.querySelector(".flower-tip-body");
  let open = null;
  let swallow = false;

  function show(host) {
    open = host;
    root.querySelectorAll(".petal").forEach((item) => item.classList.toggle("is-open", item === host));
    tip.hidden = false;
    tipTitle.textContent = host.dataset.name;
    tipBody.textContent = host.dataset.tip;
  }

  function hide() {
    open = null;
    root.querySelectorAll(".is-open").forEach((item) => item.classList.remove("is-open"));
    tip.hidden = true;
  }

  root.querySelectorAll(".petal").forEach((host) => {
    host.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse") return;
      if (open !== host) {
        swallow = true;
        show(host);
      }
    });
    host.addEventListener("click", (event) => {
      if (!swallow) return;
      event.preventDefault();
      swallow = false;
    });
    host.addEventListener("focus", () => show(host));
  });

  svg.addEventListener("pointerover", (event) => {
    const host = event.target.closest && event.target.closest(".petal");
    if (host) show(host);
  });
  svg.addEventListener("pointerout", (event) => {
    const host = event.target.closest && event.target.closest(".petal");
    if (!host) return;
    const next = event.relatedTarget && event.relatedTarget.closest && event.relatedTarget.closest(".petal");
    if (next) return;
    if (root.contains(document.activeElement)) return;
    hide();
  });
  svg.addEventListener("focusout", () => {
    requestAnimationFrame(() => {
      if (!root.contains(document.activeElement)) hide();
    });
  });
})();
