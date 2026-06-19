/* ============================================================
   BUNDV SOLAR SYSTEM TEMPLATE — interactions
   ============================================================ */

/* ---------- Planet data ---------- */
const PLANETS = [
  {
    name: "Mercury", tag: "Terrestrial · Innermost",
    color: "linear-gradient(135deg, #b8b2a7, #6e655a)",
    style: "rocky", palette: ["#b8b2a7", "#5c554c"], glow: "rgba(180,170,150,0.3)",
    size: 14, orbit: 130, speed: 8, ring: false,
    desc: "The smallest planet and the closest to the Sun. Scorched by day and frozen by night, Mercury races around our star faster than any other world.",
    stats: { "Diameter": "4,879 km", "Day length": "1,408 hrs", "Year": "88 days", "Moons": "0" }
  },
  {
    name: "Venus", tag: "Terrestrial · Hottest",
    color: "linear-gradient(135deg, #f5d291, #c77f33)",
    style: "gas", palette: ["#f7e0a8", "#b9762e"], glow: "rgba(245,200,120,0.4)",
    size: 22, orbit: 175, speed: 13, ring: false,
    desc: "Earth's fiery twin. A thick blanket of carbon-dioxide traps heat in a runaway greenhouse effect, making Venus the hottest planet of all.",
    stats: { "Diameter": "12,104 km", "Day length": "5,832 hrs", "Year": "225 days", "Moons": "0" }
  },
  {
    name: "Earth", tag: "Terrestrial · Home",
    color: "linear-gradient(135deg, #6fb1ff, #2e6b3f 60%, #1c4a8a)",
    style: "earth", palette: ["#1c5fa8", "#caa86a", "#2e7d3f"], glow: "rgba(90,150,255,0.45)",
    size: 24, orbit: 225, speed: 18, ring: false,
    desc: "The only known world to harbour life. A pale blue dot wrapped in oceans, breathable air and an ever-changing sky.",
    stats: { "Diameter": "12,742 km", "Day length": "24 hrs", "Year": "365 days", "Moons": "1" }
  },
  {
    name: "Mars", tag: "Terrestrial · The Red Planet",
    color: "linear-gradient(135deg, #ff7a4d, #a33415)",
    style: "rocky", palette: ["#e07a4a", "#8a2d14"], glow: "rgba(255,110,70,0.4)",
    size: 18, orbit: 280, speed: 24, ring: false,
    desc: "A cold, rusty desert with the tallest volcano and deepest canyon in the Solar System — and the prime target for future human exploration.",
    stats: { "Diameter": "6,779 km", "Day length": "24.6 hrs", "Year": "687 days", "Moons": "2" }
  },
  {
    name: "Jupiter", tag: "Gas Giant · Largest",
    color: "linear-gradient(135deg, #e6c79a, #b07d4b 55%, #7a4a2a)",
    style: "gas", palette: ["#e9d2aa", "#9c6438"], glow: "rgba(220,180,130,0.4)",
    size: 50, orbit: 360, speed: 40, ring: false,
    desc: "The king of the planets — a colossal ball of gas with a centuries-old storm, the Great Red Spot, larger than the entire Earth.",
    stats: { "Diameter": "139,820 km", "Day length": "9.9 hrs", "Year": "12 years", "Moons": "95+" }
  },
  {
    name: "Saturn", tag: "Gas Giant · Ringed Jewel",
    color: "linear-gradient(135deg, #f3e0b0, #c9a45e)",
    style: "gas", palette: ["#f3e3ba", "#be9659"], glow: "rgba(240,220,160,0.4)",
    size: 44, orbit: 450, speed: 55, ring: true, ringColor: "rgba(240,225,180,0.8)",
    desc: "Famous for its dazzling system of icy rings, Saturn is the lightest planet — so light it would float in water if a bathtub were big enough.",
    stats: { "Diameter": "116,460 km", "Day length": "10.7 hrs", "Year": "29 years", "Moons": "146+" }
  },
  {
    name: "Uranus", tag: "Ice Giant · Tilted",
    color: "linear-gradient(135deg, #a8eef0, #4fb0c4)",
    style: "ice", palette: ["#bdf0f0", "#4fa8bd"], glow: "rgba(140,230,235,0.45)",
    size: 32, orbit: 530, speed: 70, ring: true, ringColor: "rgba(180,230,235,0.55)",
    desc: "An ice giant that spins on its side, rolling around the Sun like a barrel. Its pale cyan glow comes from methane in the atmosphere.",
    stats: { "Diameter": "50,724 km", "Day length": "17 hrs", "Year": "84 years", "Moons": "28" }
  },
  {
    name: "Neptune", tag: "Ice Giant · Farthest",
    color: "linear-gradient(135deg, #5a7bff, #2438a8)",
    style: "ice", palette: ["#5a7bff", "#1e2c8a"], glow: "rgba(90,110,255,0.5)",
    size: 30, orbit: 600, speed: 90, ring: false,
    desc: "The most distant planet — a deep-blue world of supersonic winds, the fastest in the Solar System, howling at over 2,000 km/h.",
    stats: { "Diameter": "49,244 km", "Day length": "16 hrs", "Year": "165 years", "Moons": "16" }
  }
];

/* ---------- Starfield canvas ---------- */
(function starfield() {
  const c = document.getElementById("starfield");
  const ctx = c.getContext("2d");
  let stars = [], w, h;
  function resize() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
    const count = Math.min(280, Math.floor((w * h) / 6000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random(), s: Math.random() * 0.02 + 0.003,
      vx: (Math.random() - 0.5) * 0.05, vy: (Math.random() - 0.5) * 0.05
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
      st.a += st.s; if (st.a > 1 || st.a < 0) st.s *= -1;
      st.x += st.vx; st.y += st.vy;
      if (st.x < 0) st.x = w; if (st.x > w) st.x = 0;
      if (st.y < 0) st.y = h; if (st.y > h) st.y = 0;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.abs(st.a) * 0.85})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  resize(); tick();
  window.addEventListener("resize", resize);
})();

/* ---------- Build interactive orbits ---------- */
(function buildOrbits() {
  const sys = document.getElementById("solarSystem");
  const max = Math.max(...PLANETS.map(p => p.orbit));
  PLANETS.forEach((p) => {
    const scale = (p.orbit / max) * 100;
    const orbit = document.createElement("div");
    orbit.className = "orbit";
    orbit.style.width = orbit.style.height = scale + "%";
    orbit.style.animationDuration = p.speed + "s";

    const dot = document.createElement("div");
    dot.className = "planet-dot";
    dot.style.width = dot.style.height = p.size + "px";
    dot.style.background = p.color;
    dot.style.boxShadow = "inset -3px -2px 6px rgba(0,0,0,0.5), 0 0 12px rgba(123,92,255,0.4)";
    dot.dataset.name = p.name;
    // counter-rotate label so it stays upright-ish
    const label = document.createElement("span");
    label.className = "label";
    label.textContent = p.name;
    label.style.animation = `spin ${p.speed}s linear infinite reverse`;
    dot.appendChild(label);
    dot.addEventListener("click", (e) => { e.stopPropagation(); openModal(p); });

    orbit.appendChild(dot);
    sys.appendChild(orbit);
  });
  document.querySelector(".sun").addEventListener("click", () =>
    openModal({
      name: "The Sun", tag: "G-type Star · The Heart",
      color: "radial-gradient(circle at 35% 35%, #fff6d6, #ffb347 40%, #ff5e3a 90%)",
      style: "gas", palette: ["#fff3c4", "#ff5e3a"], glow: "rgba(255,160,60,0.6)",
      ring: false,
      desc: "A 4.6-billion-year-old star holding 99.8% of the Solar System's mass. Its nuclear fusion lights and warms every planet that orbits it.",
      stats: { "Diameter": "1,391,000 km", "Surface": "5,500 °C", "Core": "15 million °C", "Type": "Yellow Dwarf" }
    })
  );
})();

/* ---------- Build planet cards ---------- */
(function buildCards() {
  const grid = document.getElementById("planetGrid");
  PLANETS.forEach((p) => {
    const card = document.createElement("article");
    card.className = "planet-card reveal";
    card.innerHTML = `
      <div class="pc-sphere" style="background:${p.color}">
        ${p.ring ? '<span class="ring"></span>' : ''}
      </div>
      <span class="pc-tag">${p.tag}</span>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="pc-meta">
        <span>Year <b>${p.stats.Year}</b></span>
        <span>Moons <b>${p.stats.Moons}</b></span>
      </div>
      <span class="pc-more">→</span>`;
    card.addEventListener("click", () => openModal(p));
    grid.appendChild(card);
  });
})();

/* ---------- Modal ---------- */
const modal = document.getElementById("modal");
const modalCanvas = document.getElementById("modalCanvas");
let activeSphere = null;
function openModal(p) {
  document.getElementById("modalName").textContent = p.name;
  document.getElementById("modalTag").textContent = p.tag;
  document.getElementById("modalDesc").textContent = p.desc;
  const ul = document.getElementById("modalStats");
  ul.innerHTML = Object.entries(p.stats)
    .map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join("");

  // textured rotating sphere
  if (activeSphere) activeSphere.stop();
  activeSphere = new PlanetSphere(modalCanvas, p);
  activeSphere.start();

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (activeSphere) { activeSphere.stop(); activeSphere = null; }
}
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Navbar scroll state ---------- */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ---------- Mobile menu ---------- */
const toggle = document.getElementById("navToggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => links.classList.toggle("open"));
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

/* ---------- Cursor glow ---------- */
const glow = document.querySelector(".cursor-glow");
window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ---------- Animated counters ---------- */
const counters = document.querySelectorAll("[data-count]");
const cObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 50));
    const t = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(t); }
      el.textContent = n;
    }, 28);
    cObs.unobserve(el);
  });
}, { threshold: 0.6 });
counters.forEach(c => cObs.observe(c));
