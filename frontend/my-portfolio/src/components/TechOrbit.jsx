import { useEffect, useRef } from "react";
import portrait from "../assets/portrait-cutout.webp";
import { SKILLS } from "../data/site";

// Shamroza at the centre of three tilted orbits of her tools, brought back from the December version
// of the site. Scrolling, dragging or the arrow keys speed the orbits up and sway her slightly.
// The 3D is projected by hand onto a flat stage, so tools pass exactly in front of or behind her.

const TOOLS = SKILLS.flatMap((g) => g.items);
const third = Math.ceil(TOOLS.length / 3);

// at: ring height on her body (0 head, 1 foot of the photo); r: share of the largest radius;
// elev and roll: tilt in degrees; speed: idle degrees per second, the sign being the direction.
const RINGS = [
  { at: 0.3, r: 0.82, elev: 16, roll: -9, speed: 9 },
  { at: 0.5, r: 1, elev: 12, roll: 6, speed: -7 },
  { at: 0.7, r: 0.9, elev: 18, roll: -3, speed: 8 },
].map((ring, i) => ({ ...ring, items: TOOLS.slice(i * third, (i + 1) * third) }));
const PILLS = RINGS.flatMap((ring, ri) => ring.items.map((name, k) => ({ name, ri, k })));

const PERSPECTIVE = 1500;
const MAX_BOOST = 260;
const rad = (deg) => (deg * Math.PI) / 180;
const clamp = (v, max) => Math.max(-max, Math.min(max, v));

export default function TechOrbit() {
  const stageRef = useRef(null);
  const figureRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const figure = figureRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [backSvg, frontSvg] = stage.querySelectorAll("svg");
    const pills = [...stage.querySelectorAll(".orbit-pill")];
    const paths = RINGS.map((_, i) => ({
      back: backSvg.querySelectorAll("path")[i],
      front: frontSvg.querySelectorAll("path")[i],
      cometBack: backSvg.querySelectorAll("circle")[i],
      cometFront: frontSvg.querySelectorAll("circle")[i],
    }));

    const angles = RINGS.map((_, i) => i * 40);
    let comet = 0;
    let turn = 0;
    let turnTarget = 0;
    let boost = 0;
    let lastInput = 0;
    let dragX = null;
    let visible = false;
    let raf = 0;
    let last = 0;
    let W = 0;
    let figH = 0;
    let figTop = 0;
    let radius = 0;
    let tilt = 1;

    const layout = () => {
      W = stage.clientWidth;
      const H = stage.clientHeight;
      const phone = W < 640;
      figH = Math.min(H * 0.88, W * (phone ? 0.92 : 0.78));
      figTop = H - figH;
      radius = Math.min(W * (phone ? 0.42 : 0.4), figH * 0.62);
      tilt = phone ? 1.5 : 1; // rounder rings spread the tools out where there is less width
      Object.assign(figure.style, { width: `${figH}px`, height: `${figH}px`, left: `${(W - figH) / 2}px`, top: `${figTop}px` });
      for (const svg of [backSvg, frontSvg]) svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    };

    // A point on a ring as screen position, scale and depth (z > 0 is toward the viewer).
    const project = (ring, angle) => {
      const R = radius * ring.r;
      const depth = R * Math.sin(rad(angle));
      const x = R * Math.cos(rad(angle));
      const y = depth * Math.sin(rad(ring.elev * tilt));
      const z = depth * Math.cos(rad(ring.elev * tilt));
      const s = PERSPECTIVE / (PERSPECTIVE - z);
      const cos = Math.cos(rad(ring.roll));
      const sin = Math.sin(rad(ring.roll));
      return { x: W / 2 + (x * cos - y * sin) * s, y: figTop + figH * ring.at + (x * sin + y * cos) * s, z, s, R };
    };

    // The ring lines only move when the stage is resized.
    const drawPaths = () => {
      RINGS.forEach((ring, ri) => {
        const d = { back: "", front: "" };
        let prev = null;
        for (let i = 0; i <= 96; i++) {
          const p = project(ring, (i / 96) * 360);
          const side = p.z >= 0 ? "front" : "back";
          d[side] += `${prev === side ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          prev = side;
        }
        paths[ri].back.setAttribute("d", d.back);
        paths[ri].front.setAttribute("d", d.front);
      });
    };

    const render = () => {
      figure.style.transform = `perspective(1400px) rotateY(${clamp((turnTarget - turn) * 0.12, 22).toFixed(2)}deg)`;
      RINGS.forEach((ring, ri) => {
        const c = project(ring, comet * (ri % 2 ? -1 : 1) * (1 + ri * 0.25) + ri * 120);
        for (const [dot, opacity] of [
          [paths[ri].cometFront, c.z >= 0 ? 1 : 0],
          [paths[ri].cometBack, c.z >= 0 ? 0 : 0.45],
        ]) {
          dot.setAttribute("cx", c.x.toFixed(1));
          dot.setAttribute("cy", c.y.toFixed(1));
          dot.setAttribute("r", (3 * c.s).toFixed(2));
          dot.style.opacity = opacity;
        }
      });
      PILLS.forEach(({ ri, k }, i) => {
        const ring = RINGS[ri];
        const p = project(ring, angles[ri] + (k / ring.items.length) * 360);
        const depth = (p.z / p.R + 1) / 2; // 0 at the back, 1 at the front
        const { style } = pills[i];
        style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -50%) scale(${(p.s * (0.82 + depth * 0.22)).toFixed(3)})`;
        style.zIndex = p.z >= 0 ? 30 + Math.round(depth * 20) : 1 + Math.round(depth * 3);
        style.opacity = (0.28 + depth * 0.72).toFixed(3);
        const blur = p.z < 0 ? (-p.z / p.R) * 2.4 : 0;
        style.filter = blur > 0.05 ? `blur(${blur.toFixed(1)}px)` : "";
      });
    };

    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      // Once the input stops she eases back to facing front.
      if (dragX === null && t - lastInput > 140) turnTarget += (turn - turnTarget) * Math.min(1, dt * 4);
      turn += (turnTarget - turn) * Math.min(1, dt * (dragX === null ? 7 : 18));
      boost *= 0.04 ** dt;
      RINGS.forEach((ring, i) => {
        angles[i] += (reduced ? 0 : ring.speed) * dt + boost * dt * Math.sign(ring.speed);
      });
      comet += ((reduced ? 0 : 70) + Math.abs(boost) * 0.5) * dt;
      render();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (!visible || reduced) return;
      turnTarget -= dy * 0.75;
      boost = clamp(boost + dy * 1.2, MAX_BOOST);
      lastInput = performance.now();
    };
    const onDown = (e) => {
      dragX = e.clientX;
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      turnTarget -= dx * 0.9;
      boost = clamp(boost + dx * 2, MAX_BOOST);
    };
    const onUp = () => {
      dragX = null;
      lastInput = performance.now();
    };
    const onKey = (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const dir = e.key === "ArrowLeft" ? -1 : 1;
      turnTarget -= dir * 120;
      boost = dir * 200;
      lastInput = performance.now();
    };

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    const resized = new ResizeObserver(() => {
      layout();
      drawPaths();
      render();
    });
    seen.observe(stage);
    resized.observe(stage);
    window.addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      resized.disconnect();
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="orbit"
      tabIndex={0}
      role="img"
      aria-label={`Shamroza at the centre of three orbits of her tools: ${TOOLS.join(", ")}. Drag or use the arrow keys to spin them.`}
    >
      <div className="orbit-glow" />
      <svg className="orbit-back">
        {RINGS.map((r) => (
          <g key={r.at}>
            <path />
            <circle />
          </g>
        ))}
      </svg>
      <div ref={figureRef} className="orbit-figure">
        <img src={portrait} alt="" width="543" height="542" loading="lazy" draggable="false" />
      </div>
      <svg className="orbit-front">
        {RINGS.map((r) => (
          <g key={r.at}>
            <path />
            <circle />
          </g>
        ))}
      </svg>
      {PILLS.map((p) => (
        <span key={p.name} className="orbit-pill">
          {p.name}
        </span>
      ))}
    </div>
  );
}
