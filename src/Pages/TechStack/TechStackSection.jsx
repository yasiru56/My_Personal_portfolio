import { useCallback, useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import { rings } from "./techStack";
import "./techStack.css";

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;
const REVEAL_MS = 1100;

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const easeOutCubic = (p) => 1 - (1 - p) ** 3;
const easeOutBack = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2; // overshoots by about 4%

const hexToRgb = (hex) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

// How fast the orbit should turn (1 = full speed)
function speedGoal(s, reduced) {
  if (reduced || s.paused || s.active !== null) return 0; // stopped while a badge is highlighted
  return s.over ? 0.25 : 1; // slower while the mouse is over the orbit
}

// Every badge in one flat list, so the animation loop can walk them in one pass
const ITEMS = rings.flatMap((ring, ringIndex) =>
  ring.skills.map((skill, slot) => ({
    ...skill,
    ring: ring.id,
    ringIndex,
    rgb: hexToRgb(skill.color),
    // Evenly spaced, half a step off the axes so no badge starts right in front of the hub
    angle: ((slot + 0.5) / ring.skills.length) * TAU,
    // The inner ring flies out first, then the outer ring
    delay: ringIndex * 300 + slot * 60,
  }))
);

const createSim = () => ({
  phase: rings.map(() => 0),
  boost: ITEMS.map(() => 0),
  speed: 1,
  dim: 0,
  active: null, // highlighted badge
  hover: null, // badge under the mouse
  pinned: null, // badge tapped on a touch screen
  pointer: "mouse",
  over: false, // mouse is over the orbit
  paused: false, // pause button
  visible: false,
  revealAt: 0,
  kick: null,
});

/**
 * Orbit sizes for the current stage size.
 * The layout name (wide, compact or portrait) comes from the CSS variable --orbit-layout.
 */
function measure(stage) {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const layout = getComputedStyle(stage).getPropertyValue("--orbit-layout").trim() || "wide";
  let inner;
  let outer;
  let tilt = 0;
  let minScale; // size of a badge at the back of the orbit
  let minOpacity; // brightness of a badge at the back of the orbit

  if (layout === "portrait") {
    // Phones: a tall ellipse that uses the height of the screen
    const ry = h / 2 - 50;
    outer = { rx: Math.min(w / 2 - 38, ry * 0.72), ry };
    inner = { rx: outer.rx * 0.5, ry: outer.ry * 0.56 };
    minScale = 0.84;
    minOpacity = 0.58;
  } else if (layout === "compact") {
    const rx = w / 2 - 60;
    outer = { rx, ry: Math.min(rx * 0.78, h / 2 - 58) };
    inner = { rx: outer.rx * 0.55, ry: outer.ry * 0.6 };
    tilt = -5 * DEG;
    minScale = 0.8;
    minOpacity = 0.52;
  } else {
    const rx = Math.min(w / 2 - 95, 470);
    outer = { rx, ry: Math.min(rx * 0.44, h / 2 - 62) };
    inner = { rx: outer.rx * 0.58, ry: outer.ry * 0.62 };
    tilt = -6 * DEG;
    minScale = 0.78;
    minOpacity = 0.45;
  }

  return {
    w,
    h,
    tilt,
    cos: Math.cos(tilt),
    sin: Math.sin(tilt),
    minScale,
    minOpacity,
    // A tall ellipse is seen from the side, so its front is on the right
    depthOnX: layout === "portrait",
    radii: [inner, outer],
  };
}

/** "Technical Skills": skill badges orbiting a "Tech Stack" hub. Edit the skills in techStack.js. */
export default function TechStackSection() {
  const stageRef = useRef(null);
  const itemEls = useRef([]);
  const pathEls = useRef([]);
  const sim = useRef(null);
  if (sim.current === null) sim.current = createSim();

  const [active, setActive] = useState(null);
  const [paused, setPaused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // The highlighted badge: the one under the mouse, or the one tapped on a touch screen
  const syncActive = useCallback(() => {
    const s = sim.current;
    const next = s.hover ?? s.pinned;
    if (next === s.active) return;
    s.active = next;
    setActive(next);
    s.kick?.();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const items = itemEls.current;
    const paths = pathEls.current;
    const s = sim.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let geo;
    let raf = 0;
    let running = false;
    let last = 0;

    const layout = () => {
      geo = measure(stage);
      const cx = geo.w / 2;
      const cy = geo.h / 2;
      paths.forEach((path, r) => {
        if (!path) return;
        path.setAttribute("cx", cx);
        path.setAttribute("cy", cy);
        path.setAttribute("rx", Math.max(0, geo.radii[r].rx));
        path.setAttribute("ry", Math.max(0, geo.radii[r].ry));
        path.setAttribute("transform", `rotate(${geo.tilt / DEG} ${cx} ${cy})`);
      });
    };

    const frame = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const ease = (rate) => 1 - Math.exp(-rate * dt);

      const targetSpeed = speedGoal(s, reduced);
      let rate = 2.5; // start again gently
      if (targetSpeed < s.speed) rate = s.active === null ? 4 : 9; // a hovered badge stops quickly, so it stays under the cursor
      s.speed += (targetSpeed - s.speed) * ease(rate);
      if (Math.abs(targetSpeed - s.speed) < 0.001) s.speed = targetSpeed;
      rings.forEach((ring, r) => {
        s.phase[r] += (ring.direction * s.speed * dt * TAU) / ring.secondsPerTurn;
      });

      const targetDim = s.active !== null ? 1 : 0;
      s.dim += (targetDim - s.dim) * ease(8);
      let settled = targetSpeed === 0 && s.speed === 0 && Math.abs(targetDim - s.dim) < 0.002;

      let elapsed = -Infinity; // badges wait in the hub until the section scrolls into view
      if (reduced) elapsed = Infinity;
      else if (s.revealAt) elapsed = now - s.revealAt;

      ITEMS.forEach((item, i) => {
        const el = items[i];
        if (!el) return;
        const isActive = s.active === i;
        const targetBoost = isActive ? 1 : 0;
        s.boost[i] += (targetBoost - s.boost[i]) * ease(10);
        const boost = s.boost[i];
        if (Math.abs(targetBoost - boost) > 0.002) settled = false;

        const p = clamp01((elapsed - item.delay) / REVEAL_MS);
        if (p < 1) settled = false;
        const grow = easeOutCubic(p);

        // Point on the ellipse. The first time, the badge spirals out from the hub.
        const { direction } = rings[item.ringIndex];
        const theta = item.angle + s.phase[item.ringIndex] - (1 - grow) * 1.2 * direction;
        const { rx, ry } = geo.radii[item.ringIndex];
        const reach = easeOutBack(p);
        const ex = Math.cos(theta) * rx * reach;
        const ey = Math.sin(theta) * ry * reach;
        const x = ex * geo.cos - ey * geo.sin;
        const y = ex * geo.sin + ey * geo.cos;

        // Depth: 0 at the back of the orbit, 1 at the front
        const depth = ((geo.depthOnX ? Math.cos(theta) : Math.sin(theta)) + 1) / 2;
        const scale = (geo.minScale + (1 - geo.minScale) * depth) * (1 + 0.14 * boost) * (0.4 + 0.6 * grow);
        let opacity = geo.minOpacity + (1 - geo.minOpacity) * depth;
        opacity += (1 - opacity) * boost;
        if (!isActive) opacity *= 1 - 0.55 * s.dim;
        opacity *= clamp01(p * 2.5);

        // Only translate and scale, never rotate, so the names stay upright
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(Math.round(scale * 250) / 250).toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        // The back half passes behind the hub (z-index 50), the front half in front of it
        let z = Math.round(depth * 40) + (depth < 0.5 ? 1 : 60);
        if (isActive) z = 300;
        el.style.zIndex = z;
      });

      if (settled || !s.visible) {
        running = false;
        last = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (running || !s.visible) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    s.kick = kick;

    // Animate only while the section is on screen; fly the badges out the first time it is
    const io = new IntersectionObserver(
      ([entry]) => {
        s.visible = entry.isIntersecting;
        if (!s.revealAt && entry.intersectionRatio >= 0.3) {
          s.revealAt = performance.now();
          setRevealed(true);
        }
        kick();
      },
      { threshold: [0, 0.3] }
    );
    const ro = new ResizeObserver(() => {
      layout();
      kick();
    });

    // Touch screens: a tap highlights a badge until the next tap (on it again, or anywhere else).
    // A mouse highlights by hovering instead, so its clicks are ignored here.
    const onPointerDown = (event) => {
      s.pointer = event.pointerType;
    };
    const onTap = (event) => {
      if (s.pointer === "mouse") return;
      const badge = event.target.closest?.(".orbit__badge");
      const index = badge ? Number(badge.dataset.index) : null;
      const next = index !== null && index !== s.pinned ? index : null;
      if (next === s.pinned) return;
      s.pinned = next;
      syncActive();
    };

    layout();
    io.observe(stage);
    ro.observe(stage);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onTap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onTap);
      s.kick = null;
    };
  }, [syncActive]);

  const isMouse = (event) => event.pointerType === "mouse";

  const onStageEnter = (event) => {
    if (!isMouse(event)) return;
    sim.current.over = true;
    sim.current.kick?.();
  };

  const onStageLeave = (event) => {
    if (!isMouse(event)) return;
    sim.current.over = false;
    sim.current.hover = null;
    syncActive();
    sim.current.kick?.();
  };

  const onBadgeEnter = (index) => (event) => {
    if (!isMouse(event)) return;
    sim.current.hover = index;
    syncActive();
  };

  const onBadgeLeave = (index) => (event) => {
    if (!isMouse(event) || sim.current.hover !== index) return;
    sim.current.hover = null;
    syncActive();
  };

  const togglePaused = () => {
    const next = !paused;
    setPaused(next);
    sim.current.paused = next;
    sim.current.kick?.();
  };

  return (
    <section className="orbit--section" id="techStack" aria-labelledby="orbit-heading">
      <div className="orbit--header">
        <p className="sub--title">Skills</p>
        <h2 id="orbit-heading" className="section--heading">
          Technical <span className="text-gradient">Skills</span>
        </h2>
      </div>

      <div
        ref={stageRef}
        className={`orbit${revealed ? " is-revealed" : ""}`}
        data-ring={active !== null ? ITEMS[active].ring : undefined}
        onPointerEnter={onStageEnter}
        onPointerLeave={onStageLeave}
      >
        <svg className="orbit__paths" aria-hidden="true" focusable="false">
          <defs>
            {/* The orbit lines fade towards the back, so the rings look tilted */}
            <linearGradient id="orbitFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#60a5fa" stopOpacity="0.06" />
              <stop offset="0.55" stopColor="#60a5fa" stopOpacity="0.22" />
              <stop offset="1" stopColor="#7dd3fc" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="orbitFadeSide" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#60a5fa" stopOpacity="0.06" />
              <stop offset="0.55" stopColor="#60a5fa" stopOpacity="0.22" />
              <stop offset="1" stopColor="#7dd3fc" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {rings.map((ring, r) => (
            <ellipse
              key={ring.id}
              ref={(el) => {
                pathEls.current[r] = el;
              }}
              className={`orbit__path orbit__path--${ring.id}`}
            />
          ))}
        </svg>

        <div className="orbit__hub" aria-hidden="true">
          <span className="orbit__hub-label">Tech</span>
          <span className="orbit__hub-title text-gradient">Stack</span>
        </div>

        {rings.map((ring) => (
          <ul key={ring.id} className="orbit__ring" aria-label={ring.label}>
            {ITEMS.map(
              (item, i) =>
                item.ring === ring.id && (
                  <li
                    key={item.name}
                    ref={(el) => {
                      itemEls.current[i] = el;
                    }}
                    className={`orbit__item${active === i ? " is-active" : ""}`}
                    style={{ "--brand": item.color, "--brand-rgb": item.rgb }}
                  >
                    <span
                      className="orbit__badge"
                      data-index={i}
                      onPointerEnter={onBadgeEnter(i)}
                      onPointerLeave={onBadgeLeave(i)}
                    >
                      <span className="orbit__icon">
                        <item.Icon aria-hidden="true" focusable="false" />
                      </span>
                      <span className="orbit__name">{item.name}</span>
                    </span>
                  </li>
                )
            )}
          </ul>
        ))}

        <button
          type="button"
          className="orbit__toggle"
          onClick={togglePaused}
          aria-pressed={paused}
          aria-label="Pause the orbit"
          title={paused ? "Play" : "Pause"}
        >
          {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
