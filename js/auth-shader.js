/* ==========================================================================
   NexusOST Auth Background — painterly-landscape (tasteskill 2.5)
   Soft, defocused landscape painted in broad dabs: sky, hazy far hills,
   middle ridge, and a near hill whose crest catches the light.
   Standalone WebGL1 implementation (works on both file:// and http://).
   Zero violet/lavender; derives all tones in OKLab from the page palette.
   ========================================================================== */
(function () {
  const canvas = document.getElementById("authPainterlyCanvas");
  const grainEl = document.querySelector(".auth-painterly-grain");
  if (!canvas) return;

  const gl =
    canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    }) || canvas.getContext("experimental-webgl");

  if (!gl) return;

  /* ------------------------------------------------------------------ OKLab colour math */
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const toLin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  const toGam = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);

  function hexToRgb(hex) {
    let h = String(hex).trim().replace(/^#/, "");
    if (h.length === 3 || h.length === 4) {
      h = h
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const n = parseInt(h.slice(0, 6), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function rgbToHex(c) {
    return (
      "#" +
      c
        .slice(0, 3)
        .map((v) =>
          Math.round(clamp(v, 0, 1) * 255)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")
    );
  }

  function rgbToLab(rgb) {
    const r = toLin(rgb[0]);
    const g = toLin(rgb[1]);
    const b = toLin(rgb[2]);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  }

  function labToLinear(L, a, b) {
    const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
  }

  function inGamut(lin) {
    return lin[0] >= -1e-4 && lin[0] <= 1 + 1e-4 && lin[1] >= -1e-4 && lin[1] <= 1 + 1e-4 && lin[2] >= -1e-4 && lin[2] <= 1 + 1e-4;
  }

  function labToRgb(v) {
    let lin = labToLinear(v[0], v[1], v[2]);
    if (!inGamut(lin)) {
      const L = clamp(v[0], 0, 1);
      const a = v[1];
      const b = v[2];
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 18; i++) {
        const k = (lo + hi) * 0.5;
        if (inGamut(labToLinear(L, a * k, b * k))) lo = k;
        else hi = k;
      }
      lin = labToLinear(L, a * lo, b * lo);
    }
    return [toGam(clamp(lin[0], 0, 1)), toGam(clamp(lin[1], 0, 1)), toGam(clamp(lin[2], 0, 1))];
  }

  const lab = (hex) => rgbToLab(hexToRgb(hex));
  const fromLab = (v) => rgbToHex(labToRgb(v));
  const lch = (hex) => {
    const [L, a, b] = lab(hex);
    return [L, Math.hypot(a, b), ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360];
  };
  const fromLch = ([L, C, h]) => {
    const r = (h * Math.PI) / 180;
    return fromLab([L, C * Math.cos(r), C * Math.sin(r)]);
  };

  const color = {
    lab,
    mix(a, b, t) {
      const A = lab(a);
      const B = lab(b);
      return fromLab([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
    },
    lighten(c, d) {
      const [L, a, b] = lab(c);
      return fromLab([clamp(L + d, 0, 1), a, b]);
    },
    saturate(c, k) {
      const [L, C, h] = lch(c);
      return fromLch([L, C * k, h]);
    },
    withLightness(c, L) {
      const [, C, h] = lch(c);
      return fromLch([clamp(L, 0, 1), C, h]);
    },
  };

  const L = (c) => lab(c)[0];
  const at = (c, l) => color.withLightness(c, Math.min(0.98, Math.max(0.04, l)));
  const sat = (c, k) => color.saturate(c, k);

  /* ------------------------------------------------------------------ palettes (mono espresso + multi blue, light & dark) */
  const PALETTES = {
    mono: {
      light: {
        bg: "#f7f5f3",
        ink: "#1f1715",
        muted: "#635652",
        accent: "#4d201d",
      },
      dark: {
        bg: "#121110",
        ink: "#f5f1ec",
        muted: "#a89f96",
        accent: "#d4b08a",
      },
    },
    multi: {
      light: {
        bg: "#f5f7fc",
        ink: "#1e293b",
        muted: "#64748b",
        accent: "#3b6fd8",
      },
      dark: {
        bg: "#121214",
        ink: "#f4f4f5",
        muted: "#94a3b8",
        accent: "#4f83d1",
      },
    },
  };

  function computeTones(P, kind) {
    const { bg, ink, muted, accent } = P;
    const Lb = L(bg);
    if (kind === "dark") {
      // Dusk: deep slate sky lightening only near the horizon, layered hills with a lit crest
      return {
        skyTop: color.mix(bg, accent, 0.05),
        skyMid: sat(color.mix(bg, accent, 0.18), 0.9),
        skyLow: sat(at(color.mix(accent, ink, 0.28), Math.max(0.68, Lb + 0.44)), 0.78),
        glow: at(color.mix(ink, accent, 0.32), Math.max(0.8, Lb + 0.54)),
        far: sat(at(color.mix(accent, muted, 0.55), Lb + 0.28), 0.48),
        mid: sat(at(color.mix(muted, accent, 0.3), Lb + 0.14), 0.45),
        nearLit: sat(at(color.mix(accent, muted, 0.35), Lb + 0.24), 0.58),
        near: sat(at(color.mix(bg, muted, 0.4), Lb + 0.07), 0.58),
        deep: at(bg, Lb + 0.01),
        ground: bg,
        cap: Lb + 0.08,
        capDir: -1,
      };
    }

    // Light: airy pale day sky, hazy glacial far hills, soft steel-blue near hill with lit crest
    const cool = sat(color.mix(bg, ink, 0.12), 0.25);
    const Ls = Math.min(0.97, Lb + 0.04);
    const Llit = Math.min(Ls - 0.25, Math.max(0.56, L(accent) + 0.14));
    return {
      skyTop: at(cool, Lb - 0.07),
      skyMid: sat(color.lighten(bg, 0.01), 0.32),
      skyLow: sat(at(bg, Ls), 0.48),
      glow: at(bg, Math.min(0.99, Lb + 0.08)),
      far: sat(at(color.mix(bg, accent, 0.26), Ls - 0.1), 0.48),
      mid: sat(at(color.mix(bg, accent, 0.52), Ls - 0.19), 0.68),
      nearLit: sat(at(color.mix(accent, bg, 0.34), Llit), 1.15),
      near: sat(at(accent, Llit - 0.13), 0.92),
      deep: sat(at(accent, Llit - 0.23), 0.85),
      ground: bg,
      cap: Lb - 0.02,
      capDir: 1,
    };
  }

  const TONE_KEYS = [
    "skyTop",
    "skyMid",
    "skyLow",
    "glow",
    "far",
    "mid",
    "nearLit",
    "near",
    "deep",
    "ground",
  ];

  function toLabToneSet(t) {
    const out = { cap: t.cap, capDir: t.capDir };
    for (const k of TONE_KEYS) out[k] = lab(t[k]);
    return out;
  }

  const isMultiPalette = () =>
    document.documentElement.getAttribute("data-palette") === "multi";

  const toneSets = {
    mono: {
      light: toLabToneSet(computeTones(PALETTES.mono.light, "light")),
      dark: toLabToneSet(computeTones(PALETTES.mono.dark, "dark")),
    },
    multi: {
      light: toLabToneSet(computeTones(PALETTES.multi.light, "light")),
      dark: toLabToneSet(computeTones(PALETTES.multi.dark, "dark")),
    },
  };

  let lightSet = isMultiPalette() ? toneSets.multi.light : toneSets.mono.light;
  let darkSet = isMultiPalette() ? toneSets.multi.dark : toneSets.mono.dark;

  /* ------------------------------------------------------------------ shaders */
  const vertexSource = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fragmentSource = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif

    uniform float u_time;
    uniform vec2 u_res;
    uniform float u_seed;
    uniform float u_dir;
    uniform vec2 u_sun;
    uniform vec2 u_mouse;

    uniform float u_horizon;
    uniform float u_slope;
    uniform float u_hillY;
    uniform float u_blur;
    uniform float u_brush;
    uniform float u_drift;
    uniform float u_calm;
    uniform float u_calmX;
    uniform float u_calmY;

    uniform float u_cap;
    uniform float u_capDir;

    uniform vec3 u_skyTop;
    uniform vec3 u_skyMid;
    uniform vec3 u_skyLow;
    uniform vec3 u_glow;
    uniform vec3 u_far;
    uniform vec3 u_mid;
    uniform vec3 u_nearLit;
    uniform vec3 u_near;
    uniform vec3 u_deep;
    uniform vec3 u_ground;

    const float FX_TAU = 6.28318530718;

    float fx_hash(vec2 p) {
      p = mod(floor(p), 1024.0);
      vec3 q = fract(vec3(p.x, p.y, p.x + p.y) * vec3(0.1031, 0.11369, 0.13787) + fract(u_seed * 0.00731));
      q += dot(q, q.yzx + 31.32);
      return fract((q.x + q.y) * q.z);
    }

    vec2 fx_grad(vec2 i) {
      float a = fx_hash(i) * FX_TAU;
      return vec2(cos(a), sin(a));
    }

    float fx_noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
      float a = dot(fx_grad(i), f);
      float b = dot(fx_grad(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
      float c = dot(fx_grad(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
      float d = dot(fx_grad(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fx_fbm(vec2 p) {
      float s = fx_noise(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p + 11.3;
      s += 0.5 * fx_noise(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.7;
      s += 0.25 * fx_noise(p);
      return s / 1.2;
    }

    float fx_ign(vec2 px) {
      return fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715))));
    }

    vec3 fx_srgb(vec3 c) {
      c = clamp(c, 0.0, 1.0);
      return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    }

    vec3 fx_rgb(vec3 lab) {
      vec3 lms = vec3(
        lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z,
        lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z,
        lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z
      );
      lms = lms * lms * lms;
      vec3 c = vec3(
        dot(lms, vec3(4.0767416621, -3.3077115913, 0.2309699292)),
        dot(lms, vec3(-1.2684380046, 2.6097574011, -0.3413193965)),
        dot(lms, vec3(-0.0041960863, -0.7034186147, 1.7076147010))
      );
      return fx_srgb(c);
    }

    vec3 fx_dither(vec3 c) {
      float n = fx_hash(gl_FragCoord.xy + vec2(3.0, 7.0)) + fx_ign(gl_FragCoord.xy) - 1.0;
      return c + n / 255.0;
    }

    vec2 fx_uv() {
      return vec2(gl_FragCoord.x / u_res.x, 1.0 - gl_FragCoord.y / u_res.y);
    }

    // Soft plateaus joined by soft edges so noise reads as separate painted dabs
    float dabs(float n, float k, float soft) {
      float q = n * k;
      return (floor(q) + smoothstep(0.5 - soft, 0.5 + soft, fract(q))) / k;
    }

    // Brush dabs along direction d: long in d, narrow across it
    float strokes(vec2 p, vec2 d, float len, float wid, vec2 off, float soft) {
      vec2 r = vec2(dot(p, d), dot(p, vec2(-d.y, d.x))) + off;
      float n = fx_noise(vec2(r.x * len, r.y * wid)) + 0.5 * fx_noise(vec2(r.x * len * 2.3, r.y * wid * 2.2) + 5.3);
      return dabs(n, 2.5, soft);
    }

    void main() {
      vec2 uv = fx_uv();
      float asp = u_res.x / max(u_res.y, 1.0);
      vec2 m = (u_mouse - 0.5) * 0.08;
      vec2 p = vec2((uv.x - 0.5) * asp, uv.y);
      float t = u_time * u_drift + u_seed * 0.0137;
      vec2 so = vec2(u_seed * 0.0213, u_seed * 0.0119);
      float bl = 0.25 + 0.75 * u_blur;
      float soft = 0.1 + 0.32 * u_blur;
      float hz = u_horizon + m.y * 0.06;

      // Quiet mist patch behind the centered login card
      vec2 cd = (uv - vec2(u_calmX, u_calmY)) * vec2(asp * 0.45, 1.0);
      float cr = (0.2 + 0.32 * u_calm) * (1.0 + 0.4 * fx_fbm(p * vec2(1.4, 4.5) + so + vec2(t, 0.0)));
      float calm = (1.0 - smoothstep(cr * 0.45, cr, length(cd))) * min(1.0, u_calm * 2.5);
      float bk = u_brush * (1.0 - 0.82 * calm);

      // Sky: deep at the top, lighter toward the horizon, broad sunlit glow on the open side
      float sy = clamp(uv.y / max(hz, 0.05), 0.0, 1.0);
      vec3 col = mix(u_skyTop, u_skyMid, smoothstep(0.0, 0.75, sy));
      col = mix(col, u_skyLow, pow(smoothstep(0.3, 1.0, sy), 1.5));
      vec2 sun = u_sun + vec2(0.18 * sin(t * 2.1) + m.x * 1.4, m.y * 0.4);
      vec2 ds = (p - sun) * vec2(0.45, 1.0);
      float glow = exp(-dot(ds, ds) * 5.0);
      col = mix(col, u_glow, glow * 0.65);

      // Sky dabs: long, nearly horizontal painterly strokes
      float sk = strokes(p + vec2(m.x * 0.3, 0.0), normalize(vec2(1.0, 0.1 * sin(p.x * 1.3 + so.x))), 1.2, 7.5, so + vec2(t * 0.5, 0.0), soft);
      col = mix(col, u_glow, clamp(sk, 0.0, 1.0) * 0.22 * bk * (0.3 + 0.7 * sy));
      col.x -= clamp(-sk, 0.0, 1.0) * 0.035 * bk;

      // Far hills: hazy horizon band
      vec2 pFar = p + vec2(m.x * 0.22, m.y * 0.05);
      float farY = hz + 0.035 * fx_fbm(vec2(pFar.x * 1.8 + 3.1, 1.7) + so) + 0.01 * fx_noise(vec2(pFar.x * 7.0, 4.0) + so);
      float wf = 0.003 + 0.01 * bl;
      vec3 farCol = mix(u_far, u_skyLow, 0.3 * glow);
      col = mix(col, farCol, smoothstep(farY - wf, farY + wf, uv.y));

      // Middle ridge: subtle counter-parallax layer
      vec2 pMid = p + vec2(m.x * 0.45, m.y * 0.12);
      float hm = hz + 0.075 + u_dir * 0.1 * pMid.x + 0.035 * fx_fbm(vec2(pMid.x * 1.4 + 9.1, 2.3) + so);
      float wm = 0.005 + 0.025 * bl;
      vec3 midCol = mix(u_mid, u_near, smoothstep(hm, hm + 0.35, uv.y) * 0.5);
      float ms = strokes(pMid, normalize(vec2(1.0, u_dir * 0.1)), 2.2, 15.0, so + 3.0 + vec2(t * 0.14, 0.0), soft);
      midCol = mix(midCol, u_far, clamp(ms, 0.0, 1.0) * 0.35 * bk);
      col = mix(col, midCol, smoothstep(hm - wm, hm + wm, uv.y));

      // Near hill: defocused foreground slope whose crest catches the horizon light
      vec2 pNear = p + vec2(m.x * 0.85, m.y * 0.22);
      float ta = tan(radians(u_slope));
      float hy = hz + u_hillY - u_dir * ta * pNear.x + 0.065 * fx_fbm(vec2(pNear.x * 1.1 + 7.3, 4.2) + so);
      float wn = 0.008 + 0.05 * bl;
      float near = smoothstep(hy - wn, hy + wn * 0.6, uv.y);
      float into = clamp((uv.y - hy) / 0.45, 0.0, 1.0);
      float sx = (pNear.x - sun.x) * 0.6;
      float lit = 0.6 + 0.4 * exp(-sx * sx);
      vec3 nearCol = mix(u_nearLit, u_near, smoothstep(0.0, 0.5, into / lit));
      nearCol = mix(nearCol, u_deep, smoothstep(0.4, 1.0, into));
      vec2 dv = normalize(vec2(1.0, -u_dir * ta));
      float b = 0.7 * strokes(pNear, dv, 2.4, 15.0, so + 7.0 + vec2(t * 0.18, 0.0), soft)
              + 0.45 * strokes(pNear, normalize(dv + vec2(0.0, 0.3 * u_dir)), 5.0, 28.0, so + 11.0, soft);
      nearCol = mix(nearCol, u_nearLit, clamp(b, 0.0, 1.0) * 0.6 * bk * (1.0 - 0.6 * into));
      nearCol = mix(nearCol, u_deep, clamp(-b, 0.0, 1.0) * 0.5 * bk);
      col = mix(col, nearCol, near);

      // Soft lens falloff toward lower corners
      vec2 v = (uv - vec2(0.5, 0.42)) * vec2(1.0, 1.2);
      col.x -= 0.05 * smoothstep(0.4, 1.0, length(v));

      // Blend calm area gently toward the page ground
      float held = u_capDir > 0.0 ? max(col.x, u_cap) : min(col.x, u_cap);
      float lift = abs(held - col.x);
      col.x = mix(col.x, held, calm);
      col.yz = mix(col.yz, u_ground.yz, calm * min(0.85, 0.45 + 2.5 * lift));

      gl_FragColor = vec4(fx_dither(fx_rgb(col)), 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vert = compileShader(gl.VERTEX_SHADER, vertexSource);
  const frag = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vert || !frag) return;

  const program = gl.createProgram();
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    return;
  }

  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(program, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const loc = {
    time: gl.getUniformLocation(program, "u_time"),
    res: gl.getUniformLocation(program, "u_res"),
    seed: gl.getUniformLocation(program, "u_seed"),
    dir: gl.getUniformLocation(program, "u_dir"),
    sun: gl.getUniformLocation(program, "u_sun"),
    mouse: gl.getUniformLocation(program, "u_mouse"),
    horizon: gl.getUniformLocation(program, "u_horizon"),
    slope: gl.getUniformLocation(program, "u_slope"),
    hillY: gl.getUniformLocation(program, "u_hillY"),
    blur: gl.getUniformLocation(program, "u_blur"),
    brush: gl.getUniformLocation(program, "u_brush"),
    drift: gl.getUniformLocation(program, "u_drift"),
    calm: gl.getUniformLocation(program, "u_calm"),
    calmX: gl.getUniformLocation(program, "u_calmX"),
    calmY: gl.getUniformLocation(program, "u_calmY"),
    cap: gl.getUniformLocation(program, "u_cap"),
    capDir: gl.getUniformLocation(program, "u_capDir"),
  };
  for (const k of TONE_KEYS) loc[k] = gl.getUniformLocation(program, "u_" + k);

  /* ------------------------------------------------------------------ state & composition */
  const PARAMS = {
    seed: 17,
    dir: 1, // near hill rises toward the right; sunlit sky opens toward upper-left
    horizon: 0.43,
    slope: 12,
    hillY: 0.13,
    blur: 0.58,
    brush: 0.65,
    drift: 0.045,
    calm: 0.34,
    calmX: 0.5,
    calmY: 0.52,
  };

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDarkMode = () => document.documentElement.getAttribute("data-theme") === "dark";

  let targetDark = isDarkMode() ? 1 : 0;
  let currentDark = targetDark;
  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let currentMouseX = 0.5;
  let currentMouseY = 0.5;
  let rafId = null;
  let startTime = performance.now();
  let pausedAt = 0;
  let elapsedOffset = 0;
  let contextLost = false;

  // Render softly at capped resolution (0.75x) like the original defocused painterly-landscape shader
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 0.75);
    const width = Math.max(1, Math.floor(window.innerWidth * dpr));
    const height = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  function lerpTone(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }

  function drawFrame(now) {
    if (contextLost) return;

    currentMouseX += (targetMouseX - currentMouseX) * 0.05;
    currentMouseY += (targetMouseY - currentMouseY) * 0.05;
    currentDark += (targetDark - currentDark) * 0.09;

    const asp = canvas.width / Math.max(canvas.height, 1);
    const sunX = -PARAMS.dir * asp * 0.24;
    const sunY = PARAMS.horizon - 0.09;
    const elapsedSeconds = prefersReducedMotion ? 4.0 : (now - startTime - elapsedOffset) * 0.001;

    gl.uniform1f(loc.time, elapsedSeconds);
    gl.uniform2f(loc.res, canvas.width, canvas.height);
    gl.uniform1f(loc.seed, PARAMS.seed);
    gl.uniform1f(loc.dir, PARAMS.dir);
    gl.uniform2f(loc.sun, sunX, sunY);
    gl.uniform2f(loc.mouse, currentMouseX, currentMouseY);

    gl.uniform1f(loc.horizon, PARAMS.horizon);
    gl.uniform1f(loc.slope, PARAMS.slope);
    gl.uniform1f(loc.hillY, PARAMS.hillY);
    gl.uniform1f(loc.blur, PARAMS.blur);
    gl.uniform1f(loc.brush, PARAMS.brush);
    gl.uniform1f(loc.drift, PARAMS.drift);
    gl.uniform1f(loc.calm, PARAMS.calm);
    gl.uniform1f(loc.calmX, PARAMS.calmX);
    gl.uniform1f(loc.calmY, PARAMS.calmY);

    const k = currentDark;
    gl.uniform1f(loc.cap, lightSet.cap + (darkSet.cap - lightSet.cap) * k);
    gl.uniform1f(loc.capDir, k > 0.5 ? darkSet.capDir : lightSet.capDir);
    for (const key of TONE_KEYS) {
      const c = lerpTone(lightSet[key], darkSet[key], k);
      gl.uniform3f(loc[key], c[0], c[1], c[2]);
    }

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function loop(now) {
    rafId = null;
    drawFrame(now);
    const transitioning =
      Math.abs(targetDark - currentDark) > 0.002 ||
      Math.abs(targetMouseX - currentMouseX) > 0.001 ||
      Math.abs(targetMouseY - currentMouseY) > 0.001;
    if (!document.hidden && (!prefersReducedMotion || transitioning)) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function startLoop() {
    if (rafId === null && !contextLost && !document.hidden) {
      rafId = requestAnimationFrame(loop);
    }
  }

  resize();
  drawFrame(startTime);
  canvas.classList.add("is-ready");
  if (grainEl) grainEl.classList.add("is-ready");
  if (!prefersReducedMotion) startLoop();

  window.addEventListener(
    "resize",
    () => {
      resize();
      if (prefersReducedMotion) drawFrame(performance.now());
      else startLoop();
    },
    { passive: true },
  );

  if (!prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        targetMouseX = event.clientX / Math.max(window.innerWidth, 1);
        targetMouseY = event.clientY / Math.max(window.innerHeight, 1);
        startLoop();
      },
      { passive: true },
    );

    document.addEventListener("pointerleave", () => {
      targetMouseX = 0.5;
      targetMouseY = 0.5;
      startLoop();
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pausedAt = performance.now();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      if (pausedAt > 0) {
        elapsedOffset += performance.now() - pausedAt;
        pausedAt = 0;
      }
      startLoop();
    }
  });

  const themeObserver = new MutationObserver(() => {
    targetDark = isDarkMode() ? 1 : 0;
    const set = isMultiPalette() ? toneSets.multi : toneSets.mono;
    lightSet = set.light;
    darkSet = set.dark;
    if (prefersReducedMotion) {
      currentDark = targetDark;
      drawFrame(performance.now());
    } else {
      startLoop();
    }
  });

  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-palette"],
  });

  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    contextLost = true;
    canvas.classList.remove("is-ready");
    if (grainEl) grainEl.classList.remove("is-ready");
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });
})();
