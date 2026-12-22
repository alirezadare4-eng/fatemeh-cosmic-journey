/* ============================================================
   سفر سه‌بعدیِ کیهانی (WebGL GLSL)
   ۷ مهر → شهاب‌سنگ‌ها → آبان → سیاه‌چاله → آذر → کرم‌چاله → دی → خورشید ۳۰ دی → ماه
   ============================================================ */
const CONFIG = {
  sunDateISO: "2027-01-20T00:00:00+03:30",
};

const WORLDS = [
  {
    id: 0,
    tag: "۷ مهر — سیاره‌ی نخست",
    short: "۷ مهر",
    title: "نخستین دیدار",
    colA: [0.22, 0.16, 0.12],
    colB: [0.64, 0.50, 0.36],
    colC: [0.90, 0.82, 0.68],
    atmo: [0.88, 0.76, 0.58],
    ring: 1.0,
    ringTilt: 0.34,
    bandFreq: 8.4,
    turb: 1.15,
    isSun: 0.0,
    isMoon: 0.0,
    body: [
      "فاطمه‌ی قشنگم، سفرمون درست از همین‌جا شروع می‌شه؛ از سیاره‌ی ۷ مهر.",
      "تا قبل از آن روز، من فقط یک ستاره‌ی سرگردان توی این تاریکی بودم. اما وقتی چشم‌هایم برای اولین بار تو را دید، انگار همه‌ی کهکشان مکث کرد و نامِ تو را توی مدارم نوشت.",
      "دستم را بگیر — با هم از میانِ سیاه‌چاله، کرم‌چاله و قلبِ کهکشان می‌گذریم تا به خورشیدِ ۳۰ دی و ماهِ همیشگی‌مون برسیم.",
    ],
    sign: "ستاره‌ی همراهِ تو — از ۷ مهر تا همیشه",
  },
  {
    id: 1,
    tag: "آبان — سیاره‌ی دوم",
    short: "آبان",
    title: "بیداریِ دل",
    colA: [0.04, 0.09, 0.24],
    colB: [0.12, 0.32, 0.68],
    colC: [0.62, 0.82, 0.96],
    atmo: [0.28, 0.56, 0.98],
    ring: 0.0,
    ringTilt: -0.25,
    bandFreq: 5.8,
    turb: 1.55,
    isSun: 0.0,
    isMoon: 0.0,
    body: [
      "از میان بارانِ شهاب‌سنگ‌ها گذشتیم و رسیدیم به آبان…",
      "توی این سیاره بود که فهمیدم نبودنت دیگر فقط یک فاصله نیست؛ یک دلتنگیِ واقعی است. لبخندت آرام‌آرام توی تمامِ فکرهایم نشست.",
      "آماده باش… پرواز بعدی از کنارِ یک سیاه‌چاله‌ی عظیم می‌گذره!",
    ],
    sign: "با دلی که هر روز آرام‌تر به تو دل بست",
  },
  {
    id: 2,
    tag: "آذر — سیاره‌ی سوم",
    short: "آذر",
    title: "آرامشِ تو",
    colA: [0.24, 0.11, 0.07],
    colB: [0.68, 0.36, 0.22],
    colC: [0.92, 0.84, 0.72],
    atmo: [0.92, 0.62, 0.44],
    ring: 1.0,
    ringTilt: -0.28,
    bandFreq: 10.2,
    turb: 1.38,
    isSun: 0.0,
    isMoon: 0.0,
    body: [
      "دیدیش؟ حتی جاذبه‌ی یک سیاه‌چاله هم نتونست منو از مدارِ تو جدا کنه…",
      "کنارِ تو حس می‌کنم امن‌ترین نقطه‌ی دنیا پیدا شده. نگاهت آن‌قدر صادق و روشن است که حتی تاریک‌ترین گوشه‌های کیهان هم در برابرش آرام می‌گیرند.",
      "حالا آماده‌ی شیرجه توی یک کرم‌چاله‌ی نورانی هستی؟",
    ],
    sign: "همیشه در مدارِ مهربانی و آرامشِ تو",
  },
  {
    id: 3,
    tag: "دی — سیاره‌ی چهارم",
    short: "دی",
    title: "نزدیک به نور",
    colA: [0.16, 0.09, 0.16],
    colB: [0.46, 0.30, 0.38],
    colC: [0.88, 0.78, 0.72],
    atmo: [0.88, 0.68, 0.62],
    ring: 1.0,
    ringTilt: 0.22,
    bandFreq: 6.8,
    turb: 1.25,
    isSun: 0.0,
    isMoon: 0.0,
    body: [
      "از دلِ کرم‌چاله و زمان گذشتیم و حالا درست پشتِ دروازه‌ی خورشیدیم.",
      "دی‌ماه برایم فصلِ صبوری و شمارشِ نفس‌هاست؛ هر لحظه‌ای که می‌گذره، گرمای نورِ ۳۰ دی واقعی‌تر می‌شه.",
      "یک پروازِ آخر تا خورشیدِ ۳۰ دی…",
    ],
    sign: "لحظه‌شمارِ رسیدن به گرمای ۳۰ دی",
  },
  {
    id: 4,
    tag: "۳۰ دی — خورشید",
    short: "خورشیدِ ۳۰ دی",
    title: "خورشیدِ ۳۰ دی",
    colA: [0.82, 0.28, 0.02],
    colB: [1.0, 0.68, 0.12],
    colC: [1.0, 0.96, 0.72],
    atmo: [1.0, 0.78, 0.28],
    ring: 0.0,
    ringTilt: 0.0,
    bandFreq: 3.0,
    turb: 1.5,
    isSun: 1.0,
    isMoon: 0.0,
    body: [
      "رسیدیم به خورشیدِ ۳۰ دی… روزی که تمام گرما و روشناییِ این کهکشان یک‌جا جمع شده.",
      "مثل خورشید که بدون هیچ شرطی به تمام دنیا نور و زندگی می‌ده، بودنِ تو هم به روزهای من گرما و معنا بخشیده.",
      "اما سفرمون هنوز یک ایستگاهِ آخر داره… بیا تا خانه‌ی آرامِ شب: ماه.",
    ],
    sign: "از ۷ مهر تا خورشیدِ ۳۰ دی — اما هنوز یک مقصد مانده ✨",
  },
  {
    id: 5,
    tag: "ماه — تا ابد",
    short: "ماه",
    title: "تا ابد ماهِ منی، فاطمه",
    colA: [0.50, 0.52, 0.60],
    colB: [0.82, 0.84, 0.89],
    colC: [0.98, 0.97, 0.94],
    atmo: [0.84, 0.88, 0.98],
    ring: 0.0,
    ringTilt: 0.0,
    bandFreq: 1.0,
    turb: 1.0,
    isSun: 0.0,
    isMoon: 1.0,
    body: [
      "این آخرین مقصدِ سفرمان است فاطمه… ماه.",
      "خورشید روزی یک بار غروب می‌کند، اما ماه حتی در تاریک‌ترین ساعت‌های شب هم بالا می‌ماند و آرام به زمین نگاه می‌کند. برای من، تو دقیقاً همین هستی.",
      "از سیاه‌چاله‌ها و کرم‌چاله‌ها و تمام این کهکشان گذشتیم تا فقط یک چیز را بدانی: تو تا ابد ماهِ منی. 🌙♡",
    ],
    sign: "تا ابد ماهِ من — از ۷ مهر تا همیشه، تنها فاطمه",
  },
];

// Cosmic phenomenon played in transit BETWEEN planets
const TRANSITS = {
  "0->1": { type: "cosmos", label: "عبور از میانِ بارانِ شهاب‌سنگ‌ها و غبارِ کیهانی…" },
  "1->2": { type: "blackhole", label: "عبور از کنارِ سیاه‌چاله‌ی بزرگ (Event Horizon)…" },
  "2->3": { type: "wormhole", label: "شیرجه درونِ کرم‌چاله‌ی زمان و فضا…" },
  "3->4": { type: "nebula", label: "عبور از قلبِ سحابی به سوی خورشیدِ ۳۰ دی…" },
  "4->5": { type: "moonlight", label: "پرواز آرام به سوی ماهِ همیشگیِ من…" },
};

const toFa = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

/* ---------- Canvases ---------- */
const glCanvas = document.getElementById("space-canvas");
const fxCanvas = document.getElementById("fx-canvas");
const fx = fxCanvas.getContext("2d");

let W = 0;
let H = 0;
let CX = 0;
let CY = 0;
let mouseX = 0;
let mouseY = 0;
let smoothMX = 0;
let smoothMY = 0;

// Journey states: "intro" | "depart" | "event" | "approach" | "orbit"
let mode = "intro";
let currentIndex = 0;
let targetIndex = 0;
let activeEvent = "none";
const visited = new Set([0]);
let t = 0;

let warpSpeed = 1.0;
let targetWarpSpeed = 1.0;
let phaseTimer = 0;
const DEPART_DUR = 46;
const EVENT_DUR = 165;    // ~2.75s breathtaking Black Hole / Wormhole passage!
const APPROACH_DUR = 82;

let planetDist = 15.0;
let planetAlpha = 0.0;
let activeWorld = WORLDS[0];

// Shader phenomenon weights (smoothly interpolated)
let bhWeight = 0, bhTarget = 0;
let whWeight = 0, whTarget = 0;
let nebBoost = 0, nebTarget = 0;

// Camera travel through space (drives moving nebula background)
let travel = 0;
let yaw = 0;

/* ---------- WebGL GLSL Photorealistic Shader ---------- */
const gl = glCanvas.getContext("webgl", { antialias: true, alpha: false });
let program = null;
let uniforms = {};

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_planetDist;
uniform float u_planetAlpha;
uniform float u_isSun;
uniform float u_isMoon;
uniform float u_hasRing;
uniform float u_ringTilt;
uniform float u_bandFreq;
uniform float u_turb;
uniform vec3 u_colA;
uniform vec3 u_colB;
uniform vec3 u_colC;
uniform vec3 u_atmo;
uniform float u_warp;
uniform float u_sunGlow;
uniform float u_moonGlow;
uniform float u_blackHole;
uniform float u_wormhole;
uniform float u_nebBoost;
uniform float u_travel;
uniform float u_yaw;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
        mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
        mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.04 + vec3(1.7, 9.2, 3.4);
    a *= 0.5;
  }
  return v;
}

float fbmFine(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.15 + vec3(4.1, 2.3, 6.7);
    a *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

vec3 sampleNebula(vec3 rd) {
  // Very slow, smooth heading drift (distant sky barely moves, like real space)
  rd.xz = rot2(u_yaw) * rd.xz;

  vec3 p = rd * 2.1;
  p.xy = rot2(0.32) * p.xy;
  p.z += u_time * 0.004;

  float n1 = fbm(p);
  float n2 = fbm(p * 1.9 + vec3(n1 * 1.4, -u_time * 0.003, 2.1));
  float band = exp(-pow(rd.y * 2.4 - rd.x * 0.45, 2.0) * 3.0);

  // Near-field dust clouds that genuinely fly PAST us (expand outward from center)
  vec3 nearDust = vec3(0.0);
  vec2 q = rd.xy / max(rd.z, 0.2);
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float cyc = u_travel * 0.32 + fk / 3.0;
    float z = fract(cyc);                    // 0 = far away, 1 = right beside us
    float seed = floor(cyc) * 13.17 + fk * 7.31;
    float scale = mix(2.6, 0.38, z * z);     // features grow as they approach
    float n = fbmFine(vec3(q * scale + vec3(seed, -seed, 0.0).xy, seed));
    float fade = smoothstep(0.0, 0.4, z) * (1.0 - smoothstep(0.72, 1.0, z));
    vec3 dc = mix(vec3(0.30, 0.09, 0.24), vec3(0.66, 0.46, 0.62), n);
    nearDust += dc * smoothstep(0.52, 0.86, n) * fade;
  }
  nearDust *= 0.10 + u_warp * 0.5;

  vec3 space = vec3(0.005, 0.003, 0.012);
  vec3 plum  = vec3(0.075, 0.02, 0.095) * smoothstep(0.3, 0.88, n1);
  vec3 rose  = vec3(0.30, 0.07, 0.18) * smoothstep(0.45, 0.94, n2) * (0.28 + band * 0.9);
  vec3 dust  = vec3(0.62, 0.36, 0.48) * pow(max(0.0, n2 - 0.6), 2.7) * band * 1.5;

  // Boosted warm golden-rose nebula during solar passage
  vec3 boost = mix(vec3(0.65, 0.18, 0.42), vec3(1.0, 0.64, 0.24), n1) * smoothstep(0.32, 0.9, n2) * u_nebBoost * 0.95;

  vec3 sunAmb = vec3(0.48, 0.32, 0.08) * u_sunGlow * 0.22 * smoothstep(0.25, 0.95, n1);
  vec3 moonAmb = vec3(0.14, 0.18, 0.28) * u_moonGlow * 0.28 * smoothstep(0.25, 0.95, n1);

  return space + plum + rose + dust + boost + sunAmb + moonAmb + nearDust;
}

float ringPattern(float r) {
  float f = sin(r * 52.0) * 0.5 + 0.5;
  float f2 = sin(r * 130.0 + 1.4) * 0.5 + 0.5;
  float gap = smoothstep(0.05, 0.11, abs(r - 1.96));
  float gap2 = smoothstep(0.025, 0.055, abs(r - 2.24));
  float edge = smoothstep(1.36, 1.48, r) * (1.0 - smoothstep(2.42, 2.6, r));
  return edge * gap * gap2 * (0.28 + 0.48 * f + 0.24 * f2);
}

// True cinematic ray-marched Gargantua Black Hole (curved spacetime + Doppler beaming!)
vec3 renderBlackHole(vec2 uv) {
  vec2 puv = uv - vec2(0.0, 0.04);
  float approach = 4.6 - 0.75 * sin(u_time * 0.45);
  vec3 ro = vec3(0.0, 0.58, -approach);
  vec3 rd = normalize(vec3(puv.x, puv.y - 0.11, 1.55));

  // Gentle cinematic camera tilt & roll
  rd.xz = rot2(-u_mouse.x * 0.08 + sin(u_time * 0.25) * 0.04) * rd.xz;
  rd.xy = rot2(-0.16) * rd.xy;
  ro.xy = rot2(-0.16) * ro.xy;

  vec3 pos = ro;
  vec3 dir = rd;
  vec3 diskAccum = vec3(0.0);
  float transmittance = 1.0;
  float minR = 100.0;
  bool absorbed = false;

  float rs = 0.76;         // Event horizon radius
  float innerR = 1.08;     // Inner accretion disk edge
  float outerR = 3.15;     // Outer accretion disk edge

  for (int i = 0; i < 42; i++) {
    float r = length(pos);
    minR = min(minR, r);

    if (r < rs) {
      absorbed = true;
      break;
    }

    // Real Schwarzschild-inspired gravitational ray bending
    float grav = 0.88 / max(0.22, r * r);
    float dt = clamp(0.11 * r, 0.055, 0.34);
    vec3 nextDir = normalize(dir - normalize(pos) * grav * dt);
    vec3 nextPos = pos + nextDir * dt;

    // Detect crossing of the equatorial accretion disk plane (y = 0)
    if (pos.y * nextPos.y <= 0.0 || abs(pos.y) < 0.08) {
      float tCross = (abs(pos.y - nextPos.y) > 0.0001)
        ? clamp(abs(pos.y) / abs(pos.y - nextPos.y), 0.0, 1.0)
        : 0.5;
      vec3 hit = mix(pos, nextPos, tCross);
      float hr = length(hit.xz);

      if (hr > innerR && hr < outerR) {
        float ang = atan(hit.z, hit.x);
        float radialNorm = (hr - innerR) / (outerR - innerR);

        // High-speed Keplerian differential swirling plasma
        float swirl = ang + 2.8 / max(0.4, sqrt(hr)) - u_time * 1.15;
        vec3 nPos = vec3(cos(swirl) * hr * 1.35, sin(swirl) * hr * 1.35, hr * 1.6);
        float turb = fbmFine(nPos);
        float streaks = 0.55 + 0.45 * sin(hr * 22.0 + turb * 5.0 - u_time * 2.1);

        // Soft inner & outer edges + subtle thickness falloff
        float edge = smoothstep(innerR, innerR + 0.22, hr) * (1.0 - smoothstep(outerR - 0.78, outerR, hr));
        float planeFade = exp(-abs(pos.y) * 14.0);
        float density = edge * (0.28 + 0.72 * planeFade) * (0.45 + 0.55 * streaks) * (0.55 + 0.65 * turb);

        // Relativistic Doppler beaming (approaching side hotter & brighter!)
        vec3 tangent = normalize(vec3(-hit.z, 0.0, hit.x));
        float doppler = clamp(dot(tangent, -dir) * 0.5 + 0.5, 0.0, 1.0);
        float beam = 0.58 + 1.05 * pow(doppler, 1.8);

        // Blackbody temperature gradient: white-gold inner -> fiery amber -> crimson outer
        vec3 hotCol = mix(vec3(1.0, 0.48, 0.14), vec3(1.0, 0.96, 0.84), smoothstep(0.55, 0.0, radialNorm));
        hotCol = mix(vec3(0.68, 0.16, 0.08), hotCol, smoothstep(1.0, 0.28, radialNorm));

        float energy = density * beam * (pos.y * nextPos.y <= 0.0 ? 0.85 : 0.22);
        diskAccum += hotCol * energy * transmittance;
        transmittance *= exp(-density * 0.22);
      }
    }

    dir = nextDir;
    pos = nextPos;
    if (r > 9.0) break;
  }

  // Razor-thin luminous Photon Ring right around the shadow edge
  float photonRing = exp(-pow(abs(minR - rs * 1.14) * 16.0, 2.0)) * 0.95;
  vec3 photonCol = vec3(1.0, 0.86, 0.64) * photonRing;

  vec3 bg = absorbed ? vec3(0.0) : sampleNebula(dir);
  return bg * transmittance + diskAccum * 1.35 + photonCol * (absorbed ? 0.35 : 1.0);
}

// Interstellar swirling Wormhole spacetime tunnel
vec3 renderWormhole(vec2 uv) {
  float r = max(0.02, length(uv));
  float ang = atan(uv.y, uv.x);

  // Radial tunnel depth coordinates
  float depth = 1.35 / r + u_time * 2.4;
  float swirl = ang + 0.55 / (r + 0.25) - u_time * 0.42;

  vec3 nCoord = vec3(cos(swirl) * 2.2, sin(swirl) * 2.2, depth * 0.65);
  float n1 = fbm(nCoord);
  float n2 = fbmFine(nCoord * 1.8 + vec3(0.0, 0.0, u_time * 0.9));

  // Luminous concentric spacetime rings racing past
  float rings = pow(0.5 + 0.5 * sin(depth * 7.5 + n1 * 4.0), 4.0);
  float streaks = pow(0.5 + 0.5 * sin(swirl * 10.0 + n2 * 3.0), 6.0);

  vec3 deep = vec3(0.03, 0.02, 0.10);
  vec3 blue = vec3(0.24, 0.56, 1.0) * smoothstep(0.25, 0.88, n1) * 1.2;
  vec3 rose = vec3(0.95, 0.34, 0.68) * (rings * 0.85 + streaks * 0.55);
  vec3 core = vec3(0.96, 0.95, 1.0) * exp(-r * 3.6) * 1.65;

  float edgeFade = smoothstep(0.03, 0.35, r);
  return (deep + blue + rose) * edgeFade + core;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  float yShift = (u_res.x < 640.0) ? 0.24 : 0.16;
  vec2 puv = uv - vec2(0.0, yShift);

  vec3 ro = vec3(0.0, 0.0, -u_planetDist);
  vec3 rd = normalize(vec3(puv.x, puv.y, 1.65));

  rd.xz = rot2(-u_mouse.x * 0.11) * rd.xz;
  rd.yz = rot2(-u_mouse.y * 0.07) * rd.yz;

  vec3 col = sampleNebula(rd);

  // Subtle warp glow
  col += vec3(0.76, 0.42, 0.62) * u_warp * 0.04 * (1.0 - smoothstep(0.0, 0.85, length(uv)));

  // Render active celestial body (Planet / Golden Sun / Velvet Moon)
  if (u_planetAlpha > 0.01) {
    vec3 planetPos = vec3(0.0, 0.0, 0.0);
    float radius = (u_isSun > 0.5) ? 1.12 : 1.0;
    vec3 lightDir = normalize(vec3(-0.74, 0.34, -0.58));

    vec3 oc = ro - planetPos;
    float b = dot(oc, rd);
    float c = dot(oc, oc) - radius * radius;
    float disc = b * b - c;

    float tSphere = 1e9;
    bool hitSphere = false;
    if (disc > 0.0) {
      float t0 = -b - sqrt(disc);
      if (t0 > 0.0) {
        tSphere = t0;
        hitSphere = true;
      }
    }

    if (u_isSun > 0.5) {
      float distLine = length(cross(rd, normalize(planetPos - ro)));
      float coronaDist = max(0.0, distLine - radius * 0.15);
      float corona = exp(-coronaDist * 4.5) * 1.25;
      float outer = exp(-coronaDist * 1.75) * 0.48;
      col += mix(vec3(1.0, 0.52, 0.08), vec3(1.0, 0.9, 0.42), exp(-coronaDist * 6.5)) * (corona + outer) * u_planetAlpha;

      float flareH = exp(-abs(puv.y) * 28.0) * exp(-abs(puv.x) * 2.2);
      col += vec3(1.0, 0.86, 0.48) * flareH * 0.36 * u_planetAlpha;

      if (hitSphere) {
        vec3 hit = ro + rd * tSphere;
        vec3 n = normalize(hit - planetPos);
        vec3 sp = n;
        sp.xz = rot2(u_time * 0.05) * sp.xz;

        float q = fbm(sp * 3.2 + u_time * 0.08);
        float gran = fbm(sp * 6.4 - vec3(q * 1.6, u_time * 0.05, q));
        float spots = smoothstep(0.24, 0.38, gran);
        float limb = clamp(dot(n, -rd), 0.0, 1.0);
        float limbDark = pow(limb, 0.52);

        vec3 plasma = mix(u_colA, u_colB, smoothstep(0.2, 0.72, gran));
        plasma = mix(plasma, u_colC, smoothstep(0.62, 0.92, gran) * limbDark);
        plasma *= (0.48 + 0.52 * spots) * (0.78 + 0.72 * limbDark);

        float rim = pow(1.0 - limb, 3.0);
        plasma += vec3(1.0, 0.55, 0.08) * rim * 0.75;
        col = mix(col, plasma, u_planetAlpha);
      }
    } else if (u_isMoon > 0.5) {
      vec3 toCenter = normalize(planetPos - ro);
      float angD = length(cross(rd, toCenter)) * u_planetDist;
      float moonHalo = exp(-max(0.0, angD - radius) * 2.6) * 0.52;
      float outerMist = exp(-max(0.0, angD - radius) * 1.15) * 0.18;
      col += mix(vec3(0.78, 0.84, 0.98), vec3(0.98, 0.95, 0.92), 0.35) * (moonHalo + outerMist) * u_planetAlpha;

      if (hitSphere) {
        vec3 hit = ro + rd * tSphere;
        vec3 n = normalize(hit - planetPos);
        vec3 sp = n;
        sp.xz = rot2(u_time * 0.032) * sp.xz;

        float mariaBase = fbm(sp * 1.65 + vec3(0.4, -0.2, 1.1));
        float maria = smoothstep(0.38, 0.72, mariaBase);
        float fineDust = fbmFine(sp * 6.5);
        float micro = fbmFine(sp * 13.0);

        vec3 darkMaria = vec3(0.50, 0.52, 0.60);
        vec3 midSilver = vec3(0.82, 0.84, 0.89);
        vec3 brightPearl = vec3(0.98, 0.97, 0.94);

        vec3 albedo = mix(darkMaria, midSilver, maria);
        albedo = mix(albedo, brightPearl, smoothstep(0.38, 0.86, fineDust) * (0.35 + 0.65 * maria));
        albedo *= 0.94 + 0.12 * micro;

        vec3 moonLight = normalize(vec3(-0.42, 0.28, -0.86));
        float ndl = max(dot(n, moonLight), 0.0);
        float softDiff = smoothstep(-0.25, 0.85, dot(n, moonLight));
        vec3 earthshine = vec3(0.18, 0.21, 0.30) * (1.0 - softDiff);

        float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 2.8);
        vec3 rimGlow = vec3(0.92, 0.95, 1.0) * fresnel * (0.28 + 0.42 * softDiff);

        vec3 moonCol = albedo * (0.22 + 0.88 * softDiff * (0.68 + 0.32 * ndl)) + earthshine + rimGlow;
        col = mix(col, moonCol, u_planetAlpha);
      }
    } else {
      vec3 toCenter = normalize(planetPos - ro);
      float angularDist = length(cross(rd, toCenter)) * u_planetDist;
      float atmoHalo = exp(-max(0.0, angularDist - radius) * 4.4) * 0.48;
      col += u_atmo * atmoHalo * u_planetAlpha * 0.52;

      bool hitRing = false;
      float tRing = 1e9;
      vec3 ringCol = vec3(0.0);
      float ringA = 0.0;

      if (u_hasRing > 0.5) {
        vec3 rNorm = normalize(vec3(sin(u_ringTilt) * 0.42, cos(u_ringTilt), 0.28));
        float denom = dot(rd, rNorm);
        if (abs(denom) > 0.0005) {
          float tr = dot(planetPos - ro, rNorm) / denom;
          if (tr > 0.0) {
            vec3 hp = ro + rd * tr;
            float rr = length(hp - planetPos);
            float rp = ringPattern(rr);
            if (rp > 0.01) {
              float bS = dot(hp - planetPos, lightDir);
              float dS = dot(hp - planetPos, hp - planetPos) - radius * radius;
              float sh = (bS < 0.0 && (bS * bS - dS) > 0.0) ? 0.12 : 1.0;
              vec3 rc = mix(u_colB * 1.12, u_colC, smoothstep(1.4, 2.35, rr));
              ringCol = rc * (0.42 + 0.88 * sh);
              ringA = clamp(rp * 0.88, 0.0, 0.92);
              tRing = tr;
              hitRing = true;
            }
          }
        }
      }

      if (hitRing && tRing > tSphere) {
        col = mix(col, ringCol, ringA * u_planetAlpha);
      }

      if (hitSphere) {
        vec3 hit = ro + rd * tSphere;
        vec3 n = normalize(hit - planetPos);
        vec3 sp = n;
        sp.xz = rot2(u_time * 0.05) * sp.xz;

        float warpN = fbm(sp * 2.2 * u_turb);
        float bands = sin(sp.y * u_bandFreq + warpN * 4.2) * 0.5 + 0.5;
        float eddy = fbmFine(sp * 6.8 + vec3(warpN * 1.6, 0.0, -warpN));
        float micro = fbmFine(sp * 15.0 + vec3(0.0, eddy * 0.5, 0.0));

        vec3 bumpN = normalize(n + vec3(eddy - 0.5, bands - 0.5, micro - 0.5) * 0.08);

        vec3 albedo = mix(u_colA, u_colB, smoothstep(0.16, 0.84, bands));
        albedo = mix(albedo, u_colC, smoothstep(0.56, 0.94, eddy * (0.42 + 0.68 * bands)));
        albedo *= 0.88 + 0.24 * micro;

        float diff = max(dot(bumpN, lightDir), 0.0);
        float terminator = smoothstep(-0.16, 0.62, dot(n, lightDir));
        float ambient = 0.045;

        float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 3.6);
        vec3 rimGlow = u_atmo * fresnel * (0.2 + 0.95 * terminator);

        vec3 halfV = normalize(lightDir - rd);
        float spec = pow(max(dot(bumpN, halfV), 0.0), 36.0) * 0.16 * diff;

        vec3 pCol = albedo * (ambient + 1.24 * terminator) + rimGlow + spec;
        col = mix(col, pCol, u_planetAlpha);
      }

      if (hitRing && tRing < tSphere) {
        col = mix(col, ringCol, ringA * u_planetAlpha);
      }
    }
  }

  // Blend in Gargantua Black Hole during transit
  if (u_blackHole > 0.01) {
    col = mix(col, renderBlackHole(uv), u_blackHole);
  }

  // Blend in Interstellar Wormhole tunnel during transit
  if (u_wormhole > 0.01) {
    col = mix(col, renderWormhole(uv), u_wormhole);
  }

  // Filmic tone mapping
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 1.06));
  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error("Shader compile error:", gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

if (gl) {
  const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (vs && fs) {
    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const names = [
      "u_res", "u_time", "u_mouse", "u_planetDist", "u_planetAlpha",
      "u_isSun", "u_isMoon", "u_hasRing", "u_ringTilt", "u_bandFreq", "u_turb",
      "u_colA", "u_colB", "u_colC", "u_atmo", "u_warp", "u_sunGlow", "u_moonGlow",
      "u_blackHole", "u_wormhole", "u_nebBoost", "u_travel", "u_yaw",
    ];
    names.forEach((n) => (uniforms[n] = gl.getUniformLocation(program, n)));
  }
}

/* ---------- Crisp 3D Starfield, Comets & Companion Star Overlay ---------- */
const FOV = 520;
const stars = [];
const comets = [];
const trail = [];
const sparks = [];

for (let i = 0; i < 380; i++) {
  stars.push({
    x: (Math.random() - 0.5) * 2600,
    y: (Math.random() - 0.5) * 1800,
    z: Math.random() * 2000 + 40,
    pz: 2000,
    color: Math.random() > 0.3 ? "#ffffff" : (Math.random() > 0.5 ? "#ffe6f0" : "#dbe8ff"),
    size: 0.48 + Math.random() * 1.15,
  });
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  W = window.innerWidth;
  H = window.innerHeight;
  CX = W / 2;
  CY = H / 2;

  glCanvas.width = Math.floor(W * dpr);
  glCanvas.height = Math.floor(H * dpr);
  if (gl) gl.viewport(0, 0, glCanvas.width, glCanvas.height);

  fxCanvas.width = Math.floor(W * dpr);
  fxCanvas.height = Math.floor(H * dpr);
  fx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener("resize", resize);

window.addEventListener("pointermove", (e) => {
  mouseX = (e.clientX / Math.max(1, W) - 0.5) * 2;
  mouseY = (e.clientY / Math.max(1, H) - 0.5) * 2;
});

function spawnComet() {
  if (comets.length > 5) return;
  const speed = 10 + Math.random() * 9;
  comets.push({
    x: W * (0.2 + Math.random() * 0.85),
    y: H * (Math.random() * 0.45),
    vx: -speed,
    vy: speed * (0.28 + Math.random() * 0.25),
    len: 90 + Math.random() * 120,
    alpha: 1,
    decay: 0.015 + Math.random() * 0.012,
  });
}

function spawnSparks(x, y, count = 42, style = "pink") {
  const palettes = {
    pink: ["#ffe3ee", "#f7b2ce", "#e872a3", "#ffffff"],
    sun: ["#fff8d6", "#ffd54f", "#ffab00", "#ffffff"],
    moon: ["#ffffff", "#e3ecff", "#b8ccf0", "#d4e0f8"],
  };
  const palette = palettes[style] || palettes.pink;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 1 + Math.random() * (style === "pink" ? 3.2 : 5.4);
    sparks.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 0.5,
      size: 1.2 + Math.random() * 2.4,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.95,
      decay: 0.008 + Math.random() * 0.01,
    });
  }
}

function drawFX() {
  fx.clearRect(0, 0, W, H);

  const ox = smoothMX * 36;
  const oy = smoothMY * 24;
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    s.pz = s.z;
    s.z -= warpSpeed;
    if (s.z <= 3) {
      s.x = (Math.random() - 0.5) * 2600;
      s.y = (Math.random() - 0.5) * 1800;
      s.z = 2000;
      s.pz = 2000;
      continue;
    }
    const sc = FOV / s.z;
    const sx = CX + (s.x - ox * 3) * sc;
    const sy = CY + (s.y - oy * 3) * sc;
    if (sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) continue;

    const a = Math.min(1, (2000 - s.z) / 900) * (warpSpeed > 6 ? 0.88 : 0.72) * (1 - whWeight * 0.5);
    const r = Math.max(0.45, s.size * sc * 0.65);

    if (warpSpeed > 5.5) {
      const psc = FOV / s.pz;
      const px = CX + (s.x - ox * 3) * psc;
      const py = CY + (s.y - oy * 3) * psc;
      fx.save();
      fx.strokeStyle = s.color;
      fx.globalAlpha = a;
      fx.lineWidth = Math.min(1.6, r);
      fx.beginPath();
      fx.moveTo(px, py);
      fx.lineTo(sx, sy);
      fx.stroke();
      fx.restore();
    } else {
      fx.save();
      fx.globalAlpha = a;
      fx.fillStyle = s.color;
      fx.beginPath();
      fx.arc(sx, sy, r, 0, Math.PI * 2);
      fx.fill();
      fx.restore();
    }
  }

  // Comets & shooting stars (extra dense during cosmos passage!)
  const cometChance = activeEvent === "cosmos" && mode === "event" ? 0.16 : 0.008;
  if (Math.random() < cometChance) spawnComet();

  for (let i = comets.length - 1; i >= 0; i--) {
    const c = comets[i];
    c.x += c.vx;
    c.y += c.vy;
    c.alpha -= c.decay;
    if (c.alpha <= 0) {
      comets.splice(i, 1);
      continue;
    }
    const tx = c.x - (c.vx / 12) * c.len;
    const ty = c.y - (c.vy / 12) * c.len;
    const g = fx.createLinearGradient(c.x, c.y, tx, ty);
    g.addColorStop(0, `rgba(255,250,252,${c.alpha})`);
    g.addColorStop(0.4, `rgba(247,178,206,${c.alpha * 0.55})`);
    g.addColorStop(1, "rgba(247,178,206,0)");
    fx.save();
    fx.strokeStyle = g;
    fx.lineWidth = 2;
    fx.lineCap = "round";
    fx.beginPath();
    fx.moveTo(c.x, c.y);
    fx.lineTo(tx, ty);
    fx.stroke();
    fx.restore();
  }

  // Companion star ("من")
  let sx = CX;
  let sy = CY * 0.62;
  let scale = 1;
  if (mode === "intro") {
    sx = CX + Math.sin(t * 0.015) * 12 - smoothMX * 14;
    sy = CY * 0.62 + Math.cos(t * 0.022) * 8 - smoothMY * 10;
    scale = 1.45 + Math.sin(t * 0.04) * 0.1;
  } else if (mode === "depart" || mode === "event" || mode === "approach") {
    sx = CX + Math.sin(t * 0.045) * Math.min(92, W * 0.14) - smoothMX * 18;
    sy = CY * 0.72 + Math.cos(t * 0.06) * 20 - smoothMY * 12;
    scale = 1.05 + Math.sin(t * 0.12) * 0.12;
  } else {
    const orbR = Math.min(W, H) * (W < 640 ? 0.30 : 0.27);
    sx = CX + Math.cos(t * 0.018) * orbR - smoothMX * 14;
    sy = CY * (W < 640 ? 0.50 : 0.64) + Math.sin(t * 0.018) * (orbR * 0.2) - smoothMY * 10;
    scale = 0.72 + Math.sin(t * 0.045) * 0.07;
  }

  trail.push({ x: sx, y: sy, s: scale });
  if (trail.length > 20) trail.shift();
  for (let i = 0; i < trail.length; i++) {
    const p = trail[i];
    const ratio = i / trail.length;
    fx.save();
    fx.globalAlpha = ratio * 0.3;
    fx.fillStyle = activeWorld.isSun > 0.5 ? "#ffe5a0" : (activeWorld.isMoon > 0.5 ? "#dce8ff" : "#ffd6e8");
    fx.beginPath();
    fx.arc(p.x, p.y, p.s * 2 * ratio, 0, Math.PI * 2);
    fx.fill();
    fx.restore();
  }

  const r = 13 * scale;
  const g = fx.createRadialGradient(sx, sy, 0.5, sx, sy, r * 4.2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.2, "rgba(255,240,248,0.72)");
  g.addColorStop(0.48, activeWorld.isMoon > 0.5 ? "rgba(180,205,245,0.22)" : "rgba(232,114,163,0.2)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  fx.fillStyle = g;
  fx.beginPath();
  fx.arc(sx, sy, r * 4.2, 0, Math.PI * 2);
  fx.fill();

  fx.save();
  fx.translate(sx, sy);
  const spikeLen = r * 3.6;
  const sg1 = fx.createLinearGradient(-spikeLen, 0, spikeLen, 0);
  sg1.addColorStop(0, "rgba(255,255,255,0)");
  sg1.addColorStop(0.5, "rgba(255,250,252,0.85)");
  sg1.addColorStop(1, "rgba(255,255,255,0)");
  fx.fillStyle = sg1;
  fx.fillRect(-spikeLen, -0.65, spikeLen * 2, 1.3);

  const sg2 = fx.createLinearGradient(0, -spikeLen * 0.85, 0, spikeLen * 0.85);
  sg2.addColorStop(0, "rgba(255,255,255,0)");
  sg2.addColorStop(0.5, "rgba(255,250,252,0.78)");
  sg2.addColorStop(1, "rgba(255,255,255,0)");
  fx.fillStyle = sg2;
  fx.fillRect(-0.65, -spikeLen * 0.85, 1.3, spikeLen * 1.7);
  fx.restore();

  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.alpha -= p.decay;
    if (p.alpha <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    fx.save();
    fx.globalAlpha = p.alpha;
    fx.fillStyle = p.color;
    fx.beginPath();
    fx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fx.fill();
    fx.restore();
  }
}

function getOrbitDist(world) {
  if (world.isMoon > 0.5) return W < 640 ? 7.9 : 7.4;
  if (world.isSun > 0.5) return W < 640 ? 7.4 : 6.8;
  return W < 640 ? 6.8 : 6.2;
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/* ---------- Main 60fps Loop ---------- */
function frame() {
  t += 1;
  smoothMX += (mouseX - smoothMX) * 0.05;
  smoothMY += (mouseY - smoothMY) * 0.05;
  warpSpeed += (targetWarpSpeed - warpSpeed) * 0.055;

  // Smooth, eased travel: gentle drift at rest, natural streaming while flying
  travel += 0.0010 + warpSpeed * 0.0010;
  yaw += 0.00003 + warpSpeed * 0.000035;

  // Smooth shader phenomenon cross-fades
  bhWeight += (bhTarget - bhWeight) * 0.06;
  whWeight += (whTarget - whWeight) * 0.06;
  nebBoost += (nebTarget - nebBoost) * 0.05;

  if (mode === "depart") {
    phaseTimer += 1;
    const p = Math.min(1, phaseTimer / DEPART_DUR);
    const e = easeInOutCubic(p);
    planetDist += 0.14 * (0.4 + e * 1.4);
    planetAlpha = Math.max(0, 1 - e * 1.25);
    targetWarpSpeed = 2 + e * 28;

    if (phaseTimer >= DEPART_DUR) {
      phaseTimer = 0;
      planetAlpha = 0;
      if (activeEvent !== "none") {
        mode = "event";
        bhTarget = activeEvent === "blackhole" ? 1 : 0;
        whTarget = activeEvent === "wormhole" ? 1 : 0;
        nebTarget = activeEvent === "nebula" ? 1 : 0;
        targetWarpSpeed = activeEvent === "wormhole" ? 40 : (activeEvent === "cosmos" ? 32 : 14);
      } else {
        activeWorld = WORLDS[targetIndex];
        mode = "approach";
        planetDist = 17.5;
      }
    }
  } else if (mode === "event") {
    phaseTimer += 1;
    if (phaseTimer >= EVENT_DUR) {
      bhTarget = 0;
      whTarget = 0;
      nebTarget = 0;
      activeWorld = WORLDS[targetIndex];
      mode = "approach";
      phaseTimer = 0;
      planetDist = 17.5;
      planetAlpha = 0;
      activeEvent = "none";
    }
  } else if (mode === "approach") {
    phaseTimer += 1;
    const p = Math.min(1, phaseTimer / APPROACH_DUR);
    const e = 1 - Math.pow(1 - p, 3.2);
    const goalD = getOrbitDist(activeWorld);
    planetDist = 17.5 - e * (17.5 - goalD);
    planetAlpha = Math.min(1, Math.pow(p, 0.72) * 1.2);
    targetWarpSpeed = 26 * (1 - easeInOutCubic(p)) + 0.9;

    if (phaseTimer >= APPROACH_DUR) {
      arriveAtWorld(targetIndex);
    }
  } else if (mode === "orbit") {
    const goalD = getOrbitDist(activeWorld);
    planetDist += (goalD - planetDist) * 0.045;
    planetAlpha += (1 - planetAlpha) * 0.06;
  } else {
    planetAlpha = 0;
  }

  if (gl && program) {
    gl.uniform2f(uniforms.u_res, glCanvas.width, glCanvas.height);
    gl.uniform1f(uniforms.u_time, t * 0.016);
    gl.uniform2f(uniforms.u_mouse, smoothMX, smoothMY);
    gl.uniform1f(uniforms.u_planetDist, planetDist);
    gl.uniform1f(uniforms.u_planetAlpha, planetAlpha);
    gl.uniform1f(uniforms.u_isSun, activeWorld.isSun);
    gl.uniform1f(uniforms.u_isMoon, activeWorld.isMoon);
    gl.uniform1f(uniforms.u_hasRing, activeWorld.ring);
    gl.uniform1f(uniforms.u_ringTilt, activeWorld.ringTilt);
    gl.uniform1f(uniforms.u_bandFreq, activeWorld.bandFreq);
    gl.uniform1f(uniforms.u_turb, activeWorld.turb);
    gl.uniform3fv(uniforms.u_colA, activeWorld.colA);
    gl.uniform3fv(uniforms.u_colB, activeWorld.colB);
    gl.uniform3fv(uniforms.u_colC, activeWorld.colC);
    gl.uniform3fv(uniforms.u_atmo, activeWorld.atmo);
    gl.uniform1f(uniforms.u_warp, Math.min(1, Math.max(0, (warpSpeed - 2) / 28)));
    gl.uniform1f(uniforms.u_sunGlow, activeWorld.isSun * planetAlpha);
    gl.uniform1f(uniforms.u_moonGlow, activeWorld.isMoon * planetAlpha);
    gl.uniform1f(uniforms.u_blackHole, bhWeight);
    gl.uniform1f(uniforms.u_wormhole, whWeight);
    gl.uniform1f(uniforms.u_nebBoost, nebBoost);
    gl.uniform1f(uniforms.u_travel, travel);
    gl.uniform1f(uniforms.u_yaw, yaw);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  drawFX();
  requestAnimationFrame(frame);
}
frame();

/* ---------- UI & Journey Controls ---------- */
const introOverlay = document.getElementById("intro-overlay");
const readyBtn = document.getElementById("ready-btn");
const hud = document.getElementById("hud");
const hudLocation = document.getElementById("hud-location");
const hudSteps = document.querySelectorAll(".h-step");
const cdText = document.getElementById("cd-text");

const letterPanel = document.getElementById("letter-panel");
const letterGlass = document.getElementById("letter-glass");
const letterTag = document.getElementById("letter-tag");
const letterTitle = document.getElementById("letter-title");
const letterBody = document.getElementById("letter-body");
const letterSign = document.getElementById("letter-sign");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const toggleLetterBtn = document.getElementById("toggle-letter");
const reopenLetterBtn = document.getElementById("reopen-letter");

const warpBanner = document.getElementById("warp-banner");
const warpText = document.getElementById("warp-text");

function flyToWorld(index) {
  if (index < 0 || index >= WORLDS.length) return;
  if (mode === "depart" || mode === "event" || mode === "approach") return;

  const key = `${currentIndex}->${index}`;
  const transit = TRANSITS[key];
  targetIndex = index;
  const nextWorld = WORLDS[index];
  phaseTimer = 0;
  letterPanel.hidden = true;
  reopenLetterBtn.hidden = true;

  if (mode === "intro") {
    activeEvent = "none";
    activeWorld = nextWorld;
    mode = "approach";
    planetDist = 17.5;
    planetAlpha = 0;
    targetWarpSpeed = 24;
    warpText.textContent = `در حال پرواز با ستاره به سوی ${nextWorld.short}…`;
  } else {
    activeEvent = transit ? transit.type : "none";
    mode = "depart";
    targetWarpSpeed = 28;
    warpText.textContent = transit
      ? transit.label
      : `در حال پرواز به سوی ${nextWorld.short}…`;
  }

  warpBanner.hidden = false;
  spawnSparks(CX, CY * 0.65, 22, nextWorld.isSun > 0.5 ? "sun" : (nextWorld.isMoon > 0.5 ? "moon" : "pink"));
}

function arriveAtWorld(index) {
  currentIndex = index;
  activeWorld = WORLDS[index];
  visited.add(index);
  mode = "orbit";
  targetWarpSpeed = 0.9;
  warpBanner.hidden = true;

  hudLocation.textContent = activeWorld.short;
  hudSteps.forEach((dot, i) => {
    dot.classList.toggle("is-visited", visited.has(i));
    dot.classList.toggle("is-active", i === index);
  });

  letterGlass.classList.toggle("is-sun-mode", activeWorld.isSun > 0.5);
  letterGlass.classList.toggle("is-moon-mode", activeWorld.isMoon > 0.5);
  letterTag.textContent = activeWorld.tag;
  letterTitle.textContent = activeWorld.title;
  letterBody.innerHTML = activeWorld.body.map((p) => `<p>${p}</p>`).join("");
  letterSign.textContent = activeWorld.sign;

  prevBtn.disabled = index === 0;
  nextBtn.classList.remove("is-sun-btn", "is-moon-btn");

  if (index === WORLDS.length - 1) {
    nextBtn.textContent = "تا ابد ماهِ من 🌙";
    nextBtn.classList.add("is-moon-btn");
  } else if (index === WORLDS.length - 2) {
    nextBtn.textContent = "پرواز به سوی ماه 🌙";
    nextBtn.classList.add("is-moon-btn");
  } else if (index === WORLDS.length - 3) {
    nextBtn.textContent = "پرواز به خورشیدِ ۳۰ دی ☀️";
    nextBtn.classList.add("is-sun-btn");
  } else if (index === 1) {
    nextBtn.textContent = "عبور از سیاه‌چاله به آذر ✨";
  } else if (index === 2) {
    nextBtn.textContent = "شیرجه در کرم‌چاله به دی ✨";
  } else {
    nextBtn.textContent = "پرواز به سیاره‌ی بعدی ✨";
  }

  letterPanel.hidden = false;
  reopenLetterBtn.hidden = true;

  if (activeWorld.isSun > 0.5) {
    spawnSparks(CX, CY * 0.54, 72, "sun");
  } else if (activeWorld.isMoon > 0.5) {
    spawnSparks(CX, CY * 0.54, 72, "moon");
    setTimeout(() => spawnSparks(W * 0.34, H * 0.4, 34, "moon"), 300);
    setTimeout(() => spawnSparks(W * 0.66, H * 0.4, 34, "moon"), 520);
  }
}

readyBtn.addEventListener("click", () => {
  introOverlay.classList.add("is-hidden");
  hud.hidden = false;
  startMusicWithFade();
  flyToWorld(0);
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) flyToWorld(currentIndex - 1);
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < WORLDS.length - 1) {
    flyToWorld(currentIndex + 1);
  } else {
    spawnSparks(CX, CY * 0.52, 76, "moon");
    setTimeout(() => spawnSparks(W * 0.3, H * 0.38, 34, "moon"), 260);
    setTimeout(() => spawnSparks(W * 0.7, H * 0.38, 34, "moon"), 460);
  }
});

hudSteps.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.step);
    if (idx !== currentIndex || mode !== "orbit") flyToWorld(idx);
  });
});

toggleLetterBtn.addEventListener("click", () => {
  letterPanel.hidden = true;
  reopenLetterBtn.hidden = false;
});

reopenLetterBtn.addEventListener("click", () => {
  reopenLetterBtn.hidden = true;
  letterPanel.hidden = false;
});

/* ---------- Live Countdown to 30 Dey ---------- */
const sunTime = new Date(CONFIG.sunDateISO).getTime();
function updateCountdown() {
  const diff = sunTime - Date.now();
  if (diff <= 0) {
    cdText.textContent = "۳۰ دی ☀️";
    return;
  }
  const sec = Math.floor(diff / 1000);
  const d = Math.floor(sec / 86400);
  const hr = Math.floor((sec % 86400) / 3600);
  const min = Math.floor((sec % 3600) / 60);
  cdText.textContent = `تا ۳۰ دی: ${toFa(d)} روز ${toFa(pad(hr))}:${toFa(pad(min))}`;
}
updateCountdown();
setInterval(updateCountdown, 30000);

/* ---------- Smart Audio (uses music.mp3 if dropped in folder, else ambient synth) ---------- */
const bgAudio = document.getElementById("bg-audio");
const musicBtn = document.getElementById("music-btn");
const musicTxt = musicBtn.querySelector(".music-txt");
let audioCtx = null;
let musicTimer = null;
let isPlaying = false;
let useSynth = false;
let noteIdx = 0;

const notes = [
  293.66, 349.23, 440.0, 523.25,
  261.63, 329.63, 392.0, 493.88,
  220.0, 261.63, 329.63, 440.0,
  233.08, 293.66, 349.23, 440.0,
];

function playTone(freq) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.028, now + 0.14);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 2.9);
}

function startSynth() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  useSynth = true;
  playTone(notes[noteIdx % notes.length]);
  noteIdx += 1;
  musicTimer = setInterval(() => {
    playTone(notes[noteIdx % notes.length]);
    noteIdx += 1;
  }, 880);
}

function stopSynth() {
  clearInterval(musicTimer);
  musicTimer = null;
}

function fadeInAudio(targetVol = 0.78, durationMs = 2400) {
  if (!bgAudio) return;
  bgAudio.volume = 0;
  const steps = 24;
  const stepMs = durationMs / steps;
  let current = 0;
  const iv = setInterval(() => {
    current += 1;
    bgAudio.volume = Math.min(targetVol, (current / steps) * targetVol);
    if (current >= steps) clearInterval(iv);
  }, stepMs);
}

function startMusicWithFade() {
  if (isPlaying) return;
  isPlaying = true;
  musicBtn.classList.add("is-playing");
  musicBtn.setAttribute("aria-pressed", "true");
  musicTxt.textContent = "قطع آهنگ";

  if (bgAudio && bgAudio.play) {
    bgAudio.play().then(() => {
      useSynth = false;
      fadeInAudio(0.8, 2200);
    }).catch(() => {
      startSynth();
    });
  } else {
    startSynth();
  }
}

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    if (bgAudio && !useSynth) bgAudio.pause();
    stopSynth();
    isPlaying = false;
    musicBtn.classList.remove("is-playing");
    musicBtn.setAttribute("aria-pressed", "false");
    musicTxt.textContent = "پخش آهنگ";
  } else {
    startMusicWithFade();
  }
});
