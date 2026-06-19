/* ============================================================
   BUNDV SOLAR SYSTEM — procedural planet textures & 3D-ish renderer
   Generates equirectangular textures on a canvas and renders them
   onto a shaded, rotating sphere. No external images required.
   ============================================================ */

/* ----- tiny seeded RNG so textures are stable per planet ----- */
function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/* ----- value-noise helper for soft turbulence ----- */
function valueNoise2D(w, h, scale, rng) {
  const gw = Math.ceil(w / scale) + 2, gh = Math.ceil(h / scale) + 2;
  const grid = new Float32Array(gw * gh);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const lerp = (a, b, t) => a + (b - a) * (t * t * (3 - 2 * t));
  return (x, y) => {
    const gx = x / scale, gy = y / scale;
    const x0 = Math.floor(gx), y0 = Math.floor(gy);
    const tx = gx - x0, ty = gy - y0;
    const v00 = grid[y0 * gw + x0], v10 = grid[y0 * gw + x0 + 1];
    const v01 = grid[(y0 + 1) * gw + x0], v11 = grid[(y0 + 1) * gw + x0 + 1];
    return lerp(lerp(v00, v10, tx), lerp(v01, v11, tx), ty);
  };
}

/* ----- build an equirectangular texture for a planet ----- */
function generatePlanetTexture(planet) {
  const W = 512, H = 256;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  const rng = makeRng(hashStr(planet.name));
  const style = planet.style || "rocky";
  const pal = planet.palette || ["#888", "#444"];

  const img = ctx.createImageData(W, H);
  const data = img.data;
  const hex = (c) => {
    const n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mix = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
  const cols = pal.map(hex);

  const nBig = valueNoise2D(W, H, 60, rng);
  const nMed = valueNoise2D(W, H, 22, rng);
  const nSml = valueNoise2D(W, H, 7, rng);

  function turbulence(x, y) {
    return nBig(x, y) * 0.6 + nMed(x, y) * 0.3 + nSml(x, y) * 0.1;
  }

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let t, color;
      const lat = y / H; // 0 top .. 1 bottom
      if (style === "gas" || style === "ice") {
        // horizontal banding + turbulence warp
        const warp = (nMed(x, y) - 0.5) * (style === "gas" ? 40 : 18);
        const bands = Math.sin((y + warp) * (style === "gas" ? 0.18 : 0.12)) * 0.5 + 0.5;
        t = bands * 0.7 + turbulence(x, y) * 0.3;
        color = mix(cols[0], cols[cols.length - 1], t);
        // subtle pole darkening
        const pole = Math.pow(Math.abs(lat - 0.5) * 2, 2) * 0.25;
        color = mix(color, [10, 12, 30], pole);
      } else if (style === "earth") {
        const n = turbulence(x, y);
        const sea = hex(pal[0]), land = hex(pal[1]), green = hex(pal[2] || pal[1]);
        if (n > 0.55) { // land
          color = mix(land, green, Math.min(1, (n - 0.55) * 3));
        } else { color = sea; }
        // polar ice caps
        if (lat < 0.08 || lat > 0.92) color = mix(color, [240, 245, 255], 0.7);
      } else { // rocky
        const n = turbulence(x, y);
        color = mix(cols[0], cols[cols.length - 1], n);
        // craters: scattered darker rims
        const cr = nSml(x * 1.3, y * 1.3);
        if (cr > 0.78) color = mix(color, [20, 16, 14], (cr - 0.78) * 2.5);
      }
      // fine grain
      const g = (rng() - 0.5) * 14;
      const i = (y * W + x) * 4;
      data[i] = Math.max(0, Math.min(255, color[0] + g));
      data[i + 1] = Math.max(0, Math.min(255, color[1] + g));
      data[i + 2] = Math.max(0, Math.min(255, color[2] + g));
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

/* ----- render a rotating, shaded sphere from a texture ----- */
class PlanetSphere {
  constructor(canvas, planet) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.planet = planet;
    this.tex = generatePlanetTexture(planet);
    this.offset = 0;
    this.raf = null;
    this.running = false;
  }
  start() {
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.draw();
      this.offset = (this.offset + 0.8) % this.tex.width;
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  }
  stop() { this.running = false; if (this.raf) cancelAnimationFrame(this.raf); }
  draw() {
    const ctx = this.ctx, c = this.canvas;
    const dpr = window.devicePixelRatio || 1;
    const size = c.clientWidth;
    if (c.width !== size * dpr) { c.width = c.height = size * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const R = size * 0.42, cx = size / 2, cy = size / 2;

    // optional ring behind
    if (this.planet.ring) this.drawRing(ctx, cx, cy, R, true);

    // sphere body: draw vertical strips sampling the wrapped texture
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    const tex = this.tex, tw = tex.width, th = tex.height;
    const strips = 90;
    for (let s = 0; s < strips; s++) {
      const a0 = (s / strips) * 2 - 1;        // -1..1 across sphere
      const a1 = ((s + 1) / strips) * 2 - 1;
      const x0 = cx + a0 * R, x1 = cx + a1 * R;
      // map x position to longitude using arcsin for spherical foreshortening
      const lon = (Math.asin(Math.max(-1, Math.min(1, a0))) / Math.PI + 0.5);
      let sx = (lon * tw + this.offset) % tw;
      ctx.drawImage(tex, sx, 0, Math.max(1, tw / strips * 0.5), th,
                    x0, cy - R, (x1 - x0) + 1, R * 2);
    }
    ctx.restore();

    // spherical shading (light from upper-left)
    const shade = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.1, cx, cy, R * 1.05);
    shade.addColorStop(0, "rgba(255,255,255,0.35)");
    shade.addColorStop(0.45, "rgba(255,255,255,0)");
    shade.addColorStop(1, "rgba(0,0,0,0.7)");
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = shade; ctx.fillRect(0, 0, size, size);
    ctx.restore();

    // atmosphere glow
    const atm = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18);
    atm.addColorStop(0, "rgba(123,92,255,0)");
    atm.addColorStop(1, this.planet.glow || "rgba(123,92,255,0.35)");
    ctx.fillStyle = atm;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2); ctx.fill();

    if (this.planet.ring) this.drawRing(ctx, cx, cy, R, false);
  }
  drawRing(ctx, cx, cy, R, back) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.32);
    ctx.scale(1, 0.26);
    const grad = ctx.createRadialGradient(0, 0, R * 1.25, 0, 0, R * 2.05);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(0.35, this.planet.ringColor || "rgba(240,225,180,0.75)");
    grad.addColorStop(0.6, "rgba(255,255,255,0.25)");
    grad.addColorStop(0.85, this.planet.ringColor || "rgba(210,190,150,0.6)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.beginPath();
    ctx.arc(0, 0, R * 2.05, 0, Math.PI * 2);
    ctx.arc(0, 0, R * 1.25, 0, Math.PI * 2, true);
    ctx.fillStyle = grad;
    // clip to back or front half
    ctx.save();
    ctx.beginPath();
    ctx.rect(-R * 3, back ? -R * 3 : 0, R * 6, R * 3);
    ctx.clip();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }
}

window.PlanetSphere = PlanetSphere;
