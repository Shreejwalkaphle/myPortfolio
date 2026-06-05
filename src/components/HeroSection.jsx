import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Terminal lines ────────────────────────────────────────────────────────────
const TERMINAL_LINES = [
  { prompt: "C:\\shreejwal-portfolio>", cmd: "npm run dev", comment: null },
  { prompt: null, cmd: null, comment: "// compiling 3 years of obsession..." },
  {
    prompt: "C:\\shreejwal-portfolio>",
    cmd: "git log --oneline",
    comment: null,
  },
  { prompt: null, cmd: null, comment: "// 400+ commits. zero excuses." },
  {
    prompt: "C:\\shreejwal-portfolio>",
    cmd: "node --inspect hire-me.js",
    comment: null,
  },
  {
    prompt: null,
    cmd: null,
    comment: "// WARNING: highly caffeinated dev detected",
  },
  {
    prompt: "C:\\shreejwal-portfolio>",
    cmd: "curl -X POST /offer --data salary=dream",
    comment: null,
  },
  {
    prompt: null,
    cmd: null,
    comment: "// built MeroShare. built CASBA. what's next?",
  },
  {
    prompt: "C:\\shreejwal-portfolio>",
    cmd: "sudo make me your senior developer",
    comment: null,
  },
  {
    prompt: null,
    cmd: null,
    comment: "// Salesforce. React. Node. Apex. pick one.",
  },
  {
    prompt: "C:\\shreejwal-portfolio>",
    cmd: "grep -r 'bugs' ./src",
    comment: null,
  },
  { prompt: null, cmd: null, comment: "// grep: no matches found  ✓" },
  {
    prompt: "C:\\shreejwal-portfolio>",
    cmd: "ping recruiter@yourcompany.com",
    comment: null,
  },
  { prompt: null, cmd: null, comment: "// reply time: hopefully < 24h" },
];

// ─── Keyboard layout ──────────────────────────────────────────────────────────
const ROWS = [
  [
    { l: "ESC", w: 1.2 },
    { l: "F1", w: 1 },
    { l: "F2", w: 1 },
    { l: "F3", w: 1 },
    { l: "F4", w: 1 },
    { l: "F5", w: 1 },
    { l: "F6", w: 1 },
    { l: "F7", w: 1 },
    { l: "F8", w: 1 },
    { l: "F9", w: 1 },
    { l: "F10", w: 1 },
    { l: "F11", w: 1 },
    { l: "F12", w: 1 },
    { l: "DEL", w: 1.2 },
  ],
  [
    { l: "`", w: 1 },
    { l: "1", w: 1 },
    { l: "2", w: 1 },
    { l: "3", w: 1 },
    { l: "4", w: 1 },
    { l: "5", w: 1 },
    { l: "6", w: 1 },
    { l: "7", w: 1 },
    { l: "8", w: 1 },
    { l: "9", w: 1 },
    { l: "0", w: 1 },
    { l: "-", w: 1 },
    { l: "=", w: 1 },
    { l: "⌫", w: 2 },
  ],
  [
    { l: "TAB", w: 1.5 },
    { l: "Q", w: 1 },
    { l: "W", w: 1 },
    { l: "E", w: 1 },
    { l: "R", w: 1 },
    { l: "T", w: 1 },
    { l: "Y", w: 1 },
    { l: "U", w: 1 },
    { l: "I", w: 1 },
    { l: "O", w: 1 },
    { l: "P", w: 1 },
    { l: "[", w: 1 },
    { l: "]", w: 1 },
    { l: "\\", w: 1.5 },
  ],
  [
    { l: "CAPS", w: 1.8 },
    { l: "A", w: 1 },
    { l: "S", w: 1 },
    { l: "D", w: 1 },
    { l: "F", w: 1 },
    { l: "G", w: 1 },
    { l: "H", w: 1 },
    { l: "J", w: 1 },
    { l: "K", w: 1 },
    { l: "L", w: 1 },
    { l: ";", w: 1 },
    { l: "'", w: 1 },
    { l: "↵", w: 2.2 },
  ],
  [
    { l: "SHIFT", w: 2.5 },
    { l: "Z", w: 1 },
    { l: "X", w: 1 },
    { l: "C", w: 1 },
    { l: "V", w: 1 },
    { l: "B", w: 1 },
    { l: "N", w: 1 },
    { l: "M", w: 1 },
    { l: ",", w: 1 },
    { l: ".", w: 1 },
    { l: "/", w: 1 },
    { l: "SHIFT", w: 2.5 },
  ],
  [
    { l: "CTRL", w: 1.4 },
    { l: "WIN", w: 1.2 },
    { l: "ALT", w: 1.2 },
    { l: "", w: 6.2 },
    { l: "ALT", w: 1.2 },
    { l: "FN", w: 1.2 },
    { l: "CTRL", w: 1.4 },
  ],
];

// ─── Key dimensions — chunky photo-matching keycaps ──────────────────────────
const KEY_W = 46; // base width unit
const KEY_H = 46; // same as width → square keycaps like in photo
const KEY_D = 12; // tall side wall depth for chunky 3D look
const GAP = 8; // wide gap so RGB light bleeds through clearly

// ─── RGB press colours ────────────────────────────────────────────────────────
const RGB_COLORS = [
  { border: "#ff4a6f", glow: "rgba(255,74,111,0.95)", text: "#ffffff" },
  { border: "#4a6fff", glow: "rgba(74,111,255,0.95)", text: "#ffffff" },
  { border: "#00d4aa", glow: "rgba(0,212,170,0.95)", text: "#ffffff" },
  { border: "#f59e0b", glow: "rgba(245,158,11,0.95)", text: "#ffffff" },
  { border: "#a855f7", glow: "rgba(168,85,247,0.95)", text: "#ffffff" },
  { border: "#ec4899", glow: "rgba(236,72,153,0.95)", text: "#ffffff" },
  { border: "#10b981", glow: "rgba(16,185,129,0.95)", text: "#ffffff" },
  { border: "#06b6d4", glow: "rgba(6,182,212,0.95)", text: "#ffffff" },
  { border: "#f97316", glow: "rgba(249,115,22,0.95)", text: "#ffffff" },
  { border: "#e879f9", glow: "rgba(232,121,249,0.95)", text: "#ffffff" },
];

// ─── Floating letter on key press ─────────────────────────────────────────────
function FloatingLetter({ letter, color, onDone }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { opacity: 1, y: 0, scale: 1.2 },
      {
        opacity: 0,
        y: -80,
        scale: 2.8,
        duration: 0.85,
        ease: "power2.out",
        onComplete: onDone,
      },
    );
  }, []);
  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        left: color.x,
        top: color.y,
        transform: "translate(-50%, -100%)",
        fontFamily: "'Arial Black', Arial, sans-serif",
        fontWeight: 900,
        fontSize: 32,
        color: "#ffffff",
        textShadow: `0 0 16px ${color.glow}, 0 0 32px ${color.glow}, 0 0 64px ${color.glow}`,
        pointerEvents: "none",
        zIndex: 200,
        userSelect: "none",
        letterSpacing: 2,
      }}
    >
      {letter}
    </div>
  );
}

// ─── Single Chunky Keycap — matches reference photo ──────────────────────────
//
// Photo anatomy:
//   • Near-square keycap with large rounded corners (borderRadius ~10)
//   • Very dark matte surface, slightly concave (darker centre)
//   • White bold letter, large, with subtle backlit glow
//   • RGB light source is BELOW the keycaps — bleeds UP through the gaps
//   • No coloured side walls visible from above — just darkness in the gap
//   • On press: key sinks ~3px, RGB glow blazes around it
//
function Key({ label, width, pressColor, ambientHue, keyIndex }) {
  const w = KEY_W * width + GAP * (width - 1);
  const pressed = !!pressColor;
  const c = pressColor;

  // Each key gets a slightly offset hue for the ambient rainbow wave
  const keyHue = (ambientHue + keyIndex * 4.5) % 360;

  return (
    <div
      style={{
        width: w,
        height: KEY_H,
        position: "relative",
        flexShrink: 0,
        cursor: "default",
      }}
    >
      {/* ── RGB GAP GLOW ─────────────────────────────────────────────────────
          Simulates the LED strip sitting on the plate UNDER the keycaps.
          Light bleeds upward out of the gaps between keys.
          Rendered as an overflowing radial gradient at the bottom of each key.
          In the photo this is the purple/blue shimmer visible in the dark gaps.
      */}
      <div
        style={{
          position: "absolute",
          inset: -6,
          zIndex: 0,
          pointerEvents: "none",
          background: pressed
            ? `radial-gradient(ellipse 90% 55% at 50% 115%, ${c.glow} 0%, transparent 60%)`
            : `radial-gradient(ellipse 90% 50% at 50% 115%, hsla(${keyHue}deg,90%,58%,0.5) 0%, transparent 58%)`,
          filter: pressed ? "blur(3px)" : "blur(6px)",
          transition: "background 0.08s ease",
        }}
      />

      {/* ── KEYCAP FACE ──────────────────────────────────────────────────────
          The main visible surface.
          - borderRadius: 10 → large rounded square, matches photo exactly
          - Concave dish via radial-gradient (darker center, slightly lighter rim)
          - Sinks translateY(3px) on press
          - Box-shadow carries all the 3D and glow work
      */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          borderRadius: 10,
          background: pressed
            ? `radial-gradient(ellipse 70% 60% at 50% 50%, #0a0a14 0%, #12121e 50%, #1a1a28 100%)`
            : `radial-gradient(ellipse 70% 60% at 50% 50%, #0c0c16 0%, #141420 55%, #1c1c2a 100%)`,
          transform: `translateY(${pressed ? 3 : 0}px)`,
          transition: "transform 0.06s ease, box-shadow 0.06s ease",
          boxShadow: pressed
            ? [
                `inset 0 2px 8px rgba(0,0,0,0.75)`,
                `inset 0 -1px 3px rgba(255,255,255,0.04)`,
                `0 0 0 1.5px ${c.border}77`,
                `0 -5px 22px ${c.glow}`,
                `0  0   35px ${c.glow}88`,
                `0  4px  8px rgba(0,0,0,0.85)`,
              ].join(", ")
            : [
                `inset 0 2px 6px rgba(0,0,0,0.65)`,
                `inset 0 -1px 2px rgba(255,255,255,0.03)`,
                `0 0 0 1px rgba(255,255,255,0.06)`,
                `0 -2px 12px hsla(${keyHue}deg,80%,55%,0.28)`,
                `0  3px  7px rgba(0,0,0,0.8)`,
              ].join(", "),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          userSelect: "none",
          overflow: "hidden",
        }}
      >
        {/* Concave dish inner shadow */}
        <div
          style={{
            position: "absolute",
            top: "15%",
            left: "15%",
            right: "15%",
            bottom: "15%",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.32) 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Key label — white, bold, backlit-glow style */}
        <span
          style={{
            position: "relative",
            zIndex: 2,
            fontSize:
              label.length > 4
                ? 7
                : label.length > 3
                  ? 7.5
                  : label.length > 1
                    ? 9.5
                    : 14,
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: label.length === 1 ? 0 : 0.3,
            lineHeight: 1,
            textShadow: pressed
              ? `0 0 8px #fff, 0 0 18px ${c.glow}, 0 0 36px ${c.glow}`
              : `0 0 7px rgba(255,255,255,0.55)`,
            transition: "text-shadow 0.08s ease",
          }}
        >
          {label}
        </span>
      </div>

      {/* ── KEY SIDE WALL ────────────────────────────────────────────────────
          The chunky depth visible below the keycap face.
          Very dark, picks up a faint RGB tint.
      */}
      <div
        style={{
          position: "absolute",
          bottom: -(KEY_D - 4),
          left: 3,
          right: 3,
          height: KEY_D,
          borderRadius: "0 0 10px 10px",
          zIndex: 1,
          background: `linear-gradient(to bottom, #111118 0%, #06060c 100%)`,
          boxShadow: pressed
            ? `inset 0 1px 0 ${c.border}22, 0 0 10px ${c.glow}22`
            : `inset 0 1px 0 rgba(255,255,255,0.03)`,
          transition: "all 0.06s ease",
          transform: `translateY(${pressed ? 3 : 0}px)`,
        }}
      />
    </div>
  );
}

// ─── Scattered Particle Keycap — chunky + strong RGB glow ────────────────────
function Particle3D({ label, w, tint, isA }) {
  return (
    <div
      style={{
        width: w,
        height: KEY_H + KEY_D,
        position: "relative",
      }}
    >
      {/* RGB aura cloud around the floating keycap */}
      <div
        style={{
          position: "absolute",
          inset: -12,
          borderRadius: 18,
          background: `radial-gradient(ellipse at 50% 70%, ${tint.glow} 0%, transparent 58%)`,
          filter: "blur(10px)",
          zIndex: 0,
          opacity: isA ? 1 : 0.88,
        }}
      />

      {/* Side wall */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 3,
          right: 3,
          height: KEY_D,
          borderRadius: "0 0 10px 10px",
          background: `linear-gradient(to bottom, #111118, #06060c)`,
          border: `1px solid ${tint.border}33`,
          borderTop: "none",
          zIndex: 1,
          boxShadow: `0 0 14px ${tint.glow}44`,
        }}
      />

      {/* Keycap face */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: KEY_H,
          borderRadius: 10,
          background: `radial-gradient(ellipse 70% 60% at 50% 50%, #0b0b15 0%, #131320 55%, #1b1b28 100%)`,
          border: `1.5px solid ${tint.border}${isA ? "cc" : "99"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 3,
          overflow: "hidden",
          boxShadow: isA
            ? [
                `0 0 0 1px ${tint.border}55`,
                `0 -6px 28px ${tint.glow}`,
                `0  0   50px ${tint.glow}`,
                `0  0   90px ${tint.glow}55`,
                `inset 0 2px 8px rgba(0,0,0,0.65)`,
              ].join(", ")
            : [
                `0 0 0 1px ${tint.border}33`,
                `0 -3px 18px ${tint.glow}cc`,
                `0  0   34px ${tint.glow}77`,
                `inset 0 2px 6px rgba(0,0,0,0.55)`,
              ].join(", "),
        }}
      >
        {/* Concave dish */}
        <div
          style={{
            position: "absolute",
            top: "15%",
            left: "15%",
            right: "15%",
            bottom: "15%",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.35) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Label */}
        <span
          style={{
            position: "relative",
            zIndex: 2,
            fontSize:
              label?.length > 4
                ? 7
                : label?.length > 3
                  ? 7.5
                  : label?.length > 1
                    ? 9.5
                    : 14,
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 1,
            textShadow: `0 0 8px #fff, 0 0 18px ${tint.glow}, 0 0 32px ${tint.glow}`,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

// ─── Borderless Typewriter Terminal ──────────────────────────────────────────
function TerminalPanel() {
  const [lines, setLines] = useState([]);
  const [currentLine, setCurrentLine] = useState("");
  const [cursorOn, setCursorOn] = useState(true);
  const lineIdx = useRef(0);
  const charIdx = useRef(0);
  const timerRef = useRef(null);
  const MAX_LINES = 6;

  useEffect(() => {
    const t = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    function typeNext() {
      const li = lineIdx.current % TERMINAL_LINES.length;
      const line = TERMINAL_LINES[li];
      const full = line.comment ? line.comment : `${line.prompt} ${line.cmd}`;

      if (charIdx.current < full.length) {
        charIdx.current++;
        setCurrentLine(full.slice(0, charIdx.current));
        const delay = line.comment ? 16 : 35 + Math.random() * 28;
        timerRef.current = setTimeout(typeNext, delay);
      } else {
        setLines((prev) => {
          const next = [...prev, { ...line, text: full, idx: li }];
          return next.length > MAX_LINES
            ? next.slice(next.length - MAX_LINES)
            : next;
        });
        setCurrentLine("");
        charIdx.current = 0;
        lineIdx.current++;
        timerRef.current = setTimeout(typeNext, line.comment ? 380 : 860);
      }
    }
    timerRef.current = setTimeout(typeNext, 1400);
    return () => clearTimeout(timerRef.current);
  }, []);

  function renderText(line, typed) {
    const text = typed || line?.text || "";
    if (line?.comment || text.startsWith("//")) {
      return (
        <span style={{ color: "#4a5568", fontStyle: "italic" }}>{text}</span>
      );
    }
    const promptEnd = text.indexOf(">") + 1;
    return (
      <>
        <span
          style={{
            color: "#fc4f4f",
            textShadow: "0 0 8px rgba(252,79,79,0.6)",
          }}
        >
          {text.slice(0, promptEnd)}
        </span>
        <span
          style={{
            color: "#68d391",
            textShadow: "0 0 6px rgba(104,211,145,0.35)",
          }}
        >
          {text.slice(promptEnd)}
        </span>
      </>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: "3%",
        top: "50%",
        transform: "translateY(-50%)",
        width: "clamp(200px, 21vw, 300px)",
        fontFamily: "'Courier New', monospace",
        fontSize: "clamp(9px, 0.9vw, 12px)",
        lineHeight: 1.95,
        zIndex: 15,
        pointerEvents: "none",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
      }}
    >
      {lines.map((line, i) => (
        <div
          key={`${line.idx}-${i}`}
          style={{
            opacity: 0.45 + (i / lines.length) * 0.55,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {renderText(line, null)}
        </div>
      ))}
      {currentLine && (
        <div style={{ whiteSpace: "nowrap" }}>
          {renderText(null, currentLine)}
          <span
            style={{
              display: "inline-block",
              width: 7,
              height: "1em",
              background: cursorOn ? "#68d391" : "transparent",
              verticalAlign: "middle",
              marginLeft: 1,
              boxShadow: cursorOn ? "0 0 6px rgba(104,211,145,0.9)" : "none",
            }}
          />
        </div>
      )}
    </div>
  );
}

// ─── Main HeroSection ─────────────────────────────────────────────────────────
export default function HeroSection() {
  const sectionRef = useRef(null);
  const kbWrapRef = useRef(null);
  const kbRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const scrollHintRef = useRef(null);
  const particleRefs = useRef([]);
  const floatTweens = useRef([]);
  const scatteredRef = useRef(false);
  const reassemblingRef = useRef(false);

  const [ambientHue, setAmbientHue] = useState(0);
  const [pressedKeys, setPressedKeys] = useState({});
  const [floatLetters, setFloatLetters] = useState([]);
  const [particles, setParticles] = useState([]);
  const [scattered, setScattered] = useState(false);

  // ── Slow RGB ambient hue cycle ─────────────────────────────────────────────
  useEffect(() => {
    if (scattered) return;
    const t = setInterval(() => setAmbientHue((h) => (h + 0.35) % 360), 50);
    return () => clearInterval(t);
  }, [scattered]);

  // ── Random key press every 750ms ──────────────────────────────────────────
  useEffect(() => {
    if (scattered) return;
    const allKeys = ROWS.flat().filter((k) => k.l);
    let lastColor = -1;

    const interval = setInterval(() => {
      const keyObj = allKeys[Math.floor(Math.random() * allKeys.length)];
      const label = keyObj.l;
      if (!label) return;

      let colorIdx;
      do {
        colorIdx = Math.floor(Math.random() * RGB_COLORS.length);
      } while (colorIdx === lastColor);
      lastColor = colorIdx;
      const color = RGB_COLORS[colorIdx];

      const kbEl = kbRef.current;
      let posX = window.innerWidth / 2,
        posY = window.innerHeight / 2;
      if (kbEl) {
        const keyEl = kbEl.querySelector(`[data-key="${CSS.escape(label)}"]`);
        if (keyEl) {
          const r = keyEl.getBoundingClientRect();
          posX = r.left + r.width / 2;
          posY = r.top + 4;
        }
      }

      const colorWithPos = { ...color, x: posX, y: posY };
      setPressedKeys((prev) => ({ ...prev, [label]: colorWithPos }));

      const floatId = Date.now() + Math.random();
      setFloatLetters((prev) => [
        ...prev,
        { id: floatId, letter: label, color: colorWithPos },
      ]);

      setTimeout(() => {
        setPressedKeys((prev) => {
          const n = { ...prev };
          delete n[label];
          return n;
        });
      }, 210);
    }, 750);

    return () => clearInterval(interval);
  }, [scattered]);

  // ── Hero entrance animations ───────────────────────────────────────────────
  useEffect(() => {
    gsap.fromTo(
      kbWrapRef.current,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.4, ease: "power3.out", delay: 0.3 },
    );
    gsap.fromTo(
      nameRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 1.0 },
    );
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 1.3 },
    );
    gsap.fromTo(
      scrollHintRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, delay: 1.8 },
    );
  }, []);

  // ── SCATTER on scroll down ─────────────────────────────────────────────────
  const triggerScatter = useCallback(() => {
    if (scatteredRef.current) return;
    scatteredRef.current = true;
    reassemblingRef.current = false;
    setScattered(true);
    setFloatLetters([]);

    const kbEl = kbRef.current;
    if (!kbEl) return;
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    const allKeyEls = kbEl.querySelectorAll("[data-key]");

    const newParticles = [];
    allKeyEls.forEach((el, i) => {
      const kr = el.getBoundingClientRect();
      newParticles.push({
        id: i,
        label: el.dataset.key,
        startX: kr.left,
        startY: kr.top,
        w: kr.width,
        tx: (Math.random() - 0.5) * viewW * 1.8,
        ty: (Math.random() - 0.5) * viewH * 1.5,
        rot: (Math.random() - 0.5) * 720,
        sc: 0.6 + Math.random() * 0.65,
        tint: RGB_COLORS[Math.floor(Math.random() * RGB_COLORS.length)],
        floatX: (Math.random() - 0.5) * 55,
        floatY: (Math.random() - 0.5) * 40,
        floatR: (Math.random() - 0.5) * 35,
        floatDur: 3.5 + Math.random() * 5,
        delay: Math.random() * 0.35,
        isA: el.dataset.key === "A",
      });
    });

    setParticles(newParticles);
    gsap.to(kbRef.current, {
      opacity: 0,
      scale: 0.85,
      duration: 0.5,
      ease: "power2.in",
    });
  }, []);

  // ── REASSEMBLE on scroll back up ──────────────────────────────────────────
  const triggerReassemble = useCallback(() => {
    if (!scatteredRef.current || reassemblingRef.current) return;
    reassemblingRef.current = true;

    floatTweens.current.forEach((t) => t?.kill());
    floatTweens.current = [];

    gsap.to(kbRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
      delay: 0.15,
    });

    particleRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 0.85 + Math.random() * 0.4,
        delay: i * 0.004 + Math.random() * 0.12,
        ease: "back.out(1.4)",
        onComplete: () => {
          if (i === particleRefs.current.length - 1) {
            setTimeout(() => {
              setScattered(false);
              setParticles([]);
              scatteredRef.current = false;
              reassemblingRef.current = false;
            }, 150);
          }
        },
      });
    });
  }, [particles]);

  // ── ScrollTrigger ──────────────────────────────────────────────────────────
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "bottom 85%",
      onEnter: triggerScatter,
      onLeaveBack: triggerReassemble,
    });
    return () => trigger.kill();
  }, [triggerScatter, triggerReassemble]);

  // ── Particle fly-out + float animations ───────────────────────────────────
  useEffect(() => {
    if (particles.length === 0) return;
    floatTweens.current = [];

    particles.forEach((p, i) => {
      const el = particleRefs.current[i];
      if (!el) return;

      if (p.isA) {
        // A key: partial scatter → fly to data-about-a → fade out
        // (unchanged from original)
        gsap.fromTo(
          el,
          { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 },
          {
            x: p.tx * 0.4,
            y: p.ty * 0.4,
            rotation: p.rot * 0.3,
            scale: p.sc,
            opacity: 0.9,
            duration: 0.7,
            delay: p.delay,
            ease: "power3.out",
            onComplete: () => {
              setTimeout(() => {
                const aboutA = document.querySelector("[data-about-a]");
                if (!aboutA || reassemblingRef.current) return;
                const aRect = aboutA.getBoundingClientRect();
                const elRect = el.getBoundingClientRect();
                gsap.to(el, {
                  x: `+=${aRect.left + aRect.width / 2 - (elRect.left + elRect.width / 2)}`,
                  y: `+=${aRect.top + aRect.height / 2 - (elRect.top + elRect.height / 2)}`,
                  rotation: 0,
                  scale: 4,
                  opacity: 0,
                  duration: 1.1,
                  ease: "power4.inOut",
                });
              }, 700);
            },
          },
        );
      } else {
        // All other keys: scatter out, then fade to invisible
        gsap.fromTo(
          el,
          { x: 0, y: 0, rotation: 0, scale: 1, opacity: 0.95 },
          {
            x: p.tx,
            y: p.ty,
            rotation: p.rot,
            scale: p.sc,
            opacity: 0.75,
            duration: 0.75 + Math.random() * 0.3,
            delay: p.delay,
            ease: "power3.out",
            onComplete: () => {
              if (reassemblingRef.current) return;

              // ── NEW: fade out after landing ──────────────────────────────
              // Random delay 0.2–1.4s so keys disappear in a gentle wave,
              // not all at once. Duration 1.0–1.8s for a soft dissolve.
              gsap.to(el, {
                opacity: 0,
                duration: 1.0 + Math.random() * 0.8,
                delay: 0.2 + Math.random() * 1.2,
                ease: "power2.inOut",
                // No float tween after this — keys are gone
              });
            },
          },
        );
      }
    });
  }, [particles]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: 640,
        background: "var(--bg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Floating press letters */}
      {floatLetters.map((fl) => (
        <FloatingLetter
          key={fl.id}
          letter={fl.letter}
          color={fl.color}
          onDone={() =>
            setFloatLetters((prev) => prev.filter((x) => x.id !== fl.id))
          }
        />
      ))}

      {/* Scattered particles */}
      {particles.map((p, i) => (
        <div
          key={p.id}
          ref={(el) => (particleRefs.current[i] = el)}
          style={{
            position: "fixed",
            left: p.startX,
            top: p.startY,
            width: p.w,
            height: KEY_H + KEY_D,
            pointerEvents: "none",
            zIndex: p.isA ? 30 : 5,
            willChange: "transform",
          }}
        >
          <Particle3D label={p.label} w={p.w} tint={p.tint} isA={p.isA} />
        </div>
      ))}

      {/* Borderless terminal */}
      {!scattered && <TerminalPanel />}

      {/* Keyboard */}
      <div
        ref={kbWrapRef}
        style={{
          position: "absolute",
          top: "50%",
          left: "53%",
          transform: "translate(-50%, -62%)",
          transformStyle: "preserve-3d",
          opacity: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            transform: "perspective(1000px) rotateX(24deg) rotateY(-4deg)",
            transformStyle: "preserve-3d",
            filter: "drop-shadow(0 80px 100px rgba(0,0,0,0.98))",
          }}
        >
          {/* Keyboard body / plate */}
          <div
            ref={kbRef}
            style={{
              background: "linear-gradient(180deg, #0c0c16 0%, #080810 100%)",
              border: "2px solid #1a1a28",
              borderRadius: 14,
              padding: "22px 24px 28px",
              position: "relative",
              boxShadow: [
                "0 0 0 1px #04040a",
                "0 8px 0 4px #12121e",
                "0 12px 0 6px #0a0a14",
                "0 80px 140px rgba(0,0,0,0.99)",
                `0 0 80px hsla(${ambientHue % 360}deg,80%,55%,0.08)`,
                `0 0 160px hsla(${(ambientHue + 60) % 360}deg,80%,55%,0.05)`,
              ].join(", "),
            }}
          >
            {/* Left side wall */}
            <div
              style={{
                position: "absolute",
                top: 6,
                bottom: -10,
                left: -12,
                width: 12,
                background: "linear-gradient(to right, #040408, #0c0c16)",
                borderRadius: "12px 0 0 12px",
              }}
            />
            {/* Right side wall */}
            <div
              style={{
                position: "absolute",
                top: 6,
                bottom: -10,
                right: -12,
                width: 12,
                background: "linear-gradient(to left, #040408, #0c0c16)",
                borderRadius: "0 12px 12px 0",
              }}
            />
            {/* Bottom plate edge */}
            <div
              style={{
                position: "absolute",
                bottom: -12,
                left: 0,
                right: 0,
                height: 12,
                background: "linear-gradient(to bottom, #0e0e1a, #060610)",
                borderRadius: "0 0 12px 12px",
                border: "1px solid #16162a",
                borderTop: "none",
              }}
            />

            {/* RGB underglow strip — cycles with ambient hue */}
            <div
              style={{
                position: "absolute",
                bottom: -18,
                left: "5%",
                right: "5%",
                height: 10,
                background: `linear-gradient(90deg,
                hsla(${ambientHue % 360}deg,90%,58%,0.75),
                hsla(${(ambientHue + 72) % 360}deg,90%,58%,0.75),
                hsla(${(ambientHue + 144) % 360}deg,90%,58%,0.75),
                hsla(${(ambientHue + 216) % 360}deg,90%,58%,0.75),
                hsla(${(ambientHue + 288) % 360}deg,90%,58%,0.75)
              )`,
                filter: "blur(12px)",
                borderRadius: "50%",
                transition: "background 0.1s linear",
              }}
            />

            {ROWS.map((row, ri) => (
              <div
                key={ri}
                style={{
                  display: "flex",
                  gap: GAP,
                  marginBottom: ri < ROWS.length - 1 ? GAP : 0,
                }}
              >
                {row.map((key, ki) => {
                  const globalIdx =
                    ROWS.slice(0, ri).reduce((a, r) => a + r.length, 0) + ki;
                  return (
                    <div key={ki} data-key={key.l}>
                      <Key
                        label={key.l}
                        width={key.w}
                        pressColor={pressedKeys[key.l] || null}
                        ambientHue={ambientHue}
                        keyIndex={globalIdx}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Name */}
      <div
        style={{
          position: "absolute",
          top: "6%",
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          zIndex: 20,
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        <h1
          ref={nameRef}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
            fontWeight: 800,
            color: "var(--white)",
            letterSpacing: 8,
            textTransform: "uppercase",
            opacity: 0,
          }}
        >
          Shreejwal{" "}
          <span
            style={{
              color: "var(--blue)",
              textShadow: "0 0 30px var(--blue-glow)",
            }}
          >
            Kaphle
          </span>
        </h1>
        <p
          ref={subtitleRef}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(0.65rem, 1.1vw, 0.85rem)",
            color: "var(--gray-light)",
            letterSpacing: 5,
            textTransform: "uppercase",
            marginTop: 14,
            opacity: 0,
          }}
        >
          Full Stack Developer &nbsp;·&nbsp; Kathmandu, Nepal
        </p>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: 4,
          color: "var(--gray)",
          textTransform: "uppercase",
          opacity: 0,
          zIndex: 20,
        }}
      >
        <style>{`
          @keyframes scrollpulse {
            0%,100% { opacity:0.3; transform:translateX(-50%) translateY(0) }
            50%      { opacity:1;   transform:translateX(-50%) translateY(-5px) }
          }
        `}</style>
        <span
          style={{
            animation: "scrollpulse 2.5s ease-in-out infinite",
            display: "block",
          }}
        >
          ▼ &nbsp; scroll to explore
        </span>
      </div>
    </section>
  );
}
