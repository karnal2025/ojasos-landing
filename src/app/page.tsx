"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Visual AI", href: "#visual-ai" },
  { label: "News Engine", href: "#news" },
  { label: "For Teams", href: "#b2b" },
  { label: "Contact", href: "#contact" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#030712] text-slate-50">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HighlightStrip />
        <FeatureSection />
        <VisualAISection />
        <UseCasesSection />
        <NewsSection />
        <B2BSection />
        <ArchitectureSection />
      </main>
      <Footer />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* HEADER                                                             */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-black/70 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 sm:h-10 sm:w-10">
            <Image
              src="/ojasos-ico.png" // public/ojasos-ico.png
              alt="OjasOS logo"
              fill
              sizes="40px"
              className="rounded-full shadow-md"
            />
          </div>
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 via-emerald-300 to-indigo-400 bg-clip-text text-transparent">
            OjasOS
          </span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-200">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-emerald-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <Link
            href="#b2b"
            className="hidden sm:inline-flex items-center rounded-xl border border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-900 transition-colors"
          >
            For Business
          </Link>
          <Link
            href="https://app.ojasos.com"
            className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 shadow-md hover:brightness-110 transition"
          >
            Launch App
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* HERO SECTION                                                       */
/* ------------------------------------------------------------------ */

function HeroSection() {
  return (
    <section className="pt-24 md:pt-28 pb-16 relative overflow-hidden">
      {/* Background aura */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-80 w-80 bg-blue-500/25 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-16 h-80 w-80 bg-emerald-400/25 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.18)_0,_transparent_55%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-10 items-center">
        {/* Left side content */}
        <div className="flex-1">
          <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 border border-slate-700 text-slate-200 px-3 py-1 text-[11px] font-medium mb-4">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Visual Reasoning • India-first AI OS
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight">
            The AI that{" "}
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
              draws your thoughts
            </span>{" "}
            and digests your world.
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 max-w-xl">
            OjasOS is a Visual Intelligence Operating System that turns text,
            PDFs, images, and Indian news into diagrams, charts, 3D STEM
            visuals, and calm knowledge — for individuals and teams.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="https://app.ojasos.com"
              className="inline-flex items-center rounded-2xl bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 px-6 py-3 text-sm md:text-base font-semibold text-slate-950 shadow-lg hover:brightness-110 transition"
            >
              Start using OjasOS
            </Link>
            <a
              href="#features"
              className="inline-flex items-center rounded-2xl border border-slate-700 px-5 py-3 text-xs sm:text-sm font-medium text-slate-100 hover:bg-slate-900/70 transition-colors"
            >
              See how it works
            </a>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 max-w-md text-[11px] sm:text-xs text-slate-300">
            <Stat label="Curated sources" value="300+ India-native" />
            <Stat label="Visual modes" value="Diagrams • Charts • 3D" />
            <Stat label="Segments" value="Retail • Teams • B2B" />
          </div>
        </div>

        {/* Right side 3D stack */}
        <div className="flex-1 w-full">
          <Interactive3DStack />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] text-slate-500 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-xs sm:text-sm font-semibold text-slate-100">
        {value}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3D CARD STACK                                                      */
/* ------------------------------------------------------------------ */

function Interactive3DStack() {
  const [rotation, setRotation] = useState({ x: 10, y: -12 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      // Softer rotation so text readable rahe
      const rotateY = (x - 0.5) * 18;
      const rotateX = (0.5 - y) * 12;
      setRotation({ x: rotateX, y: rotateY });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 10, y: -12 });
  }, []);

  return (
    <div
      className="w-full h-[260px] sm:h-[320px] md:h-[360px] flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative w-full max-w-md"
        style={{ perspective: "1200px" }}
      >
        <div
          className="relative w-full h-full rounded-3xl border border-slate-800 bg-slate-950/70 shadow-2xl overflow-visible"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transition: "transform 120ms ease-out",
          }}
        >
          {/* News layer */}
          <div
            className="absolute -left-6 top-7 w-40 sm:w-44 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-xl p-3 backdrop-blur"
            style={{ transform: "translateZ(30px)" }}
          >
            <p className="text-[10px] text-slate-400 mb-1">
              News • Legal • Finance
            </p>
            <p className="text-xs text-slate-50 leading-snug">
              RBI policy, SEBI circulars, PIB releases — calm feeds every 30
              min.
            </p>
          </div>

          {/* Diagram layer */}
          <div
            className="absolute right-0 -top-6 w-40 sm:w-44 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-xl p-3 backdrop-blur"
            style={{ transform: "translateZ(55px)" }}
          >
            <p className="text-[10px] text-emerald-300 mb-1">
              Text → Diagram
            </p>
            <p className="text-xs text-slate-50 leading-snug">
              “Explain this circular as a 4-step flowchart.”
            </p>
          </div>

          {/* Central OS window */}
          <div
            className="absolute inset-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-700 p-4 flex flex-col gap-3 shadow-xl backdrop-blur"
            style={{ transform: "translateZ(80px)" }}
          >
            <div className="flex items-center justify-between text-[11px] text-slate-300">
              <span>OjasOS • Visual Reasoning</span>
              <span className="rounded-full border border-slate-700 px-2 py-0.5">
                Chat • Docs • Visual
              </span>
            </div>

            <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2 text-[11px]">
              <p className="text-emerald-300">
                User:{" "}
                <span className="text-slate-50">
                  “Summarize this PDF and show a diagram of the process.”
                </span>
              </p>
              <p className="text-sky-300">
                OjasOS: 1) Read PDF 2) Extract steps 3) Generate Mermaid diagram
                4) Save to memory.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-300">
              <Badge>Curated news</Badge>
              <Badge>STEM visuals</Badge>
              <Badge>RAG memory</Badge>
            </div>
          </div>

          {/* 3D STEM tile */}
          <div
            className="absolute -bottom-6 right-3 w-40 sm:w-44 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-xl p-3 backdrop-blur"
            style={{ transform: "translateZ(45px)" }}
          >
            <p className="text-[10px] text-sky-300 mb-1">3D STEM</p>
            <p className="text-xs text-slate-50 leading-snug">
              Organic molecule visualized in seconds from simple text.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 px-2 py-1">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* STRIP BELOW HERO                                                   */
/* ------------------------------------------------------------------ */

function HighlightStrip() {
  const items = [
    "AI chat with long-term memory",
    "300+ curated Indian sources",
    "Text → diagrams, charts, molecules",
    "PDF & image understanding",
    "Ready for B2B & teams",
  ];
  return (
    <section className="border-y border-slate-800 bg-slate-950/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 text-[11px] sm:text-xs text-slate-300 flex flex-wrap gap-3 items-center justify-center">
        {items.map((item) => (
          <div
            key={item}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-700"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FEATURES                                                           */
/* ------------------------------------------------------------------ */

function FeatureSection() {
  const features = [
    {
      title: "Curated India news",
      desc: "Government, regulators, exams, MSME & regional feeds — cleaned and categorized into General, Legal, Finance, Exams, and more.",
    },
    {
      title: "Chat that remembers",
      desc: "Long-term threads across ChatFreely, LawWise, and WriteWise, so your thinking stays continuous instead of scattered.",
    },
    {
      title: "Serious Document AI",
      desc: "PDFs, scans, and images of circulars, judgments, or notes — summarized, cross-linked, and ready for follow-up questions.",
    },
    {
      title: "Visual reasoning built-in",
      desc: "Ideas become diagrams, system maps, UML-like flows, and charts without leaving your OjasOS screen.",
    },
    {
      title: "STEM and beyond",
      desc: "3D-friendly output for molecules and structures, so science is something you can see, not just read.",
    },
    {
      title: "Ready to grow with you",
      desc: "Separation of engine and app layers means future verticals and B2B tenants don’t break your core OS.",
    },
  ];

  return (
    <section id="features" className="py-16 md:py-20 bg-[#030712]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          One OS for news, documents, and diagrams.
        </h2>
        <p className="mt-3 text-center text-slate-300 max-w-3xl mx-auto text-sm md:text-base">
          OjasOS gives you one place where your inputs and outputs stay together
          — instead of jumping between apps.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-sm"
            >
              <h3 className="font-semibold text-sm md:text-base mb-2 text-slate-50">
                {f.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VISUAL AI SECTION                                                  */
/* ------------------------------------------------------------------ */

function VisualAISection() {
  const cards = [
    {
      title: "Text → diagrams",
      desc: "Mermaid-style diagrams, architecture flows, and logic maps straight from natural language prompts.",
    },
    {
      title: "Text → charts & math",
      desc: "Explain financial or exam data through simple charts and math visuals instead of raw numbers.",
    },
    {
      title: "Text → 3D STEM",
      desc: "Visualize chemistry or physics concepts with structures that make sense in 3D.",
    },
  ];

  return (
    <section id="visual-ai" className="py-16 md:py-20 bg-[#020617]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Visual Intelligence, not just text.
        </h2>
        <p className="mt-3 text-center text-slate-300 max-w-3xl mx-auto text-sm md:text-base">
          OjasOS is for people who think in shapes, flows, and movement — not
          only paragraphs.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl bg-slate-950/80 border border-slate-800 p-5"
            >
              <h3 className="font-semibold mb-2 text-sm md:text-base">
                {c.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-300">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* NEWS SECTION                                                       */
/* ------------------------------------------------------------------ */

function NewsSection() {
  return (
    <section id="news" className="py-16 md:py-20 bg-[#030712]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          India-first news brain, built into the OS.
        </h2>
        <p className="mt-3 text-center text-slate-300 max-w-3xl mx-auto text-sm md:text-base">
          300+ sources, carefully ingested and digested by schedulers — so your
          feed stays contextual instead of chaotic.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3 text-xs md:text-sm text-slate-200">
          <TagCard
            title="Government & policy"
            items={["PIB", "Ministry sites", "Notifications", "Acts & rules"]}
          />
          <TagCard
            title="Money & markets"
            items={["RBI", "SEBI", "NSE/BSE via curated picks", "Sector shifts"]}
          />
          <TagCard
            title="Learning & work"
            items={[
              "Exams",
              "MSME & trade",
              "Regional DIPR",
              "Education updates",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function TagCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
      <h3 className="font-semibold mb-2 text-slate-50 text-sm md:text-base">
        {title}
      </h3>
      <ul className="space-y-1 text-slate-300">
        {items.map((i) => (
          <li key={i}>• {i}</li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* USE CASES                                                          */
/* ------------------------------------------------------------------ */

function UseCasesSection() {
  const cases = [
    {
      title: "Students & exam aspirants",
      desc: "UPSC, JEE, NEET, banking, SSC, CA/CS — news, policy, and PDFs converted into notes, diagrams, and summaries.",
    },
    {
      title: "CA / CS / legal professionals",
      desc: "RBI circulars, SEBI updates, judgments, and notifications digested with cross-linked chat and visual flows.",
    },
    {
      title: "Finance & market people",
      desc: "Macro news, circulars, and sector updates summarized with charts and simple explanations for decision-making.",
    },
    {
      title: "MSME owners & operators",
      desc: "Trade, MSME, and regional updates turned into clear action points instead of noisy headlines.",
    },
    {
      title: "Developers & product teams",
      desc: "System ideas become architecture diagrams, flows, and written specs inside the same AI workspace.",
    },
    {
      title: "Researchers & policy teams",
      desc: "Government data, circulars, and regional sources organized into a single searchable, explainable OS.",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-[#020617] border-y border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Who is OjasOS for?
        </h2>
        <p className="mt-3 text-center text-slate-300 max-w-3xl mx-auto text-sm md:text-base">
          Anyone who works with knowledge, news, or documents — and wants an AI
          OS that thinks in structure, not just answers.
        </p>

        {/* Language support line */}
        <p className="mt-4 text-center text-[11px] sm:text-xs text-slate-400">
          Works great with{" "}
          <span className="text-slate-100 font-medium">English</span> and{" "}
          <span className="text-slate-100 font-medium">Hinglish</span> input.
          Simple Hindi + mixed language queries are also supported by the AI.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5"
            >
              <h3 className="font-semibold mb-2 text-sm md:text-base text-slate-50">
                {c.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-300">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* B2B / TEAMS                                                        */
/* ------------------------------------------------------------------ */

function B2BSection() {
  const points = [
    "API-first backend at api.ojasos.com for clean integration.",
    "Separate app surface at app.ojasos.com, so UX and engine remain decoupled.",
    "Per-tenant or per-firm space possible for CA, law, or research teams.",
    "Curated India feeds that can be narrowed to a domain or state.",
    "Future SDKs planned for developers who want to build on top of the engine.",
  ];

  return (
    <section
      id="b2b"
      className="py-16 md:py-20 bg-[#020617] border-y border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold">
              For teams, firms, and builders.
            </h2>
            <p className="mt-3 text-slate-300 text-sm md:text-base">
              Under the hood, OjasOS is architected like infrastructure — ready
              for partnerships, pilots, and white-label work where India-first
              intelligence is essential.
            </p>

            <ul className="mt-6 space-y-2 text-xs md:text-sm text-slate-200">
              {points.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3 text-[11px] sm:text-xs">
              <span className="inline-flex items-center rounded-full border border-emerald-400/60 px-3 py-1 bg-emerald-500/10 text-emerald-200">
                CA / CS / legal offices
              </span>
              <span className="inline-flex items-center rounded-full border border-blue-400/60 px-3 py-1 bg-blue-500/10 text-blue-200">
                India-first SaaS companies
              </span>
              <span className="inline-flex items-center rounded-full border border-slate-500 px-3 py-1 bg-slate-900 text-slate-200">
                Research & policy groups
              </span>
            </div>
          </div>

          {/* Contact card */}
          <div className="w-full lg:w-[320px]">
            <div className="rounded-2xl border border-slate-700 bg-slate-950/90 p-5 shadow-xl">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
                Business contact
              </p>
              <p className="mt-2 text-sm text-slate-50">
                For B2B conversations, pilots, or deeper integration:
              </p>
              <div className="mt-4 space-y-2 text-xs text-slate-200">
                <p>
                  General:{" "}
                  <span className="font-mono bg-slate-900 px-1.5 py-0.5 rounded">
                    info@ojasos.com
                  </span>
                </p>
                <p>
                  Business / B2B:{" "}
                  <span className="font-mono bg-slate-900 px-1.5 py-0.5 rounded">
                    business@ojasos.com
                  </span>
                </p>
                <p>
                  Support:{" "}
                  <span className="font-mono bg-slate-900 px-1.5 py-0.5 rounded">
                    support@ojasos.com
                  </span>
                </p>
              </div>
              <Link
                href="mailto:business@ojasos.com"
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:brightness-110 transition"
              >
                Reach out for B2B
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ARCHITECTURE STRIP                                                 */
/* ------------------------------------------------------------------ */

function ArchitectureSection() {
  return (
    <section className="py-16 md:py-20 bg-[#030712]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Calm on top, structured below.
        </h2>
        <p className="mt-3 text-center text-slate-300 max-w-3xl mx-auto text-sm md:text-base">
          OjasOS is designed like an operating system: an engine layer, an app
          layer, and a clean future layer for whatever comes next.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3 text-[11px] sm:text-xs">
          <ArchCard
            title="Engine layer"
            lines={[
              "FastAPI at api.ojasos.com",
              "Schedulers for ingestion & digestion",
              "RAG, memory, and news indices",
            ]}
          />
          <ArchCard
            title="App layer"
            lines={[
              "ChatFreely • LawWise • WriteWise",
              "News & category screens",
              "Visual canvas & diagram surface",
            ]}
          />
          <ArchCard
            title="Expansion layer"
            lines={[
              "Future SDKs & plugins",
              "Per-tenant B2B spaces",
              "New domains without new chaos",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function ArchCard({
  title,
  lines,
}: {
  title: string;
  lines: string[];
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
      <p className="font-semibold text-slate-50 mb-2 text-xs sm:text-sm">
        {title}
      </p>
      <ul className="space-y-1 text-slate-300">
        {lines.map((l) => (
          <li key={l}>• {l}</li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FOOTER                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  const social = [
    { name: "LinkedIn", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "Twitter (X)", href: "#" },
    { name: "Facebook", href: "#" },
    { name: "Reddit", href: "#" },
  ];

  return (
    <footer
      id="contact"
      className="bg-black text-slate-200 py-10 mt-4 border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="font-semibold text-sm sm:text-base">
              OjasOS – Visual Intelligence for India and the world.
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              © {new Date().getFullYear()} OjasOS. All rights reserved.
            </p>
            <p className="text-[11px] text-slate-400 mt-2">
              Business contact:{" "}
              <span className="font-mono bg-slate-900 px-1.5 py-0.5 rounded">
                business@ojasos.com
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] sm:text-xs">
            {social.map((s) => (
              <a
                key={s.name}
                href={s.href}
                className="inline-flex items-center justify-center rounded-full border border-slate-600 px-3 py-1 hover:bg-slate-900 transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
