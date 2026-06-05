import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── CinematicLayer ────────────────────────────────────────────────────────────
// Fixed overlay that sits above all content (pointer-events: none).
// Adds three layers:
//   1. Film grain  — SVG feTurbulence animated canvas, 8% opacity
//   2. Vignette    — radial gradient darkening edges, always on
//   3. Scan line   — single 1px horizontal line that drifts downward on scroll
//
// Also handles SECTION WIPE TRANSITIONS:
//   — Reads all elements with [data-section-index] attributes
//   — On scroll into view, plays clip-path curtain: inset(0 0 100% 0) → inset(0 0 0% 0)
//   — Each section reveals from the bottom edge upward (cinematic curtain lift)
//
// Usage in App.jsx:
//   <CinematicLayer />   ← place LAST inside .page-content so z-index stacks correctly

export default function CinematicLayer() {
  const grainRef = useRef(null);
  const vignetteRef = useRef(null);
  const scanRef = useRef(null);
  const frameRef = useRef(null);
  const seedRef = useRef(0);

  // ── Animated grain via canvas ─────────────────────────────────────────────
  useEffect(() => {
    const canvas = grainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Draw a fresh noise frame every ~3 frames (performance vs feel balance)
    let frameCount = 0;
    const draw = () => {
      frameCount++;
      animId = requestAnimationFrame(draw);
      if (frameCount % 3 !== 0) return;

      const { width, height } = canvas;
      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;

      // Fast pseudo-random grain
      let seed = seedRef.current++;
      for (let i = 0; i < data.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) & 0xffffffff;
        const v = (seed >>> 24) & 0xff;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = 18; // ~7% opacity per grain pixel
      }
      ctx.putImageData(imageData, 0, 0);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // ── Scan line drifts on scroll ────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      if (!scanRef.current) return;
      const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      const y = progress * 110 - 5; // -5% to 105%
      scanRef.current.style.top = `${y}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Section wipe transitions ──────────────────────────────────────────────
  // Each section needs data-wipe on its root element.
  // We use MutationObserver so newly mounted sections (lazy) are caught too.
  useEffect(() => {
    const registered = new WeakSet();

    const registerSection = (el) => {
      if (registered.has(el)) return;
      registered.add(el);

      // Start clipped (hidden from bottom)
      gsap.set(el, { clipPath: "inset(0 0 100% 0)" });

      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        onEnter: () => {
          gsap.to(el, {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.0,
            ease: "power3.inOut",
          });
        },
        onLeaveBack: () => {
          // Optional: re-hide when scrolled back above — comment out if too aggressive
          // gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.5, ease: "power2.in" });
        },
        once: true,
      });
    };

    // Register any [data-wipe] already in DOM
    document.querySelectorAll("[data-wipe]").forEach(registerSection);

    // Watch for future mounts
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.dataset?.wipe !== undefined) registerSection(node);
          node.querySelectorAll?.("[data-wipe]").forEach(registerSection);
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      ScrollTrigger.getAll()
        .filter((t) => t._wipe)
        .forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {/* ── Film grain canvas ─────────────────────────────────────────────── */}
      <canvas
        ref={grainRef}
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 9998,
          mixBlendMode: "overlay",
          opacity: 0.55,
        }}
        aria-hidden="true"
      />

      {/* ── Vignette ─────────────────────────────────────────────────────── */}
      <div
        ref={vignetteRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 9997,
          background:
            "radial-gradient(ellipse 90% 85% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* ── Scan line ────────────────────────────────────────────────────── */}
      <div
        ref={scanRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          top: "0%",
          height: 1,
          pointerEvents: "none",
          zIndex: 9999,
          background:
            "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.03) 20%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 80%, transparent 100%)",
          boxShadow: "0 0 12px 1px rgba(255,255,255,0.04)",
        }}
      />
    </>
  );
}