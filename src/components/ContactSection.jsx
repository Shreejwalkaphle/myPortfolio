import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal } from "../data/portfolio.js";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef(null);
  const emailRef = useRef(null);
  const labelRef = useRef(null);
  const linksRef = useRef(null);
  const footerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [emailHover, setEmailHover] = useState(false);
  const [linkedinHover, setLinkedinHover] = useState(false);
  const [phoneHover, setPhoneHover] = useState(false);

  // Scroll-triggered entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
      )
        .fromTo(
          emailRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.2",
        )
        .fromTo(
          linksRef.current.children,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.1 },
          "-=0.3",
        )
        .fromTo(
          footerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.2",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleEmailClick = () => {
    navigator.clipboard.writeText(personal.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  // Glow helper
  const glowStyle = (color, active) => ({
    textShadow: active ? `0 0 18px ${color}, 0 0 40px ${color}40` : "none",
    transition: "text-shadow 0.25s ease",
  });

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        background: "var(--bg)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px 0 80px",
        borderTop: "1px solid var(--gray)",
      }}
    >
      <div
        className="container"
        style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px" }}
      >
        {/* Label */}
        <div ref={labelRef} style={{ opacity: 0 }}>
          <span
            className="section-label"
            style={{ display: "block", marginBottom: 40 }}
          >
            05 — Contact
          </span>
        </div>

        {/* Big email */}
        <div ref={emailRef} style={{ opacity: 0, marginBottom: 64 }}>
          <button
            onClick={handleEmailClick}
            onMouseEnter={() => setEmailHover(true)}
            onMouseLeave={() => setEmailHover(false)}
            data-hover
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "none",
              display: "block",
              textAlign: "left",
              position: "relative",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "clamp(1.1rem, 2.8vw, 2rem)",
                fontWeight: 700,
                color: emailHover ? "var(--teal)" : "var(--white)",
                letterSpacing: "-0.01em",
                display: "block",
                transition: "color 0.25s ease",
                ...glowStyle("var(--teal)", emailHover),
              }}
            >
              {personal.email}
            </span>

            {/* Underline rule */}
            <span
              style={{
                display: "block",
                height: 1,
                background: emailHover ? "var(--teal)" : "var(--gray)",
                marginTop: 10,
                transition: "background 0.25s ease",
                boxShadow: emailHover ? "0 0 8px var(--teal-glow)" : "none",
              }}
            />

            {/* Copy hint */}
            <span
              style={{
                display: "block",
                marginTop: 10,
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "3px",
                color: copied ? "var(--teal)" : "var(--gray-light)",
                transition: "color 0.2s ease",
              }}
            >
              {copied ? "// COPIED!" : "// CLICK TO COPY"}
            </span>
          </button>
        </div>

        {/* Links row */}
        <div
          ref={linksRef}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px 32px",
            marginBottom: 80,
          }}
        >
          {/* LinkedIn */}
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            onMouseEnter={() => setLinkedinHover(true)}
            onMouseLeave={() => setLinkedinHover(false)}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              letterSpacing: "2px",
              textDecoration: "none",
              color: linkedinHover ? "var(--blue)" : "var(--gray-light)",
              border: `1px solid ${linkedinHover ? "var(--blue)" : "var(--gray)"}`,
              padding: "10px 22px",
              transition:
                "color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
              boxShadow: linkedinHover ? "0 0 14px var(--blue-glow)" : "none",
            }}
          >
            LINKEDIN →
          </a>

          {/* Phone */}
          <a
            href={`tel:${personal.phone}`}
            data-hover
            onMouseEnter={() => setPhoneHover(true)}
            onMouseLeave={() => setPhoneHover(false)}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              letterSpacing: "2px",
              textDecoration: "none",
              color: phoneHover ? "#f59e0b" : "var(--gray-light)",
              border: `1px solid ${phoneHover ? "#f59e0b" : "var(--gray)"}`,
              padding: "10px 22px",
              transition:
                "color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
              boxShadow: phoneHover ? "0 0 14px rgba(245,158,11,0.35)" : "none",
            }}
          >
            {personal.phone}
          </a>
        </div>

        {/* Footer line */}
        <div ref={footerRef} style={{ opacity: 0 }}>
          <div
            style={{
              height: 1,
              background: "var(--gray)",
              marginBottom: 28,
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "3px",
                color: "var(--gray-light)",
              }}
            >
              {personal.name.toUpperCase()} — {personal.role.toUpperCase()}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "3px",
                color: "var(--gray-light)",
              }}
            >
              {personal.location.toUpperCase()} — {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
