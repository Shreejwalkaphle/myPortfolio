// // ProjectsSection — Option 4: Terminal / Code-Reveal Style
// // Projects listed as directory entries, click = "cat README.md" types out detail

// import { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { projects } from "../data/portfolio.js";

// gsap.registerPlugin(ScrollTrigger);

// const PROJECT_YEARS = { weather:"2022", bus:"2022", tutor:"2021", college:"2021", rest:"2023" };
// const DIR_NAMES     = { weather:"weather-api", bus:"bus-booking", tutor:"tutor-master", college:"college-mgmt", rest:"rest-api-sb" };

// function useTypewriter(text, speed = 22) {
//   const [typed, setTyped]     = useState("");
//   const [done,  setDone]      = useState(false);
//   const timerRef              = useRef(null);
//   const indexRef              = useRef(0);

//   useEffect(() => {
//     setTyped(""); setDone(false); indexRef.current = 0;
//     function tick() {
//       if (indexRef.current < text.length) {
//         indexRef.current++;
//         setTyped(text.slice(0, indexRef.current));
//         timerRef.current = setTimeout(tick, speed + Math.random() * 15);
//       } else {
//         setDone(true);
//       }
//     }
//     timerRef.current = setTimeout(tick, 180);
//     return () => clearTimeout(timerRef.current);
//   }, [text, speed]);

//   return { typed, done };
// }

// function ReadmePanel({ project, onClose }) {
//   const panelRef = useRef(null);
//   const readme   = `# ${project.title}\n\n${project.description}\n\n## Tech Stack\n${project.tags.join("  ·  ")}\n\n## Year\n${PROJECT_YEARS[project.id]}`;
//   const { typed, done } = useTypewriter(readme, 14);

//   useEffect(() => {
//     gsap.fromTo(panelRef.current,
//       { opacity: 0, y: 12 },
//       { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
//     );
//   }, []);

//   const lines = typed.split("\n");

//   return (
//     <div ref={panelRef} style={{
//       marginTop: 0, borderTop: `1px solid ${project.color}22`,
//       background: "#060610", padding: "18px 20px 22px",
//       fontFamily: "var(--font-mono)", fontSize: 12,
//     }}>
//       {lines.map((line, i) => {
//         const isH1   = line.startsWith("# ");
//         const isH2   = line.startsWith("## ");
//         const isBlank = line === "";
//         return (
//           <div key={i} style={{
//             lineHeight:   1.85,
//             color:        isH1 ? project.color : isH2 ? "#a0a0c0" : isBlank ? undefined : "var(--gray-light)",
//             fontWeight:   isH1 || isH2 ? 700 : 400,
//             fontSize:     isH1 ? 14 : 12,
//             minHeight:    isBlank ? "0.8em" : undefined,
//             textShadow:   isH1 ? `0 0 16px ${project.color}66` : "none",
//           }}>
//             {isBlank ? "\u00A0" : line}
//           </div>
//         );
//       })}
//       {/* Blinking cursor at end */}
//       {!done && <span style={{ display: "inline-block", width: 8, height: "1em", background: "#68d391", verticalAlign: "middle", animation: "none" }}>▌</span>}
//     </div>
//   );
// }

// function DirRow({ project, index, isOpen, onToggle }) {
//   const rowRef   = useRef(null);
//   const [cmdTyped, setCmdTyped] = useState("");
//   const cmdShown = useRef(false);

//   // Entrance
//   useEffect(() => {
//     gsap.set(rowRef.current, { opacity: 0, x: -30 });
//     ScrollTrigger.create({
//       trigger: rowRef.current, start: "top 88%",
//       onEnter: () => gsap.to(rowRef.current, {
//         opacity: 1, x: 0, duration: 0.6,
//         delay: index * 0.06, ease: "power3.out",
//       }),
//       once: true,
//     });
//   }, [index]);

//   // When opened: type the cat command
//   useEffect(() => {
//     if (isOpen && !cmdShown.current) {
//       cmdShown.current = true;
//       const cmd = `cat ${DIR_NAMES[project.id]}/README.md`;
//       let i = 0;
//       const t = setInterval(() => {
//         i++;
//         setCmdTyped(cmd.slice(0, i));
//         if (i >= cmd.length) clearInterval(t);
//       }, 30);
//       return () => clearInterval(t);
//     }
//     if (!isOpen) { cmdShown.current = false; setCmdTyped(""); }
//   }, [isOpen, project.id]);

//   const dirName = DIR_NAMES[project.id];

//   return (
//     <div ref={rowRef} style={{ opacity: 0 }}>
//       {/* Directory listing row */}
//       <div
//         onClick={() => onToggle(project.id)}
//         data-hover
//         style={{
//           display:     "flex",
//           alignItems:  "center",
//           gap:          "clamp(10px,2vw,24px)",
//           padding:     "10px 20px",
//           cursor:      "none",
//           borderBottom: `1px solid #ffffff04`,
//           background:  isOpen ? "#0a0a1800" : "transparent",
//           transition:  "background 0.2s",
//           position:    "relative",
//         }}
//       >
//         {/* Hover left bar */}
//         <div style={{
//           position: "absolute", left: 0, top: 0, bottom: 0, width: 2,
//           background: project.color,
//           transform: isOpen ? "scaleY(1)" : "scaleY(0)",
//           transformOrigin: "top",
//           transition: "transform 0.3s ease",
//         }} />

//         {/* Permissions fake */}
//         <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#2a2a44", letterSpacing: 1, flexShrink: 0 }}>
//           drwxr-x
//         </span>

//         {/* Directory name */}
//         <span style={{
//           fontFamily: "var(--font-mono)", fontSize: "clamp(13px,1.4vw,16px)",
//           fontWeight: 700,
//           color:      isOpen ? project.color : "#4a8fff",
//           transition: "color 0.2s",
//           flexShrink: 0,
//           textShadow: isOpen ? `0 0 12px ${project.color}55` : "none",
//         }}>
//           {dirName}/
//         </span>

//         {/* Inline tags */}
//         <span style={{
//           fontFamily: "var(--font-mono)", fontSize: 10, color: "#2a2a40",
//           letterSpacing: 1, flex: 1,
//         }}>
//           {project.tags.slice(0, 3).join("  ·  ")}
//         </span>

//         {/* Year */}
//         <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#2a2a44", letterSpacing: 2, flexShrink: 0 }}>
//           {PROJECT_YEARS[project.id]}
//         </span>

//         {/* Toggle arrow */}
//         <span style={{
//           fontFamily: "var(--font-mono)", fontSize: 11, color: project.color,
//           transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
//           transition: "transform 0.25s ease",
//           flexShrink: 0,
//         }}>›</span>
//       </div>

//       {/* Cat command + readme output */}
//       {isOpen && (
//         <div style={{ background: "#060610", borderBottom: `1px solid ${project.color}18` }}>
//           {/* Command line */}
//           <div style={{
//             padding: "10px 20px 0", fontFamily: "var(--font-mono)", fontSize: 12,
//             display: "flex", gap: 8, alignItems: "center",
//           }}>
//             <span style={{ color: "#e53e3e" }}>shreejwal@portfolio</span>
//             <span style={{ color: "#2a2a44" }}>:</span>
//             <span style={{ color: "#00d4aa" }}>~/{dirName}</span>
//             <span style={{ color: "#2a2a44" }}>$</span>
//             <span style={{ color: "#68d391" }}>{cmdTyped}</span>
//             {cmdTyped.length < `cat ${dirName}/README.md`.length && (
//               <span style={{ display: "inline-block", width: 7, height: "1em", background: "#68d391", verticalAlign: "middle" }} />
//             )}
//           </div>
//           <ReadmePanel project={project} />
//         </div>
//       )}
//     </div>
//   );
// }

// export default function ProjectsSection() {
//   const sectionRef = useRef(null);
//   const labelRef   = useRef(null);
//   const titleRef   = useRef(null);
//   const [openId, setOpenId] = useState(null);

//   const handleToggle = (id) => setOpenId(prev => prev === id ? null : id);

//   useEffect(() => {
//     gsap.set(labelRef.current, { opacity: 0, y: 20 });
//     const letters = titleRef.current?.querySelectorAll("[data-letter]");
//     if (letters) gsap.set(letters, { opacity: 0, y: -40, rotateX: -90 });
//     const tl = gsap.timeline({
//       scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" },
//     });
//     tl.to(labelRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
//     if (letters) tl.to(letters, { opacity: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.06, ease: "back.out(1.4)" }, "-=0.2");
//   }, []);

//   return (
//     <section ref={sectionRef} className="section" style={{
//       background: "var(--bg2)", minHeight: "100vh",
//       padding: "clamp(80px,10vw,140px) 0 clamp(60px,8vw,100px)",
//     }}>
//       <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(24px,5vw,80px)" }}>

//         <p ref={labelRef} className="section-label" style={{ opacity: 0 }}>// selected work</p>
//         <h2 ref={titleRef} className="section-title" style={{ margin: "0 0 8px", perspective: "600px", transformStyle: "preserve-3d" }}>
//           {"PROJECTS".split("").map((ch, i) => (
//             <span key={i} data-letter style={{ display: "inline-block", opacity: 0, transformOrigin: "50% 0%" }}>{ch}</span>
//           ))}
//         </h2>

//         {/* Terminal header bar */}
//         <div style={{
//           fontFamily: "var(--font-mono)", fontSize: 12, marginBottom: 32, marginTop: 8,
//           color: "#2a2a44",
//         }}>
//           <span style={{ color: "#e53e3e" }}>shreejwal@portfolio</span>
//           <span>:</span>
//           <span style={{ color: "#00d4aa" }}>~/projects</span>
//           <span>$ </span>
//           <span style={{ color: "#68d391" }}>ls -la</span>
//           <span style={{ color: "#3a3a55" }}> — click any file to read</span>
//         </div>

//         {/* Directory listing */}
//         <div style={{
//           background: "#08080f",
//           border: "1px solid #12121e",
//           borderRadius: 10,
//           overflow: "hidden",
//         }}>
//           {/* Terminal top bar */}
//           <div style={{
//             background: "#0d0d1c", padding: "10px 16px",
//             display: "flex", gap: 8, alignItems: "center",
//             borderBottom: "1px solid #12121e",
//           }}>
//             {["#ff5f57","#febc2e","#28c840"].map((c, i) => (
//               <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c, opacity: 0.7 }} />
//             ))}
//             <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#2a2a44", marginLeft: 8, letterSpacing: 2 }}>
//               ~/projects
//             </span>
//           </div>

//           {/* Header row */}
//           <div style={{
//             display: "flex", gap: "clamp(10px,2vw,24px)",
//             padding: "8px 20px",
//             borderBottom: "1px solid #12121e",
//             fontFamily: "var(--font-mono)", fontSize: 10,
//             color: "#2a2a44", letterSpacing: 2, textTransform: "uppercase",
//           }}>
//             <span style={{ flexShrink: 0, width: 70 }}>perm</span>
//             <span style={{ flex: 1 }}>name</span>
//             <span style={{ flexShrink: 0 }}>stack</span>
//             <span style={{ flexShrink: 0, width: 50, textAlign: "right" }}>year</span>
//             <span style={{ width: 16 }}></span>
//           </div>

//           {projects.map((p, i) => (
//             <DirRow
//               key={p.id}
//               project={p}
//               index={i}
//               isOpen={openId === p.id}
//               onToggle={handleToggle}
//             />
//           ))}
//         </div>

//         {/* Footer prompt */}
//         <div style={{
//           marginTop: 24, fontFamily: "var(--font-mono)", fontSize: 12,
//           display: "flex", alignItems: "center", gap: 8,
//         }}>
//           <span style={{ color: "#e53e3e" }}>shreejwal@portfolio</span>
//           <span style={{ color: "#2a2a44" }}>:~/projects$</span>
//           <span style={{ display: "inline-block", width: 8, height: "1.1em", background: "#68d391", verticalAlign: "middle", opacity: 0.8 }} />
//         </div>
//       </div>
//     </section>
//   );
// }

// ProjectsSection — Option 3: Horizontal Filmstrip Scroll
// Section pins, cards scroll horizontally as user scrolls down
// Active card snaps center, expands with full detail

// ProjectsSection — Option 3: Horizontal Filmstrip Scroll (FIXED)
// Fix: first card fully visible and centered on load
// Fix: track overflow no longer clipped
// Fix: proper paddingRight so last card also reaches center

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/portfolio.js";

gsap.registerPlugin(ScrollTrigger);

const PROJECT_YEARS = {
  weather: "2022",
  bus: "2022",
  tutor: "2021",
  college: "2021",
  rest: "2023",
};

const CARD_W = 460; // card width px
const CARD_GAP = 32; // gap between cards

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    // ── Header entrance ──────────────────────────────────────────────────────
    gsap.set(labelRef.current, { opacity: 0, y: 20 });
    const letters = titleRef.current?.querySelectorAll("[data-letter]");
    if (letters) gsap.set(letters, { opacity: 0, y: -40, rotateX: -90 });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(labelRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        });
        if (letters)
          tl.to(
            letters,
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 0.6,
              stagger: 0.06,
              ease: "back.out(1.4)",
            },
            "-=0.2",
          );
      },
      once: true,
    });

    // ── Filmstrip horizontal scroll ──────────────────────────────────────────
    const total = projects.length;
    const step = CARD_W + CARD_GAP;
    // How far the track needs to travel: from card 0 centered → card (n-1) centered
    const totalTravel = step * (total - 1);

    // Position track so card 0 starts perfectly centered
    // We use a CSS variable for the half-viewport offset so it's always correct
    const centerOffset = () => window.innerWidth / 2 - CARD_W / 2;

    // Set initial position — card 0 centered
    gsap.set(trackRef.current, { x: centerOffset() });

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: `+=${totalTravel + 600}`,
      pin: stickyRef.current,
      scrub: 1,
      onUpdate: (self) => {
        const rawIdx = self.progress * (total - 1);
        const idx = Math.round(rawIdx);

        setActiveIdx(idx);

        // Slide track so current card is always centered
        const targetX = centerOffset() - rawIdx * step;
        gsap.set(trackRef.current, { x: targetX });

        // Scale + fade flanking cards
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          const dist = Math.abs(i - rawIdx);
          const sc = Math.max(1 - dist * 0.1, 0.72);
          const op = Math.max(1 - dist * 0.28, 0.25);
          gsap.set(card, { scale: sc, opacity: op });
        });
      },
      onRefresh: () => {
        // Re-center on resize
        gsap.set(trackRef.current, { x: centerOffset() - activeIdx * step });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        background: "var(--bg2)",
        // Total height = viewport for pin + scroll travel distance
        minHeight: `calc(100vh + ${(projects.length - 1) * (CARD_W + CARD_GAP) + 600}px)`,
      }}
    >
      {/* ── Sticky viewport ── */}
      <div
        ref={stickyRef}
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          // NO overflow:hidden here — that was clipping card 1
          overflow: "visible",
        }}
      >
        {/* ── Section header — top-left ── */}
        <div
          style={{
            position: "absolute",
            top: "clamp(36px,6vh,64px)",
            left: "clamp(24px,5vw,80px)",
            zIndex: 10,
          }}
        >
          <p
            ref={labelRef}
            className="section-label"
            style={{ opacity: 0, marginBottom: 6 }}
          >
            // selected work
          </p>
          <h2
            ref={titleRef}
            className="section-title"
            style={{
              margin: 0,
              perspective: "600px",
              transformStyle: "preserve-3d",
            }}
          >
            {"PROJECTS".split("").map((ch, i) => (
              <span
                key={i}
                data-letter
                style={{
                  display: "inline-block",
                  opacity: 0,
                  transformOrigin: "50% 0%",
                }}
              >
                {ch}
              </span>
            ))}
          </h2>
        </div>

        {/* ── Scroll hint ── */}
        <div
          style={{
            position: "absolute",
            bottom: 72,
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            letterSpacing: 4,
            color: "var(--gray)",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          scroll to navigate →
        </div>

        {/* ── Progress dots ── */}
        <div
          style={{
            position: "absolute",
            bottom: 44,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 10,
            zIndex: 10,
          }}
        >
          {projects.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === activeIdx ? 28 : 6,
                height: 6,
                borderRadius: 3,
                background: i === activeIdx ? projects[i].color : "var(--gray)",
                boxShadow:
                  i === activeIdx ? `0 0 10px ${projects[i].color}` : "none",
                transition: "all 0.4s ease",
              }}
            />
          ))}
        </div>

        {/* ── Track wrapper — wide enough to never clip ── */}
        {/* position:absolute + full width + overflow:visible = cards can extend outside */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            overflow: "visible", // ← never clips
            zIndex: 5,
          }}
        >
          {/* The actual moving track */}
          <div
            ref={trackRef}
            style={{
              display: "flex",
              gap: CARD_GAP,
              alignItems: "center",
              willChange: "transform",
              position: "relative",
              // No paddingLeft/Right here — centering is done by x transform above
            }}
          >
            {projects.map((project, i) => (
              <div
                key={project.id}
                ref={(el) => (cardRefs.current[i] = el)}
                style={{
                  width: CARD_W,
                  flexShrink: 0,
                  background: "#0d0d1a",
                  border: `1px solid ${i === activeIdx ? project.color + "55" : "#1a1a2c"}`,
                  borderRadius: 16,
                  padding: "44px 48px",
                  position: "relative",
                  overflow: "hidden",
                  transformOrigin: "center center",
                  transition: "border-color 0.4s",
                  // Initial state: card 0 fully visible, others faded
                  opacity: i === 0 ? 1 : 0.3,
                  scale: i === 0 ? 1 : 0.9,
                  // Min height so cards don't collapse
                  minHeight: 340,
                }}
              >
                {/* Active ambient glow */}
                {i === activeIdx && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: `radial-gradient(ellipse at 25% 25%, ${project.color}12 0%, transparent 65%)`,
                      pointerEvents: "none",
                      borderRadius: 16,
                    }}
                  />
                )}

                {/* Top accent line */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: `linear-gradient(90deg, ${project.color}, transparent 65%)`,
                    opacity: i === activeIdx ? 1 : 0.15,
                    transition: "opacity 0.4s",
                    borderRadius: "16px 16px 0 0",
                  }}
                />

                {/* Ghost number */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -10,
                    right: 14,
                    fontFamily: "var(--font-mono)",
                    fontSize: 90,
                    fontWeight: 800,
                    color: project.color,
                    opacity: 0.07,
                    lineHeight: 1,
                    userSelect: "none",
                    pointerEvents: "none",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Emoji */}
                <div
                  style={{
                    fontSize: "2.8rem",
                    marginBottom: 18,
                    lineHeight: 1,
                    filter:
                      i === activeIdx
                        ? `drop-shadow(0 0 14px ${project.color}88)`
                        : "none",
                    transition: "filter 0.4s",
                  }}
                >
                  {project.emoji}
                </div>

                {/* Year */}
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    letterSpacing: 3,
                    color: project.color,
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  {PROJECT_YEARS[project.id]}
                </p>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "clamp(1.4rem,2.4vw,1.9rem)",
                    fontWeight: 800,
                    color: "var(--white)",
                    letterSpacing: -0.5,
                    marginBottom: 16,
                    lineHeight: 1.1,
                  }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    color: "var(--gray-light)",
                    lineHeight: 1.85,
                    marginBottom: 24,
                  }}
                >
                  {project.description}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {project.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        letterSpacing: 2,
                        textTransform: "uppercase",
                        color: project.color,
                        border: `1px solid ${project.color}33`,
                        borderRadius: 4,
                        padding: "3px 9px",
                        background: `${project.color}09`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
