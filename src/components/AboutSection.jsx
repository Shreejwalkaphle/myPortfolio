// // src/components/AboutSection.jsx
// // Letter-merge animation — scattered keys fly into the first letter of "ABOUT"

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { personal } from "../data/portfolio";

// gsap.registerPlugin(ScrollTrigger);

// const WORD = "ABOUT";

// export default function AboutSection() {
//   const sectionRef = useRef(null);
//   const lettersRef = useRef([]);
//   const contentRef = useRef(null);
//   const labelRef = useRef(null);
//   const bioRef = useRef(null);
//   const statsRef = useRef(null);

//   useEffect(() => {
//     const letters = lettersRef.current;
//     const section = sectionRef.current;

//     // ── Letter entrance: each char drops in from above with spring ──
//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: section,
//         start: "top 75%",
//         toggleActions: "play none none none",
//       },
//     });

//     // Reset
//     gsap.set(letters, { opacity: 0, y: -80, rotateX: -90, scale: 0.5 });
//     gsap.set(
//       [labelRef.current, contentRef.current, bioRef.current, statsRef.current],
//       {
//         opacity: 0,
//         y: 40,
//       },
//     );

//     // First letter — accent blue, lands with extra bounce
//     tl.to(letters[0], {
//       opacity: 1,
//       y: 0,
//       rotateX: 0,
//       scale: 1,
//       duration: 0.9,
//       ease: "back.out(2)",
//     });

//     // Rest of letters stagger in
//     tl.to(
//       letters.slice(1),
//       {
//         opacity: 1,
//         y: 0,
//         rotateX: 0,
//         scale: 1,
//         duration: 0.7,
//         stagger: 0.08,
//         ease: "back.out(1.8)",
//       },
//       "-=0.5",
//     );

//     // Label line
//     tl.to(
//       labelRef.current,
//       { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
//       "-=0.3",
//     );

//     // Content blocks
//     tl.to(
//       [contentRef.current, bioRef.current, statsRef.current],
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.7,
//         stagger: 0.15,
//         ease: "power3.out",
//       },
//       "-=0.2",
//     );

//     return () => tl.scrollTrigger?.kill();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="section"
//       style={{
//         minHeight: "100vh",
//         background: "var(--bg2)",
//         display: "flex",
//         alignItems: "center",
//         padding: "120px 0",
//       }}
//     >
//       <div className="container">
//         {/* ── Section label ── */}
//         <div ref={labelRef} className="section-label">
//           // about me
//         </div>

//         {/* ── Animated word ── */}
//         <div
//           style={{
//             display: "flex",
//             gap: 0,
//             marginBottom: 60,
//             perspective: 600,
//           }}
//         >
//           {[...WORD].map((char, i) => (
//             <span
//               key={i}
//               ref={(el) => (lettersRef.current[i] = el)}
//               data-about-a={i === 0 ? "true" : undefined}
//               style={{
//                 display: "inline-block",
//                 fontFamily: "var(--font-mono)",
//                 fontSize: "clamp(4rem, 10vw, 8rem)",
//                 fontWeight: 800,
//                 lineHeight: 1,
//                 letterSpacing: -2,
//                 color: i === 0 ? "var(--blue)" : "var(--white)",
//                 textShadow: i === 0 ? "0 0 60px var(--blue-glow)" : "none",
//                 transformOrigin: "center top",
//               }}
//             >
//               {char}
//             </span>
//           ))}
//         </div>

//         {/* ── Two column layout ── */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr",
//             gap: 60,
//             alignItems: "start",
//           }}
//         >
//           {/* Left — bio */}
//           <div ref={contentRef}>
//             <p
//               style={{
//                 fontSize: "1.05rem",
//                 color: "#8080a0",
//                 lineHeight: 1.9,
//                 marginBottom: 24,
//                 fontFamily: "var(--font-sans)",
//               }}
//             >
//               Passionate Full Stack Developer based in{" "}
//               <span style={{ color: "var(--teal)" }}>Kathmandu, Nepal</span>{" "}
//               with hands-on experience in fintech and enterprise software. I
//               build robust backend systems, elegant APIs, and seamless
//               third-party integrations.
//             </p>
//             <p
//               ref={bioRef}
//               style={{
//                 fontSize: "1.05rem",
//                 color: "#8080a0",
//                 lineHeight: 1.9,
//                 fontFamily: "var(--font-sans)",
//               }}
//             >
//               Currently working as a{" "}
//               <span style={{ color: "var(--blue)" }}>Salesforce Developer</span>{" "}
//               at ComplianceQuest Nepal, previously contributing to Nepal's major
//               fintech platforms at F1Soft International — including{" "}
//               <span style={{ color: "var(--teal)" }}>MeroShare</span> and{" "}
//               <span style={{ color: "var(--teal)" }}>CASBA</span>.
//             </p>
//           </div>

//           {/* Right — stats */}
//           <div
//             ref={statsRef}
//             style={{ display: "flex", flexDirection: "column", gap: 20 }}
//           >
//             {[
//               {
//                 label: "Years of Experience",
//                 value: "3+",
//                 color: "var(--blue)",
//               },
//               {
//                 label: "Companies Worked At",
//                 value: "2",
//                 color: "var(--teal)",
//               },
//               {
//                 label: "Projects Delivered",
//                 value: "8+",
//                 color: "var(--blue)",
//               },
//               {
//                 label: "Technologies Mastered",
//                 value: "20+",
//                 color: "var(--teal)",
//               },
//             ].map((stat, i) => (
//               <div
//                 key={i}
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "space-between",
//                   padding: "16px 24px",
//                   background: "var(--bg3)",
//                   border: "1px solid #1a1a30",
//                   borderLeft: `3px solid ${stat.color}`,
//                   borderRadius: 6,
//                 }}
//               >
//                 <span
//                   style={{
//                     fontFamily: "var(--font-mono)",
//                     fontSize: "0.8rem",
//                     color: "#5a5a7a",
//                     letterSpacing: 1,
//                   }}
//                 >
//                   {stat.label}
//                 </span>
//                 <span
//                   style={{
//                     fontFamily: "var(--font-mono)",
//                     fontSize: "1.8rem",
//                     fontWeight: 800,
//                     color: stat.color,
//                     textShadow: `0 0 20px ${stat.color}55`,
//                   }}
//                 >
//                   {stat.value}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// src/components/AboutSection.jsx

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal, skills } from "../data/portfolio.js";

gsap.registerPlugin(ScrollTrigger);

const WORD = "ABOUT";

// Flat list of all skill items for the ticker
const TICKER_ITEMS = [
  "Java", "Spring Boot", "Angular 4", "Salesforce", "Apex",
  "LWC", "Docker", "AWS Lambda", "PostgreSQL", "JAX-RS",
  "RabbitMQ", "OAuth 2.0", "Mockito", "JPA", "Git",
  "JavaScript", "Python", "ASP.NET Core", "Maven", "Jira",
  "Java EE", "SOQL", "Thymeleaf", "JWT", "Postman",
];

export default function AboutSection() {
  const sectionRef    = useRef(null);
  const lettersRef    = useRef([]);
  const labelRef      = useRef(null);
  const bio1Ref       = useRef(null);
  const bio2Ref       = useRef(null);
  const statsRef      = useRef([]);
  const bgTextRef     = useRef(null);
  const tickerRef     = useRef(null);
  const tickerInner   = useRef(null);

  // ── Letter + content entrance ─────────────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    const letters = lettersRef.current;

    gsap.set(letters, { opacity: 0, y: -60, rotateX: -90, scale: 0.6 });
    gsap.set([labelRef.current, bio1Ref.current, bio2Ref.current], { opacity: 0, y: 36 });
    gsap.set(statsRef.current, { opacity: 0, x: 40 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 72%",
        toggleActions: "play none none none",
      },
    });

    // First letter (A) — accent blue, extra bounce
    tl.to(letters[0], {
      opacity: 1, y: 0, rotateX: 0, scale: 1,
      duration: 0.85, ease: "back.out(2.2)",
    });

    // Rest of BOUT stagger
    tl.to(letters.slice(1), {
      opacity: 1, y: 0, rotateX: 0, scale: 1,
      duration: 0.65, stagger: 0.07, ease: "back.out(1.8)",
    }, "-=0.5");

    // Section label
    tl.to(labelRef.current, {
      opacity: 1, y: 0, duration: 0.5, ease: "power3.out",
    }, "-=0.3");

    // Bio paragraphs
    tl.to([bio1Ref.current, bio2Ref.current], {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power3.out",
    }, "-=0.2");

    // Stat rows slide in from right
    tl.to(statsRef.current, {
      opacity: 1, x: 0, duration: 0.55, stagger: 0.1, ease: "power3.out",
    }, "-=0.4");

    return () => tl.scrollTrigger?.kill();
  }, []);

  // ── Parallax background text ──────────────────────────────────────────────
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        if (bgTextRef.current) {
          gsap.set(bgTextRef.current, {
            y: self.progress * -120,
          });
        }
      },
    });
    return () => st.kill();
  }, []);

  // ── Continuous ticker ─────────────────────────────────────────────────────
  useEffect(() => {
    const el = tickerInner.current;
    if (!el) return;

    // Duplicate content for seamless loop
    el.innerHTML += el.innerHTML;

    const totalWidth = el.scrollWidth / 2;
    gsap.to(el, {
      x: -totalWidth,
      duration: 28,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(
          (x) => parseFloat(x) % totalWidth
        ),
      },
    });
  }, []);

  const stats = [
    { label: "Years Experience", value: "3+",  color: "var(--blue)", glow: "var(--blue-glow)" },
    { label: "Companies",        value: "2",   color: "var(--teal)", glow: "var(--teal-glow)" },
    { label: "Projects Shipped", value: "9+",  color: "var(--blue)", glow: "var(--blue-glow)" },
    { label: "Technologies",     value: "20+", color: "var(--teal)", glow: "var(--teal-glow)" },
  ];

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        minHeight:  "100vh",
        background: "var(--bg2)",
        display:    "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding:    "120px 0 80px",
        overflow:   "hidden",
      }}
    >
      {/* ── Parallax background word ── */}
      <div
        ref={bgTextRef}
        style={{
          position:      "absolute",
          top:           "50%",
          left:          "50%",
          transform:     "translate(-50%, -50%)",
          fontFamily:    "var(--font-mono)",
          fontSize:      "clamp(6rem, 22vw, 18rem)",
          fontWeight:    900,
          color:         "transparent",
          WebkitTextStroke: "1px rgba(74,111,255,0.06)",
          whiteSpace:    "nowrap",
          pointerEvents: "none",
          userSelect:    "none",
          zIndex:        0,
          letterSpacing: -4,
        }}
      >
        KATHMANDU
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        {/* ── Section label ── */}
        <div ref={labelRef} className="section-label">
          // about me
        </div>

        {/* ── ABOUT letters ── */}
        <div style={{
          display:       "flex",
          marginBottom:  48,
          perspective:   700,
        }}>
          {[...WORD].map((char, i) => (
            <span
              key={i}
              ref={el => (lettersRef.current[i] = el)}
              data-about-a={i === 0 ? "true" : undefined}
              style={{
                display:         "inline-block",
                fontFamily:      "var(--font-mono)",
                fontSize:        "clamp(4rem, 10vw, 8rem)",
                fontWeight:      800,
                lineHeight:      1,
                letterSpacing:   -2,
                color:           i === 0 ? "var(--blue)" : "var(--white)",
                textShadow:      i === 0 ? "0 0 60px var(--blue-glow)" : "none",
                transformOrigin: "center top",
              }}
            >
              {char}
            </span>
          ))}
        </div>

        {/* ── Two column layout ── */}
        <div style={{
          display:             "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap:                 64,
          alignItems:          "start",
          marginBottom:        72,
        }}>

          {/* Left — bio */}
          <div>
            <p
              ref={bio1Ref}
              style={{
                fontSize:    "1.05rem",
                color:       "var(--gray-light)",
                lineHeight:  1.95,
                marginBottom: 24,
                fontFamily:  "var(--font-sans)",
              }}
            >
              Passionate Full Stack Developer based in{" "}
              <span style={{ color: "var(--teal)", fontWeight: 600 }}>
                Kathmandu, Nepal
              </span>{" "}
              with hands-on experience building production systems in fintech
              and enterprise software. I specialise in robust backend
              architecture, clean REST APIs, and seamless third-party
              integrations.
            </p>
            <p
              ref={bio2Ref}
              style={{
                fontSize:   "1.05rem",
                color:      "var(--gray-light)",
                lineHeight: 1.95,
                fontFamily: "var(--font-sans)",
              }}
            >
              Currently a{" "}
              <span style={{ color: "var(--blue)", fontWeight: 600 }}>
                Salesforce Developer
              </span>{" "}
              at ComplianceQuest Nepal. Previously shipped features used by
              real investors on{" "}
              <span style={{ color: "var(--teal)", fontWeight: 600 }}>
                MeroShare
              </span>{" "}
              and{" "}
              <span style={{ color: "var(--teal)", fontWeight: 600 }}>
                CASBA
              </span>{" "}
              — Nepal's stock market and corporate banking platforms — at
              F1Soft International.
            </p>
          </div>

          {/* Right — stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {stats.map((s, i) => (
              <div
                key={i}
                ref={el => (statsRef.current[i] = el)}
                style={{
                  display:        "flex",
                  alignItems:     "center",
                  justifyContent: "space-between",
                  padding:        "14px 20px",
                  background:     "var(--bg3)",
                  borderLeft:     `3px solid ${s.color}`,
                  borderRadius:   "0 6px 6px 0",
                  position:       "relative",
                  overflow:       "hidden",
                }}
              >
                {/* Subtle glow sweep behind */}
                <div style={{
                  position:   "absolute",
                  inset:       0,
                  background: `linear-gradient(90deg, ${s.glow} 0%, transparent 40%)`,
                  opacity:     0.18,
                  pointerEvents: "none",
                }} />

                <span style={{
                  fontFamily:    "var(--font-mono)",
                  fontSize:      "0.72rem",
                  color:         "var(--gray-light)",
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  position:      "relative",
                }}>
                  {s.label}
                </span>
                <span style={{
                  fontFamily:  "var(--font-mono)",
                  fontSize:    "1.9rem",
                  fontWeight:  800,
                  color:       s.color,
                  textShadow:  `0 0 24px ${s.glow}`,
                  position:    "relative",
                }}>
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Ticker strip ── */}
      <div
        ref={tickerRef}
        style={{
          position:   "relative",
          zIndex:     1,
          width:      "100%",
          overflow:   "hidden",
          borderTop:    "1px solid rgba(74,111,255,0.1)",
          borderBottom: "1px solid rgba(74,111,255,0.1)",
          padding:    "14px 0",
          background: "rgba(7,7,15,0.6)",
        }}
      >
        <div
          ref={tickerInner}
          style={{
            display:    "flex",
            gap:        48,
            width:      "max-content",
            whiteSpace: "nowrap",
          }}
        >
          {TICKER_ITEMS.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily:    "var(--font-mono)",
                fontSize:      "0.75rem",
                letterSpacing: 3,
                textTransform: "uppercase",
                color:         i % 3 === 0
                  ? "var(--blue)"
                  : i % 3 === 1
                  ? "var(--teal)"
                  : "var(--gray-light)",
                display:      "flex",
                alignItems:   "center",
                gap:          12,
              }}
            >
              {item}
              <span style={{ color: "var(--gray)", fontSize: "0.5rem" }}>◆</span>
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}