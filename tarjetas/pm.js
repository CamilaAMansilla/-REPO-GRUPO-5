// archivo del pm, edita tus datos aca sin tocar el resto
window.TARJETAS.push({
  nombre: "Alejo Martínez",
  rol: "PM · Coordinación & Desarrollo",
  descripcion: "Apasionado por el desarrollo web, el 3D y cuidar cada detalle. Como PM del Grupo 5, mantengo develop al día y ayudo a que cada PR llegue sano y salvo.",
  avatar: "🦖",
  esPM: true,
  clase: "integrante--alejo"
});

(function initAlejoCard() {
  if (typeof document === "undefined") return;

  const STYLE_ID = "alejo-card-styles";
  const PIXEL = 2;
  const LOGICAL_W = 260;
  const LOGICAL_H = 74;
  const GROUND_Y = 60;
  const DINO_X = 24;
  const DINO_W = 24;
  const DINO_H = 26;
  const DINO_GROUND_Y = GROUND_Y - DINO_H;
  const GRAVITY = 820;
  const JUMP_VELOCITY = -228;
  const JUMP_HALF_TIME = Math.abs(JUMP_VELOCITY) / GRAVITY;

  const DINO_BODY = [
    "      111111",
    "     1121111",
    "     1111111",
    "     11111  ",
    "     1111111",
    "    11333   ",
    "1  1111111  ",
    "1 111111 1  ",
    "11111111    ",
    " 111111     "
  ];

  const DINO_LEGS = {
    idle: [
      "  11  11    ",
      "  11  11    ",
      "   1   1    "
    ],
    runA: [
      "  11  11    ",
      "  11   11   ",
      "  111       "
    ],
    runB: [
      "  11  11    ",
      "   11 11    ",
      "      111   "
    ]
  };

  const CACTUS_VARIANTS = [
    {
      w: 12,
      h: 18,
      rows: [
        "  11  ",
        "1 11  ",
        "1 12 1",
        "1112 1",
        "  1111",
        "  12  ",
        "  11  ",
        "  11  ",
        "  11  "
      ]
    },
    {
      w: 12,
      h: 22,
      rows: [
        "  11  ",
        "  12 1",
        "1 11 1",
        "1 1211",
        "1111  ",
        "  12  ",
        "  11  ",
        "  11  ",
        "  11  ",
        "  11  ",
        "  11  "
      ]
    },
    {
      w: 20,
      h: 18,
      rows: [
        " 11    11 ",
        " 12 1  11 ",
        "111 1 1121",
        "1 111 1111",
        " 11    12 ",
        " 12    11 ",
        " 11    11 ",
        " 11    11 ",
        " 11    11 "
      ]
    }
  ];

  const CLOUD_SPRITE = [
    "   1111     ",
    " 11111111   ",
    "111111111111"
  ];

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .integrante--alejo {
        position: relative;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: linear-gradient(160deg, #0d152b 0%, #162244 58%, #101933 100%);
        border: 1px solid rgba(125, 211, 252, 0.16);
        border-top: 4px solid #fd7202;
        border-radius: 16px;
        box-shadow: 0 12px 28px rgba(14, 38, 86, 0.22);
        transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                    box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                    border-color 0.28s ease;
      }

      .integrante--alejo:hover {
        transform: translateY(-4px);
        border-color: rgba(251, 146, 60, 0.45);
        box-shadow: 0 18px 36px rgba(14, 38, 86, 0.32);
      }

      .integrante--alejo ::selection {
        background: rgba(253, 114, 2, 0.32);
        color: #ffffff;
      }

      .integrante--alejo .avatar {
        width: 38px;
        height: 38px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        background: rgba(253, 114, 2, 0.14);
        border: 1px solid rgba(253, 114, 2, 0.32);
        color: #fd9b46;
        margin-bottom: 10px;
        flex-shrink: 0;
      }

      .integrante--alejo h3 {
        color: #f8fafc;
        letter-spacing: -0.02em;
      }

      .integrante--alejo .rol {
        color: #fb923c;
      }

      .integrante--alejo p {
        color: #cbd5e1;
        margin-bottom: 14px;
      }

      .alejo-runner {
        margin-top: auto;
        border-radius: 10px;
        overflow: hidden;
        background: #070d1c;
        border: 1px solid rgba(125, 211, 252, 0.18);
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: border-color 0.2s ease;
      }

      .alejo-runner:hover {
        border-color: rgba(251, 146, 60, 0.52);
      }

      .alejo-runner:focus-visible {
        outline: 2px solid #fb923c;
        outline-offset: 2px;
      }

      .alejo-runner canvas {
        display: block;
        width: 100%;
        height: 74px;
        image-rendering: pixelated;
        image-rendering: crisp-edges;
      }

      .alejo-runner__meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 10px;
        background: rgba(15, 23, 42, 0.88);
        border-top: 1px solid rgba(125, 211, 252, 0.12);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.04em;
        color: #94a3b8;
      }

      @media (prefers-reduced-motion: reduce) {
        .integrante--alejo {
          transition: none;
        }
        .integrante--alejo:hover {
          transform: none;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function createPmIcon() {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "22");
    svg.setAttribute("height", "22");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const paths = [
      "M6 3v12",
      "M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
      "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
      "M18 9a9 9 0 0 1-9 9"
    ];

    paths.forEach((d) => {
      const p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });

    return svg;
  }

  function drawSprite(ctx, rows, x, y, palette) {
    const ox = Math.round(x);
    const oy = Math.round(y);
    for (let r = 0; r < rows.length; r++) {
      const line = rows[r];
      for (let c = 0; c < line.length; c++) {
        const ch = line[c];
        if (ch === " ") continue;
        const color = palette[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(ox + c * PIXEL, oy + r * PIXEL, PIXEL, PIXEL);
      }
    }
  }

  function formatScore(value) {
    return String(Math.min(99999, Math.floor(value))).padStart(5, "0");
  }

  function mountRunner(card) {
    if (!card || card.querySelector(".alejo-runner")) return;

    const avatarEl = card.querySelector(".avatar");
    if (avatarEl) {
      avatarEl.textContent = "";
      avatarEl.appendChild(createPmIcon());
    }

    const runner = document.createElement("div");
    runner.className = "alejo-runner";
    runner.setAttribute("role", "button");
    runner.setAttribute("tabindex", "0");
    runner.setAttribute(
      "aria-label",
      "Animación automática estilo dinosaurio de Chrome; hacé clic o presioná Espacio para hacerlo saltar"
    );

    const canvas = document.createElement("canvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;

    const meta = document.createElement("div");
    meta.className = "alejo-runner__meta";
    const leftLabel = document.createElement("span");
    leftLabel.textContent = "DINO · AUTO";
    const rightLabel = document.createElement("span");
    rightLabel.textContent = "CLIC: SALTO";
    meta.append(leftLabel, rightLabel);

    runner.append(canvas, meta);
    card.appendChild(runner);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const state = {
      dinoY: DINO_GROUND_Y,
      dinoVy: 0,
      grounded: true,
      legTimer: 0,
      legToggle: false,
      speed: 120,
      score: 42,
      highScore: 250,
      flashTimer: 0,
      lastMilestone: 0,
      groundOffset: 0,
      spawnCooldown: 0.75,
      variantIndex: 0,
      clouds: [
        { x: 56, y: 14, speed: 18 },
        { x: 182, y: 21, speed: 14 }
      ],
      stars: [
        { x: 34, y: 10, phase: 0.2 },
        { x: 96, y: 17, phase: 1.9 },
        { x: 146, y: 9, phase: 3.4 },
        { x: 210, y: 13, phase: 4.8 }
      ],
      pebbles: [18, 46, 82, 114, 152, 194, 228, 254],
      obstacles: [{ x: 178, variant: CACTUS_VARIANTS[0] }],
      particles: []
    };

    function spawnDust(x, y, count, color) {
      for (let i = 0; i < count; i++) {
        state.particles.push({
          x: x + (Math.random() * 8 - 4),
          y: y - Math.random() * 4,
          vx: -30 - Math.random() * 45,
          vy: -25 - Math.random() * 45,
          life: 0.28 + Math.random() * 0.14,
          maxLife: 0.42,
          color
        });
      }
    }

    function triggerJump(extraSparkle) {
      if (!state.grounded) return;
      state.dinoVy = JUMP_VELOCITY;
      state.grounded = false;
      spawnDust(DINO_X + 8, GROUND_Y, extraSparkle ? 6 : 4, extraSparkle ? "#fb923c" : "#7dd3fc");
    }

    function renderFrame(timeSec) {
      const twilightPhase = Math.floor(state.score / 300) % 2 === 1;
      ctx.fillStyle = twilightPhase ? "#0b132b" : "#070d1c";
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Stars
      for (let i = 0; i < state.stars.length; i++) {
        const star = state.stars[i];
        const alpha = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(timeSec * 2 + star.phase));
        ctx.fillStyle = `rgba(148, 163, 184, ${alpha.toFixed(2)})`;
        ctx.fillRect(Math.round(star.x), Math.round(star.y), 2, 2);
      }

      // Clouds
      for (let i = 0; i < state.clouds.length; i++) {
        const cloud = state.clouds[i];
        drawSprite(ctx, CLOUD_SPRITE, cloud.x, cloud.y, { "1": "#1e3157" });
      }

      // Ground line & pebbles
      ctx.fillStyle = "#334155";
      ctx.fillRect(0, GROUND_Y, LOGICAL_W, 2);

      ctx.fillStyle = "#475569";
      for (let i = 0; i < state.pebbles.length; i++) {
        const px = Math.round(state.pebbles[i]);
        ctx.fillRect(px, GROUND_Y + 4, 4, 2);
        ctx.fillRect((px + 12) % LOGICAL_W, GROUND_Y + 7, 2, 2);
      }

      // Obstacles (pixel cacti)
      for (let i = 0; i < state.obstacles.length; i++) {
        const obs = state.obstacles[i];
        drawSprite(ctx, obs.variant.rows, obs.x, GROUND_Y - obs.variant.h, {
          "1": "#34d399",
          "2": "#10b981"
        });
      }

      // Dust particles
      for (let i = 0; i < state.particles.length; i++) {
        const pt = state.particles[i];
        const alpha = Math.max(0, pt.life / pt.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 2, 2);
      }
      ctx.globalAlpha = 1;

      // Dino sprite
      const legs = !state.grounded
        ? DINO_LEGS.idle
        : state.legToggle
          ? DINO_LEGS.runA
          : DINO_LEGS.runB;
      const dinoRows = DINO_BODY.concat(legs);
      drawSprite(ctx, dinoRows, DINO_X, state.dinoY, {
        "1": "#f8fafc",
        "2": "#070d1c",
        "3": "#fd7202"
      });

      // Top-right score readout
      ctx.font = "bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#64748b";
      ctx.fillText(`HI ${formatScore(state.highScore)}`, LOGICAL_W - 44, 6);

      ctx.fillStyle = state.flashTimer > 0 ? "#fb923c" : "#cbd5e1";
      ctx.fillText(formatScore(state.score), LOGICAL_W - 8, 6);
    }

    if (prefersReducedMotion) {
      state.dinoY = DINO_GROUND_Y - 14;
      state.grounded = false;
      state.score = 120;
      state.obstacles = [{ x: 118, variant: CACTUS_VARIANTS[0] }];
      renderFrame(0);
      runner.addEventListener("click", () => {
        state.score += 10;
        if (state.score > state.highScore) state.highScore = state.score;
        renderFrame(0);
      });
      return;
    }

    let rafId = 0;
    let lastTs = 0;
    let isVisible = true;

    function update(dt) {
      state.speed = Math.min(145, 120 + state.score * 0.025);
      state.score += dt * 14;
      if (state.score > state.highScore) {
        state.highScore = state.score;
      }

      const milestone = Math.floor(state.score / 100);
      if (milestone > state.lastMilestone) {
        state.lastMilestone = milestone;
        state.flashTimer = 0.45;
      }
      if (state.flashTimer > 0) {
        state.flashTimer = Math.max(0, state.flashTimer - dt);
      }

      // Autonomous AI jump: align jump apex with the center of the approaching cactus
      const dinoCenterX = DINO_X + 11;
      for (let i = 0; i < state.obstacles.length; i++) {
        const obs = state.obstacles[i];
        const idealTriggerX = dinoCenterX + state.speed * JUMP_HALF_TIME - obs.variant.w / 2;
        if (obs.x <= idealTriggerX && obs.x + obs.variant.w > DINO_X + 6) {
          triggerJump(false);
          break;
        }
      }

      // Dino vertical physics
      if (!state.grounded) {
        state.dinoVy += GRAVITY * dt;
        state.dinoY += state.dinoVy * dt;
        if (state.dinoY >= DINO_GROUND_Y) {
          state.dinoY = DINO_GROUND_Y;
          state.dinoVy = 0;
          state.grounded = true;
          spawnDust(DINO_X + 6, GROUND_Y, 3, "#94a3b8");
        }
      } else {
        state.legTimer += dt;
        if (state.legTimer >= 0.11) {
          state.legTimer = 0;
          state.legToggle = !state.legToggle;
        }
      }

      // Scroll clouds
      for (let i = 0; i < state.clouds.length; i++) {
        const cloud = state.clouds[i];
        cloud.x -= cloud.speed * dt;
        if (cloud.x < -30) {
          cloud.x = LOGICAL_W + 12 + (i * 22);
          cloud.y = 10 + ((i * 7) % 14);
        }
      }

      // Scroll pebbles
      for (let i = 0; i < state.pebbles.length; i++) {
        state.pebbles[i] -= state.speed * dt;
        if (state.pebbles[i] < -8) {
          state.pebbles[i] = LOGICAL_W + (i % 3) * 6;
        }
      }

      // Move & spawn obstacles
      for (let i = state.obstacles.length - 1; i >= 0; i--) {
        state.obstacles[i].x -= state.speed * dt;
        if (state.obstacles[i].x + state.obstacles[i].variant.w < -6) {
          state.obstacles.splice(i, 1);
        }
      }

      state.spawnCooldown -= dt;
      if (state.spawnCooldown <= 0) {
        const lastObs = state.obstacles[state.obstacles.length - 1];
        if (!lastObs || LOGICAL_W - lastObs.x > 118) {
          const variant = CACTUS_VARIANTS[state.variantIndex % CACTUS_VARIANTS.length];
          state.variantIndex += 1;
          state.obstacles.push({ x: LOGICAL_W + 10, variant });
          state.spawnCooldown = 1.15 + Math.random() * 0.65;
        }
      }

      // Update particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          state.particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 260 * dt;
      }
    }

    function loop(ts) {
      if (!isVisible || document.hidden) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      update(dt);
      renderFrame(ts / 1000);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId && isVisible && !document.hidden) {
        lastTs = 0;
        rafId = requestAnimationFrame(loop);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    runner.addEventListener("click", () => {
      triggerJump(true);
    });

    runner.addEventListener("keydown", (event) => {
      if (event.code === "Space" || event.code === "Enter") {
        event.preventDefault();
        triggerJump(true);
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    if (typeof IntersectionObserver === "function") {
      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      observer.observe(card);
    }

    renderFrame(0);
    startLoop();
  }

  function bootstrap() {
    injectStyles();
    const card = document.querySelector(".integrante--alejo");
    if (card) {
      mountRunner(card);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
