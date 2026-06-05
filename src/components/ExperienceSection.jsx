import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Data (matches portfolio.js structure) ────────────────────────────────────
// Import from ../data/portfolio.js in real project:
// import { experience } from "../data/portfolio.js";
// Using inline for portability — replace with import in actual project.

const EXPERIENCE = [
  {
    company: "ComplianceQuest Nepal",
    role: "Salesforce Developer",
    period: "Jan 2024 – Present",
    color: "#4a6fff",
    glowColor: "rgba(74, 111, 255, 0.35)",
    index: "01",
    location: "Kathmandu, NP",
    highlights: [
      "Built Helpdesk System from scratch — solo end-to-end on Salesforce LWC + Apex",
      "AS2 Gateway upgrade: EDI B2B messaging pipeline, production-critical",
      "PDF generation pipeline: Puppeteer via Docker Lambda on AWS + PDFTRON (EasyPDF + Apryse)",
      "Salesforce: LWC, Apex (REST/SOQL/SOSL/DML), Triggers, Flows, Data Modelling",
      "Integrations: OAuth 2.0, RabbitMQ, JWT, Docker, Spring Boot",
    ],
    tags: ["Salesforce", "LWC", "Apex", "AWS", "Docker", "RabbitMQ", "OAuth 2.0", "PDFTRON"],
    description:
      "Building enterprise compliance software on Salesforce. Sole developer on the Helpdesk System — architected data models, built LWC components, wrote Apex triggers and REST endpoints. Shipped a PDF generation pipeline running Puppeteer in Docker Lambda. Integrated AS2 messaging gateway for EDI B2B workflows.",
  },
  {
    company: "F1Soft International",
    role: "Full Stack Developer",
    period: "Mar 2022 – May 2023",
    color: "#00d4aa",
    glowColor: "rgba(0, 212, 170, 0.35)",
    index: "02",
    location: "Kathmandu, NP",
    highlights: [
      "MeroShare — Nepal's stock market platform. Angular 4 remittance portal, real users, real money",
      "CASBA corporate banking — remittance features, third-party payment integration",
      "SME Registration Module + Role Allocation System for banking clients",
      "Java EE: JPA, DAO pattern, CDI, JTA transactions. TDD with Mockito",
      "Git / Jira / Kanban — shipped in production fintech environment",
    ],
    tags: ["Java EE", "Angular 4", "JPA", "CDI", "JTA", "Mockito", "Git", "Jira"],
    description:
      "Production fintech — real users, real money. Built remittance features on MeroShare (Nepal stock market) and CASBA (corporate banking). Wrote Java EE backends with JPA/CDI/JTA, delivered Angular 4 frontends, practiced TDD with Mockito. Worked on SME registration and role allocation modules in a Kanban team.",
  },
];

// ─── Single Experience Panel ──────────────────────────────────────────────────
function ExperiencePanel({ exp, index }) {
  const panelRef = useRef(null);
  const indexRef = useRef(null);
  const companyRef = useRef(null);
  const roleRef = useRef(null);
  const metaRef = useRef(null);
  const descRef = useRef(null);
  const highlightsRef = useRef(null);
  const tagsRef = useRef(null);
  const lineRef = useRef(null);
  const glowRef = useRef(null);
  const numberRef = useRef(null);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: panelRef.current,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });

      // Line expands first
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, ease: "power3.out" },
        0
      );

      // Large index number fades in from behind
      tl.fromTo(
        numberRef.current,
        { opacity: 0, scale: 1.4, x: isEven ? 40 : -40 },
        { opacity: 1, scale: 1, x: 0, duration: 1.1, ease: "power3.out" },
        0.1
      );

      // Company name — chunky slide
      tl.fromTo(
        companyRef.current,
        { opacity: 0, y: 50, skewX: isEven ? -8 : 8 },
        { opacity: 1, y: 0, skewX: 0, duration: 0.85, ease: "power3.out" },
        0.2
      );

      // Role + index tag
      tl.fromTo(
        [indexRef.current, roleRef.current],
        { opacity: 0, x: isEven ? -30 : 30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out", stagger: 0.08 },
        0.35
      );

      // Meta (period, location)
      tl.fromTo(
        metaRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0.45
      );

      // Description
      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        0.52
      );

      // Highlights stagger
      const items = highlightsRef.current?.querySelectorAll("[data-highlight]");
      if (items?.length) {
        tl.fromTo(
          items,
          { opacity: 0, x: isEven ? -20 : 20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.07,
          },
          0.6
        );
      }

      // Tags
      const tags = tagsRef.current?.querySelectorAll("[data-tag]");
      if (tags?.length) {
        tl.fromTo(
          tags,
          { opacity: 0, scale: 0.8, y: 10 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.4,
            ease: "back.out(1.7)",
            stagger: 0.04,
          },
          0.75
        );
      }

      // Glow pulse on entry
      tl.fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
        0
      );
    }, panelRef);

    return () => ctx.revert();
  }, [isEven]);

  return (
    <div
      ref={panelRef}
      style={{
        position: "relative",
        padding: "80px 0",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow blob */}
      <div
        ref={glowRef}
        style={{
          position: "absolute",
          [isEven ? "left" : "right"]: "-10%",
          top: "20%",
          width: "55vw",
          height: "55vw",
          maxWidth: 700,
          maxHeight: 700,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${exp.glowColor} 0%, transparent 65%)`,
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0,
        }}
      />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 clamp(24px, 5vw, 80px)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 24,
            marginBottom: 32,
            flexWrap: "wrap",
          }}
        >
          {/* Large background number */}
          <div
            ref={numberRef}
            style={{
              position: "absolute",
              [isEven ? "right" : "left"]: "clamp(24px, 5vw, 80px)",
              top: 60,
              fontFamily: "var(--font-mono)",
              fontSize: "clamp(100px, 16vw, 200px)",
              fontWeight: 900,
              color: exp.color,
              opacity: 0,
              lineHeight: 1,
              userSelect: "none",
              pointerEvents: "none",
              mixBlendMode: "overlay",
              letterSpacing: -8,
            }}
          >
            {exp.index}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Index tag + role */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 12,
                flexWrap: "wrap",
              }}
            >
              <span
                ref={indexRef}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: 4,
                  color: exp.color,
                  textTransform: "uppercase",
                  opacity: 0,
                  textShadow: `0 0 12px ${exp.glowColor}`,
                }}
              >
                {exp.index}
              </span>

              <div
                style={{
                  width: 1,
                  height: 14,
                  background: "var(--gray)",
                }}
              />

              <span
                ref={roleRef}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: 4,
                  color: "var(--gray-light)",
                  textTransform: "uppercase",
                  opacity: 0,
                }}
              >
                {exp.role}
              </span>
            </div>

            {/* Company name — large */}
            <h2
              ref={companyRef}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "clamp(2rem, 5vw, 4.2rem)",
                fontWeight: 900,
                color: "var(--white)",
                lineHeight: 1.0,
                letterSpacing: -1,
                margin: 0,
                marginBottom: 16,
                opacity: 0,
              }}
            >
              {exp.company.split(" ").map((word, wi) => (
                <span
                  key={wi}
                  style={{
                    display: wi === exp.company.split(" ").length - 1 ? "inline" : "inline",
                    color:
                      wi === exp.company.split(" ").length - 1
                        ? exp.color
                        : "var(--white)",
                    textShadow:
                      wi === exp.company.split(" ").length - 1
                        ? `0 0 40px ${exp.glowColor}`
                        : "none",
                  }}
                >
                  {word}
                  {wi < exp.company.split(" ").length - 1 ? " " : ""}
                </span>
              ))}
            </h2>

            {/* Period + location */}
            <div
              ref={metaRef}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: 0,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 13,
                  color: exp.color,
                  letterSpacing: 2,
                }}
              >
                {exp.period}
              </span>
              <span
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "var(--gray)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 13,
                  color: "var(--gray-light)",
                  letterSpacing: 2,
                }}
              >
                {exp.location}
              </span>
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div
          ref={lineRef}
          style={{
            width: "100%",
            height: 1,
            background: `linear-gradient(${isEven ? "to right" : "to left"}, ${exp.color}88, ${exp.color}22, transparent)`,
            marginBottom: 40,
            transformOrigin: isEven ? "left center" : "right center",
            transform: "scaleX(0)",
          }}
        />

        {/* Content grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(24px, 4vw, 60px)",
            alignItems: "start",
          }}
        >
          {/* Left: description */}
          <div>
            <p
              ref={descRef}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(14px, 1.3vw, 17px)",
                lineHeight: 1.75,
                color: "var(--gray-light)",
                margin: 0,
                marginBottom: 32,
                opacity: 0,
              }}
            >
              {exp.description}
            </p>

            {/* Tags */}
            <div
              ref={tagsRef}
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  data-tag
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: exp.color,
                    border: `1px solid ${exp.color}44`,
                    background: `${exp.color}0d`,
                    padding: "5px 12px",
                    borderRadius: 3,
                    opacity: 0,
                    cursor: "default",
                    transition: "background 0.2s ease, border-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${exp.color}22`;
                    e.currentTarget.style.borderColor = `${exp.color}88`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${exp.color}0d`;
                    e.currentTarget.style.borderColor = `${exp.color}44`;
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: highlights */}
          <div ref={highlightsRef}>
            {exp.highlights.map((item, i) => (
              <div
                key={i}
                data-highlight
                style={{
                  display: "flex",
                  gap: 16,
                  marginBottom: 20,
                  alignItems: "flex-start",
                  opacity: 0,
                }}
              >
                {/* Accent bullet */}
                <div
                  style={{
                    flexShrink: 0,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: exp.color,
                    boxShadow: `0 0 8px ${exp.glowColor}`,
                    marginTop: 7,
                  }}
                />
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "clamp(11px, 1vw, 13px)",
                    lineHeight: 1.65,
                    color: "var(--gray-light)",
                    margin: 0,
                  }}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main ExperienceSection ───────────────────────────────────────────────────
export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const titleGlowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 16, letterSpacing: "12px" },
        { opacity: 1, y: 0, letterSpacing: "4px", duration: 0.7, ease: "power2.out" }
      );

      // Title letters drop in with stagger
      const letters = titleRef.current?.querySelectorAll("[data-letter]");
      if (letters?.length) {
        tl.fromTo(
          letters,
          { opacity: 0, y: -60, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.65,
            ease: "back.out(1.4)",
            stagger: 0.06,
          },
          0.15
        );
      }

      tl.fromTo(
        titleGlowRef.current,
        { opacity: 0, scaleX: 0.3 },
        { opacity: 1, scaleX: 1, duration: 0.9, ease: "power3.out" },
        0.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const title = "EXPERIENCE";

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        background: "var(--bg2)",
        paddingTop: "clamp(80px, 10vw, 140px)",
        paddingBottom: "clamp(80px, 10vw, 140px)",
      }}
    >
      {/* Section header */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 clamp(24px, 5vw, 80px)",
          marginBottom: "clamp(48px, 7vw, 96px)",
        }}
      >
        <p
          ref={labelRef}
          className="section-label"
          style={{ marginBottom: 20, opacity: 0 }}
        >
          Where I've shipped
        </p>

        <div style={{ position: "relative", display: "inline-block" }}>
          <h2
            ref={titleRef}
            className="section-title"
            style={{
              margin: 0,
              letterSpacing: -2,
              perspective: "600px",
              transformStyle: "preserve-3d",
            }}
          >
            {title.split("").map((ch, i) => (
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

          {/* Underline glow */}
          <div
            ref={titleGlowRef}
            style={{
              position: "absolute",
              bottom: -8,
              left: 0,
              right: 0,
              height: 2,
              background:
                "linear-gradient(to right, var(--blue), var(--teal), transparent)",
              opacity: 0,
              transformOrigin: "left center",
            }}
          />
        </div>
      </div>

      {/* Panels */}
      <div>
        {EXPERIENCE.map((exp, i) => (
          <ExperiencePanel key={exp.company} exp={exp} index={i} />
        ))}
      </div>

      {/* Bottom rule */}
      <div
        style={{
          maxWidth: 1100,
          margin: "60px auto 0",
          padding: "0 clamp(24px, 5vw, 80px)",
        }}
      >
        <div
          style={{
            height: 1,
            background:
              "linear-gradient(to right, transparent, var(--gray) 30%, var(--gray) 70%, transparent)",
            opacity: 0.3,
          }}
        />
      </div>
    </section>
  );
}