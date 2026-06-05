import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "../data/portfolio.js";

gsap.registerPlugin(ScrollTrigger);

// ─── Category accent colours ──────────────────────────────────────────────────
const CATEGORY_COLORS = {
  Backend: { color: "#4a6fff", glow: "rgba(74,111,255,0.35)" },
  Frontend: { color: "#00d4aa", glow: "rgba(0,212,170,0.35)" },
  Salesforce: { color: "#a855f7", glow: "rgba(168,85,247,0.35)" },
  Database: { color: "#f59e0b", glow: "rgba(245,158,11,0.35)" },
  DevOps: { color: "#ec4899", glow: "rgba(236,72,153,0.35)" },
  Tools: { color: "#06b6d4", glow: "rgba(6,182,212,0.35)" },
};

// ─── Skill detail data ────────────────────────────────────────────────────────
const SKILL_DETAIL = {
  Java: [
    {
      name: "Core Java",
      desc: "Collections, Streams, Java 8+ features. Strong grasp of generics, lambda expressions, and functional interfaces. Used across all backend projects at F1Soft and personal builds.",
    },
    {
      name: "Java EE",
      desc: "JAX-RS, JPA, CDI, JTA transactions. Built MeroShare remittance portal and CASBA corporate banking backend at F1Soft International using full Java EE stack on Tomcat.",
    },
    {
      name: "Spring Boot",
      desc: "REST APIs, dependency injection, auto-configuration. Production integrations at ComplianceQuest — Spring Boot microservice connected to Salesforce via OAuth 2.0 and RabbitMQ.",
    },
    {
      name: "Mockito",
      desc: "TDD unit testing suite at F1Soft. Full service-layer coverage. Wrote tests before code — mock injection, argument captors, verify chains. Reduced regression bugs significantly.",
    },
    {
      name: "JPA / DAO",
      desc: "Entity lifecycle, lazy loading, cascade types. DAO pattern for clean data access separation across Bus Booking, College Management, and F1Soft production systems.",
    },
    {
      name: "Maven",
      desc: "Build lifecycle, dependency management, multi-module projects. All Java EE projects at F1Soft used Maven with custom profiles for dev/staging/production environments.",
    },
  ],
  Python: [
    {
      name: "Scripting",
      desc: "Backend automation scripts for data processing and file management. Comfortable with the standard library, file I/O, and subprocess management.",
    },
    {
      name: "BSc Fundamentals",
      desc: "Data structures and algorithm implementations — sorting, searching, graph traversal. Academic foundation that sharpened computational thinking.",
    },
    {
      name: "Automation",
      desc: "Small CLI utilities for repetitive dev tasks. Script-based PDF post-processing and report generation pipelines.",
    },
  ],
  "ASP.Net Core": [
    {
      name: "MVC Pattern",
      desc: "Tutor Master platform — teacher ranking system, role-based access for students and administrators. Razor views with strongly-typed C# view models and SQL Server backend.",
    },
    {
      name: "Razor Views",
      desc: "Server-rendered UI with partial views, layout inheritance, and tag helpers. Clean separation between controller logic and presentation layer.",
    },
    {
      name: "Entity Framework",
      desc: "Code-first migrations, DbContext configuration, LINQ queries. Database layer for Tutor Master and Employee Salary Calculator projects.",
    },
  ],
  Apex: [
    {
      name: "Apex Classes",
      desc: "Business logic, REST endpoints, SOQL/SOSL/DML at ComplianceQuest. Full Helpdesk System backend written in Apex — case routing, SLA tracking, escalation logic.",
    },
    {
      name: "Triggers",
      desc: "Before/after insert/update triggers. Automated case assignment, field validation, and notification dispatch in the Helpdesk System.",
    },
    {
      name: "Apex REST",
      desc: "Custom REST services exposed to Spring Boot backend. Salesforce acts as both consumer and provider — bidirectional integration with OAuth 2.0 token management.",
    },
    {
      name: "Async Apex",
      desc: "Queueable and Batch Apex for large data volume operations. PDF generation jobs queued via Queueable, status tracked in DynamoDB via Lambda.",
    },
  ],
  LWC: [
    {
      name: "Components",
      desc: "Full Helpdesk System UI built in Lightning Web Components. Case list, detail view, escalation modal, SLA indicator — all custom LWC. Zero AppExchange dependencies.",
    },
    {
      name: "Wire Service",
      desc: "Reactive data binding with @wire and Apex wire adapters. Reduces manual imperative calls — UI stays in sync with Salesforce data automatically.",
    },
    {
      name: "Events",
      desc: "Custom events for inter-component communication. Parent-child and sibling communication patterns across the Helpdesk module.",
    },
  ],
  "Angular 4": [
    {
      name: "Components & Routing",
      desc: "MeroShare remittance portal, CASBA corporate banking UI, Bus Booking frontend. Nested routing, route guards, lazy-loaded feature modules.",
    },
    {
      name: "Services & DI",
      desc: "HTTP client, observable patterns, shared service architecture. Centralised state via singleton services — no NgRx needed at this scale.",
    },
    {
      name: "Lifecycle Hooks",
      desc: "ngOnInit, ngOnDestroy — clean component management at F1Soft. Subscription cleanup on destroy to prevent memory leaks in long-running SPAs.",
    },
    {
      name: "Reactive Forms",
      desc: "FormGroup, FormControl, custom validators. Remittance form at MeroShare had complex async validation against bank API responses.",
    },
  ],
  JavaScript: [
    {
      name: "ES6+ Core",
      desc: "Destructuring, spread, optional chaining, nullish coalescing. Clean modern JS across all frontend projects. No legacy patterns.",
    },
    {
      name: "Async/Await",
      desc: "Promise chains replaced with async/await throughout. Clean error handling with try/catch. Used in Angular service layers and Node scripts.",
    },
    {
      name: "DOM APIs",
      desc: "Direct DOM manipulation for portfolio animations and custom UI interactions. Intersection Observer, MutationObserver, custom event dispatching.",
    },
  ],
  TypeScript: [
    {
      name: "Strict Mode",
      desc: "All Angular 4 projects at F1Soft used TypeScript strict mode. Caught interface mismatches and null errors at compile time — before they reached QA.",
    },
    {
      name: "Generics",
      desc: "Generic service classes, typed HTTP responses. ApiResponse<T> wrapper pattern used consistently across the MeroShare and CASBA Angular apps.",
    },
    {
      name: "Decorators",
      desc: "Custom property and method decorators. Angular's @Component, @Injectable, @Input/@Output patterns mastered through production usage.",
    },
  ],
  "HTML/CSS": [
    {
      name: "Semantic HTML",
      desc: "Accessibility-first markup. Proper heading hierarchy, landmark elements, ARIA labels. Forms with correct input types and labels across all projects.",
    },
    {
      name: "Flexbox & Grid",
      desc: "Complex responsive layouts without frameworks. Production dashboards at F1Soft used CSS Grid for the main layout and Flexbox for components.",
    },
    {
      name: "CSS Variables",
      desc: "Design token system. This portfolio runs entirely on CSS custom properties — theming without any CSS-in-JS runtime overhead.",
    },
  ],
  SOQL: [
    {
      name: "Queries",
      desc: "Parent-child relationship queries, aggregate functions (COUNT, SUM), GROUP BY. All Helpdesk and AS2 Gateway data retrieval written in SOQL.",
    },
    {
      name: "Relationships",
      desc: "Cross-object traversal via dot notation, polymorphic lookups with TYPEOF. ComplianceQuest data model spans 12+ custom objects.",
    },
    {
      name: "Limits",
      desc: "Bulkification patterns to stay within SOQL governor limits. All queries in loops replaced with maps and sets — zero LimitException in production.",
    },
  ],
  Flows: [
    {
      name: "Screen Flows",
      desc: "Guided user input for case escalation at ComplianceQuest. Multi-step wizards with conditional branching based on case type and priority.",
    },
    {
      name: "Record-Triggered Flows",
      desc: "Automation on record create/update. Replaced several Apex triggers where declarative logic was sufficient — simpler to maintain.",
    },
    {
      name: "Scheduled Flows",
      desc: "Time-based automation for SLA breach notifications. Flows run at defined intervals to check case age and escalate to supervisors.",
    },
  ],
  "JAX-RS": [
    {
      name: "REST Services",
      desc: "RESTful endpoints in Java EE. Bus Booking, MeroShare remittance portal, and CASBA integration layer all built with JAX-RS on Tomcat.",
    },
    {
      name: "Filters & Interceptors",
      desc: "Request/response filters for authentication, logging, and CORS. Clean cross-cutting concerns without touching business logic.",
    },
  ],
  SQL: [
    {
      name: "Schema Design",
      desc: "Normalised schemas, FK constraints, indexing strategy. College Management System has 15+ tables with proper relationships and referential integrity.",
    },
    {
      name: "Complex Queries",
      desc: "Multi-join queries, subqueries, window functions. Reporting queries for Tutor Master and Employee Salary Calculator.",
    },
    {
      name: "Stored Procedures",
      desc: "Database-side logic for bulk operations and audit logging in College Management and Tutor Master applications.",
    },
  ],
  PostgreSQL: [
    {
      name: "Relational Design",
      desc: "Normalised schemas, FK constraints, query optimisation with EXPLAIN ANALYZE. Production DB for multiple personal and academic projects.",
    },
    {
      name: "Indexing",
      desc: "B-tree and partial indexes. Query performance tuning for the student management reporting module.",
    },
  ],
  DynamoDB: [
    {
      name: "Document Store",
      desc: "PDF job queue and status tracking in the AWS Lambda pipeline at ComplianceQuest. Stores job metadata, retries, and output S3 keys.",
    },
    {
      name: "Single-Table Design",
      desc: "GSI-based access patterns for efficient lookups by job status, date, and user. Minimal read units by careful key design.",
    },
  ],
  SOSL: [
    {
      name: "Full-Text Search",
      desc: "Cross-object search in the Helpdesk System. Single SOSL query returns Cases, Contacts, and Knowledge Articles simultaneously.",
    },
    {
      name: "RETURNING clause",
      desc: "Field selection and filtering within SOSL results. Scoped searches on specific sObject types with WHERE conditions on returned records.",
    },
  ],
  Docker: [
    {
      name: "Docker Lambda",
      desc: "PDF generation pipeline — Puppeteer containerised in AWS Lambda at ComplianceQuest. Container image built with headless Chrome, deployed via ECR.",
    },
    {
      name: "Compose",
      desc: "Local dev environment setup. Multi-container stacks with Spring Boot, PostgreSQL, and RabbitMQ for local integration testing.",
    },
    {
      name: "ECR / Deployment",
      desc: "Image tagging, push to Elastic Container Registry, Lambda function update via AWS CLI. Full CI deploy script maintained in GitLab.",
    },
  ],
  Git: [
    {
      name: "Branching Strategy",
      desc: "Feature branches, PR workflow, squash merges. Maintained clean commit history across GitHub, GitLab, and BitBucket repositories.",
    },
    {
      name: "Code Review",
      desc: "PR reviews at F1Soft — commented on logic, naming, test coverage. Both author and reviewer across multiple production features.",
    },
    {
      name: "Conflict Resolution",
      desc: "Rebasing, cherry-pick, interactive rebase for clean history. Resolved complex merge conflicts on long-running feature branches.",
    },
  ],
  GitHub: [
    {
      name: "Personal Projects",
      desc: "All personal builds hosted on GitHub. Public repositories for Weather API, Bus Booking, Student Management System.",
    },
    {
      name: "GitHub Actions",
      desc: "Basic CI workflows — build on push, run tests, lint checks. Automated quality gates on personal repositories.",
    },
  ],
  GitLab: [
    {
      name: "CI Pipelines",
      desc: "Build and deployment pipelines for Java EE at F1Soft. Pipeline stages: compile → test → package → deploy to Tomcat staging.",
    },
    {
      name: "MR Workflow",
      desc: "Merge request reviews, inline comments, approval gates. Standard team workflow at F1Soft International.",
    },
  ],
  BitBucket: [
    {
      name: "Atlassian Stack",
      desc: "Jira-integrated source control at F1Soft International. Commits linked to Jira tickets — full traceability from code to requirement.",
    },
    {
      name: "Pipelines",
      desc: "BitBucket Pipelines for automated builds. Parallel test execution configured to reduce pipeline time.",
    },
  ],
  Jira: [
    {
      name: "Kanban",
      desc: "Sprint planning, ticket management, backlog grooming at F1Soft. Maintained the board daily — moved cards, logged time, updated estimates.",
    },
    {
      name: "Epics & Stories",
      desc: "Broke down features into stories and subtasks. SME Registration Module was a 3-sprint epic decomposed into 14 stories.",
    },
  ],
  Postman: [
    {
      name: "API Testing",
      desc: "Collection-based REST testing across all backend projects. Pre-request scripts for auth token injection, environment variables for base URLs.",
    },
    {
      name: "Newman / CI",
      desc: "Postman collections run via Newman in CI pipeline. Automated API regression on every GitLab merge to staging branch.",
    },
  ],
  Maven: [
    {
      name: "Build Lifecycle",
      desc: "Clean, compile, test, package, install, deploy. Multi-module POM structure for F1Soft projects with shared parent configuration.",
    },
    {
      name: "Dependency Management",
      desc: "BOM imports, version conflict resolution, scope management. Kept transitive dependency tree clean across 5+ Java EE modules.",
    },
  ],
  Tomcat: [
    {
      name: "Servlet Container",
      desc: "Deployment target for Java EE applications at F1Soft. WAR deployments, context configuration, JNDI datasource setup.",
    },
    {
      name: "Performance Tuning",
      desc: "Thread pool configuration, connector settings, JVM heap tuning for production deployments at F1Soft.",
    },
  ],
  RabbitMQ: [
    {
      name: "Message Broker",
      desc: "Async job queue at ComplianceQuest — decouples PDF generation trigger from Salesforce. Fire-and-forget pattern with durable queues.",
    },
    {
      name: "Dead Letter Queue",
      desc: "DLQ configuration for failed PDF jobs. Messages that exceed retry limit routed to DLQ and alerted via CloudWatch.",
    },
  ],
  JWT: [
    {
      name: "Auth Tokens",
      desc: "Stateless authentication in Spring Boot APIs and Salesforce integrations. Signed JWTs with expiry, refresh token rotation.",
    },
    {
      name: "OAuth 2.0 Flow",
      desc: "Full OAuth 2.0 connected app configuration in Salesforce. JWT bearer flow used for server-to-server Spring Boot integration at ComplianceQuest.",
    },
  ],
};

// ─── The overlay with fly-from-source mechanic ────────────────────────────────
function SkillOverlay({ skill, category, onClose }) {
  const curtainRef = useRef(null);
  const headerRef = useRef(null);
  const overlayRef = useRef(null);
  const scrollAreaRef = useRef(null);
  const sourceRefs = useRef([]);
  const destRefs = useRef([]);
  const descRefs = useRef([]);
  const flyRefs = useRef([]);
  const stRefs = useRef([]);

  const accent = CATEGORY_COLORS[category] || CATEGORY_COLORS.Backend;
  const cards = SKILL_DETAIL[skill] || [
    { name: skill, desc: "Production experience across multiple projects." },
  ];

  // ── Lock ALL scroll (Lenis + native body) while overlay is open ──────────
  useEffect(() => {
    window.__lockScroll?.();
    return () => {
      window.__unlockScroll?.();
    };
  }, []);

  // ── Curtain entry ─────────────────────────────────────────────────────────
  useEffect(() => {
    gsap.set(curtainRef.current, { clipPath: "inset(0 0 100% 0)" });
    gsap.set(headerRef.current, { opacity: 0, y: 24 });

    const tl = gsap.timeline();
    tl.to(curtainRef.current, {
      clipPath: "inset(0 0 0% 0)",
      duration: 0.8,
      ease: "power3.inOut",
    });
    tl.to(
      headerRef.current,
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      0.5,
    );
  }, []);

  // ── Build scroll-scrub fly animations ────────────────────────────────────
  useEffect(() => {
    const scroller = scrollAreaRef.current;
    if (!scroller) return;

    flyRefs.current.forEach((el) => {
      if (el) gsap.set(el, { display: "none", opacity: 0 });
    });
    sourceRefs.current.forEach((el) => {
      if (el) gsap.set(el, { opacity: 1 });
    });
    descRefs.current.forEach((el, i) => {
      if (el) gsap.set(el, { opacity: 0, x: i % 2 === 0 ? 40 : -40 });
    });

    cards.forEach((_, i) => {
      const srcEl = sourceRefs.current[i];
      const dstEl = destRefs.current[i];
      const flyEl = flyRefs.current[i];
      const descEl = descRefs.current[i];
      if (!srcEl || !dstEl || !flyEl || !descEl) return;

      const dstNameEl = dstEl.querySelector("[data-dest-name]");
      if (dstNameEl) gsap.set(dstNameEl, { opacity: 0 });

      let srcSnapshot = null;

      const snapSource = () => {
        const r = srcEl.getBoundingClientRect();
        srcSnapshot = {
          top: r.top,
          left: r.left,
          width: r.width,
          height: r.height,
        };
        gsap.set(flyEl, {
          position: "fixed",
          top: srcSnapshot.top,
          left: srcSnapshot.left,
          width: srcSnapshot.width,
          height: srcSnapshot.height,
          display: "flex",
          opacity: 1,
          zIndex: 9999,
          pointerEvents: "none",
        });
        gsap.set(srcEl, { opacity: 0 });
      };

      const st = ScrollTrigger.create({
        trigger: dstEl,
        scroller: scroller,
        start: "top 70%",
        end: "top 20%",
        scrub: 0.6,
        onEnter: () => {
          snapSource();
        },
        onUpdate: (self) => {
          const p = self.progress;
          const dstR = dstEl.getBoundingClientRect();
          const src =
            srcSnapshot ||
            (() => {
              snapSource();
              return srcSnapshot;
            })();

          if (p < 1) {
            gsap.set(flyEl, {
              display: "flex",
              opacity: 1,
              top: src.top + (dstR.top - src.top) * p,
              left: src.left + (dstR.left - src.left) * p,
              width: src.width + (dstR.width - src.width) * p,
              height: src.height + (dstR.height - src.height) * p,
            });
            gsap.set(srcEl, { opacity: Math.max(0, 1 - p * 4) });
            if (dstNameEl) gsap.set(dstNameEl, { opacity: 0 });
          } else {
            gsap.set(flyEl, { display: "none", opacity: 0 });
            gsap.set(srcEl, { opacity: 0 });
            if (dstNameEl) gsap.set(dstNameEl, { opacity: 1 });
          }

          gsap.set(dstEl, {
            borderColor: `${accent.color}${Math.round(Math.min(p, 1) * 136)
              .toString(16)
              .padStart(2, "0")}`,
            background: `${accent.color}${Math.round(Math.min(p, 1) * 12)
              .toString(16)
              .padStart(2, "0")}`,
          });

          const descP = Math.min(1, Math.max(0, (p - 0.4) / 0.6));
          gsap.set(descEl, {
            opacity: descP,
            x: (i % 2 === 0 ? 40 : -40) * (1 - descP),
          });
        },
        onLeaveBack: () => {
          srcSnapshot = null;
          gsap.set(srcEl, { opacity: 1 });
          gsap.set(flyEl, { display: "none", opacity: 0 });
          if (dstNameEl) gsap.set(dstNameEl, { opacity: 0 });
          gsap.set(descEl, { opacity: 0, x: i % 2 === 0 ? 40 : -40 });
          gsap.set(dstEl, {
            borderColor: `${accent.color}22`,
            background: "transparent",
          });
        },
      });

      stRefs.current[i] = st;
    });

    return () => {
      stRefs.current.forEach((st) => st?.kill());
    };
  }, [cards, accent]);

  // ── Close handler — restore body scroll before unmounting ─────────────────
  const handleClose = useCallback(() => {
    gsap.to(curtainRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: onClose,
    });
  }, [onClose]);

  // ── ESC key ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [handleClose]);

  return (
    <div
      ref={overlayRef}
      style={{ position: "fixed", inset: 0, zIndex: 5000 }}
      onWheel={(e) => e.stopPropagation()}
    >
      {/* Curtain */}
      <div
        ref={curtainRef}
        style={{
          position: "absolute",
          inset: 0,
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          clipPath: "inset(0 0 100% 0)",
          overflow: "hidden",
        }}
      >
        {/* ── ESC button — red, prominent, impossible to miss ── */}
        <button
          onClick={handleClose}
          data-hover
          style={{
            position: "absolute",
            top: 24,
            right: 36,
            background: "rgba(255,50,50,0.08)",
            border: "1.5px solid rgba(255,50,50,0.5)",
            borderRadius: 8,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            letterSpacing: 4,
            color: "#ff5555",
            textTransform: "uppercase",
            cursor: "none",
            zIndex: 10,
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            transition: "all 0.2s ease",
            boxShadow: "0 0 20px rgba(255,50,50,0.15)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,50,50,0.18)";
            e.currentTarget.style.boxShadow = "0 0 30px rgba(255,50,50,0.35)";
            e.currentTarget.style.borderColor = "#ff5555";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,50,50,0.08)";
            e.currentTarget.style.boxShadow = "0 0 20px rgba(255,50,50,0.15)";
            e.currentTarget.style.borderColor = "rgba(255,50,50,0.5)";
          }}
        >
          {/* Pulsing red dot */}
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#ff5555",
              display: "inline-block",
              boxShadow: "0 0 8px #ff5555",
              animation: "escpulse 1.2s ease-in-out infinite",
              flexShrink: 0,
            }}
          />
          press ESC to close ✕
          <style>{`
            @keyframes escpulse {
              0%,100% { opacity:1; transform:scale(1); }
              50% { opacity:0.4; transform:scale(0.7); }
            }
          `}</style>
        </button>

        {/* Header */}
        <div
          ref={headerRef}
          style={{
            padding: "clamp(56px,7vw,88px) clamp(32px,6vw,100px) 24px",
            flexShrink: 0,
            opacity: 0,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: 4,
              color: accent.color,
              textTransform: "uppercase",
              marginBottom: 8,
              textShadow: `0 0 12px ${accent.glow}`,
            }}
          >
            {category}
          </p>
          <h2
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "clamp(2.6rem,6vw,5.5rem)",
              fontWeight: 900,
              color: "var(--white)",
              letterSpacing: -3,
              lineHeight: 0.92,
              margin: 0,
            }}
          >
            {skill}
          </h2>
        </div>

        {/* Thin accent rule */}
        <div
          style={{
            height: 1,
            flexShrink: 0,
            margin: "0 clamp(32px,6vw,100px) 0",
            background: `linear-gradient(to right, ${accent.color}88, transparent)`,
          }}
        />

        {/* ── Scroll area ─────────────────────────────────────────────────── */}
        <div
          ref={scrollAreaRef}
          className="no-scrollbar"
          style={{
            flex: 1,
            overflowY: "auto",
            overscrollBehavior: "contain",
            padding: "clamp(28px,4vw,48px) clamp(32px,6vw,100px) 120px",
          }}
        >
          {/* Source grid */}
          <div style={{ marginBottom: "clamp(40px,6vw,72px)" }}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: 4,
                color: `${accent.color}88`,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              scroll to place each skill ↓
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              {cards.map((card, i) => (
                <div
                  key={i}
                  ref={(el) => (sourceRefs.current[i] = el)}
                  style={{
                    border: `1.5px solid ${accent.color}55`,
                    borderRadius: 16,
                    padding: "18px 26px",
                    background: `${accent.color}0c`,
                    minWidth: 160,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      letterSpacing: 3,
                      color: `${accent.color}77`,
                      textTransform: "uppercase",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "clamp(12px,1.1vw,15px)",
                      fontWeight: 700,
                      color: "var(--white)",
                      letterSpacing: 0.5,
                    }}
                  >
                    {card.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: 1,
              background: `linear-gradient(to right, transparent, ${accent.color}33, transparent)`,
              marginBottom: "clamp(40px,6vw,72px)",
            }}
          />

          {/* Destination rows */}
          {cards.map((card, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "clamp(24px,4vw,72px)",
                  alignItems: "center",
                  marginBottom: "clamp(48px,7vw,96px)",
                  direction: isLeft ? "ltr" : "rtl",
                }}
              >
                <div
                  ref={(el) => (destRefs.current[i] = el)}
                  style={{
                    direction: "ltr",
                    border: `1.5px solid ${accent.color}22`,
                    borderRadius: 20,
                    padding: "clamp(28px,3.5vw,48px) clamp(24px,3vw,40px)",
                    background: "transparent",
                    position: "relative",
                    overflow: "hidden",
                    minHeight: 130,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: -40,
                      [isLeft ? "left" : "right"]: -40,
                      width: 140,
                      height: 140,
                      borderRadius: "50%",
                      background: `radial-gradient(circle, ${accent.glow} 0%, transparent 70%)`,
                      pointerEvents: "none",
                      opacity: 0.5,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "clamp(2.5rem,5vw,4rem)",
                      fontWeight: 900,
                      color: `${accent.color}10`,
                      lineHeight: 1,
                      position: "absolute",
                      bottom: 12,
                      right: 16,
                      userSelect: "none",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    data-dest-name
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "clamp(1.1rem,2vw,1.6rem)",
                      fontWeight: 800,
                      color: "var(--white)",
                      letterSpacing: -0.5,
                      lineHeight: 1.1,
                      opacity: 0,
                      position: "relative",
                      textShadow: `0 0 24px ${accent.glow}`,
                    }}
                  >
                    {card.name}
                  </span>
                </div>

                <div
                  ref={(el) => (descRefs.current[i] = el)}
                  style={{ direction: "ltr", opacity: 0 }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "clamp(11px,1.05vw,13px)",
                      lineHeight: 1.9,
                      color: "var(--gray-light)",
                      margin: 0,
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}

          {/* End marker */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              borderTop: `1px solid ${accent.color}22`,
              paddingTop: 32,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: accent.color,
                boxShadow: `0 0 10px ${accent.glow}`,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: 4,
                color: `${accent.color}55`,
                textTransform: "uppercase",
              }}
            >
              end of {skill}
            </span>
          </div>
        </div>
      </div>

      {/* Fly clones */}
      {cards.map((card, i) => (
        <div
          key={i}
          ref={(el) => (flyRefs.current[i] = el)}
          style={{
            display: "none",
            border: `1.5px solid ${accent.color}88`,
            borderRadius: 16,
            background: `${accent.color}18`,
            padding: "18px 26px",
            pointerEvents: "none",
            zIndex: 9999,
            boxShadow: `0 8px 32px ${accent.glow}, 0 2px 8px rgba(0,0,0,0.5)`,
            flexDirection: "column",
            gap: 6,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 9,
              letterSpacing: 3,
              color: `${accent.color}99`,
              textTransform: "uppercase",
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "clamp(12px,1.1vw,15px)",
              fontWeight: 700,
              color: "var(--white)",
              letterSpacing: 0.5,
            }}
          >
            {card.name}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Skill pill ───────────────────────────────────────────────────────────────
function SkillPill({ skill, category, onOpen }) {
  const accent = CATEGORY_COLORS[category] || CATEGORY_COLORS.Backend;
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={() => onOpen(skill, category)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-hover
      style={{
        background: hov ? `${accent.color}18` : `${accent.color}08`,
        border: `1.5px solid ${hov ? accent.color : `${accent.color}44`}`,
        borderRadius: 100,
        padding: "10px 22px",
        fontFamily: "var(--font-mono)",
        fontSize: "clamp(11px,1vw,13px)",
        fontWeight: 700,
        color: hov ? accent.color : "var(--white)",
        letterSpacing: 1.5,
        cursor: "none",
        transition: "all 0.2s ease",
        textTransform: "uppercase",
        boxShadow: hov ? `0 0 16px ${accent.glow}` : "none",
        textShadow: hov ? `0 0 10px ${accent.glow}` : "none",
        whiteSpace: "nowrap",
      }}
    >
      {skill}
    </button>
  );
}

// ─── Category card ────────────────────────────────────────────────────────────
function CategoryCard({ category, items, onOpen }) {
  const cardRef = useRef(null);
  const pillsRef = useRef(null);
  const accent = CATEGORY_COLORS[category] || CATEGORY_COLORS.Backend;
  const [hov, setHov] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(cardRef.current, { opacity: 0, y: 40 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
      tl.to(cardRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      });
      const pills = pillsRef.current?.querySelectorAll("button");
      if (pills?.length) {
        tl.fromTo(
          pills,
          { opacity: 0, y: 14, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            ease: "back.out(1.5)",
            stagger: 0.055,
          },
          0.18,
        );
      }
    }, cardRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `1.5px solid ${hov ? `${accent.color}55` : `${accent.color}22`}`,
        borderRadius: 24,
        padding: "clamp(24px,3vw,36px) clamp(20px,3vw,32px)",
        background: hov ? `${accent.color}06` : "transparent",
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.3s, background 0.3s",
        opacity: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -40,
          left: -40,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${hov ? accent.glow : "transparent"} 0%, transparent 70%)`,
          pointerEvents: "none",
          transition: "background 0.4s",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: accent.color,
            boxShadow: `0 0 10px ${accent.glow}`,
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: 5,
            color: accent.color,
            textTransform: "uppercase",
            textShadow: `0 0 8px ${accent.glow}`,
          }}
        >
          {category}
        </span>
        <div
          style={{
            flex: 1,
            height: 1,
            background: `linear-gradient(to right, ${accent.color}33, transparent)`,
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            letterSpacing: 2,
            color: `${accent.color}55`,
            textTransform: "uppercase",
          }}
        >
          {items.length} skills
        </span>
      </div>
      <div
        ref={pillsRef}
        style={{ display: "flex", flexWrap: "wrap", gap: 10 }}
      >
        {items.map((skill) => (
          <SkillPill
            key={skill}
            skill={skill}
            category={category}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function SkillsSection() {
  const sectionRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const [overlay, setOverlay] = useState(null);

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
        { opacity: 0, y: 16, letterSpacing: "12px" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "4px",
          duration: 0.7,
          ease: "power2.out",
        },
      );
      const letters = titleRef.current?.querySelectorAll("[data-letter]");
      if (letters?.length) {
        tl.fromTo(
          letters,
          { opacity: 0, y: -50, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.6,
            ease: "back.out(1.4)",
            stagger: 0.055,
          },
          0.15,
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="section"
        style={{
          background: "var(--bg)",
          paddingBottom: "clamp(80px,10vw,140px)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding:
              "clamp(80px,10vw,140px) clamp(24px,5vw,80px) clamp(40px,6vw,64px)",
          }}
        >
          <p ref={labelRef} className="section-label" style={{ opacity: 0 }}>
            What I work with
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
            {"SKILLS".split("").map((ch, i) => (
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
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: 3,
              color: "var(--gray)",
              textTransform: "uppercase",
              marginTop: 28,
            }}
          >
            click any skill to explore →
          </p>
        </div>

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 clamp(24px,5vw,80px)",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(100%, 460px), 1fr))",
            gap: "clamp(16px,2.5vw,28px)",
          }}
        >
          {skills.map((group) => (
            <CategoryCard
              key={group.category}
              category={group.category}
              items={group.items}
              onOpen={(skill, cat) => setOverlay({ skill, cat })}
            />
          ))}
        </div>
      </section>

      {overlay && (
        <SkillOverlay
          skill={overlay.skill}
          category={overlay.cat}
          onClose={() => setOverlay(null)}
        />
      )}
    </>
  );
}
