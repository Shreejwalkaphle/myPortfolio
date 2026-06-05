// src/App.jsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useLenis } from "./hooks/useLenis";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import CinematicLayer from "./components/Cinematiclayer";
import "./index.css";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";

// ─── Custom cursor (lives here, not in CinematicLayer, so it has full DOM access)
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    // Move dot immediately on mouse move
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      gsap.set(dot, { x: e.clientX, y: e.clientY });
    };

    // Ring lags behind with lerp
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.12);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.12);
      gsap.set(ringEl, { x: ring.current.x, y: ring.current.y });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    // Hover state on interactive elements
    const onEnter = () => {
      dot.classList.add("hovering");
      ringEl.classList.add("hovering");
    };
    const onLeave = () => {
      dot.classList.remove("hovering");
      ringEl.classList.remove("hovering");
    };

    const addListeners = () => {
      document
        .querySelectorAll("a, button, [role='button'], [data-hover]")
        .forEach((el) => {
          el.addEventListener("mouseenter", onEnter);
          el.addEventListener("mouseleave", onLeave);
        });
    };

    // Run once now, then re-run when DOM changes (new sections mount)
    addListeners();
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  useLenis();

  return (
    <>
      {/* Custom cursor — outside page-content so it's always on top */}
      <CustomCursor />

      <div className="page-content">
        {/* data-wipe triggers the clip-path curtain reveal in CinematicLayer */}
        {/* HeroSection is NOT wrapped — it's the first thing visible, no wipe needed */}
        <HeroSection />

        <div data-wipe>
          <AboutSection />
        </div>

        <div data-wipe>
          <ExperienceSection />
        </div>

        <div data-wipe>
          <SkillsSection />
        </div>

        <div data-wipe>
          <ProjectsSection />
        </div>

        <div data-wipe>
          <ContactSection />
        </div>

        {/* Future sections go here, each wrapped in <div data-wipe> */}

        {/* Fixed cinematic overlay — grain, vignette, scan line */}
        {/* Must be last so its z-index sits above all section content */}
        <CinematicLayer />
      </div>
    </>
  );
}
