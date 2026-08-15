import { useEffect, useRef } from "react";
import { ChromeBeads, ChromeWave, LightStreaks, Ribbon, Spark } from "./art";

/* ---------------------------------------------------------------- nav */

const NAV_LINKS = [
  { href: "#profile", label: "PROFILE" },
  { href: "#reels", label: "REELS" },
  { href: "#contact", label: "CONTACT" },
];

export function Nav() {
  return (
    <header
      data-nav
      className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-5 transition-[background-color,border-color] duration-500 md:h-20 md:px-10"
    >
      <a href="#hero" className="flex items-center gap-3" aria-label="Allam Ghaben, top of page">
        <span className="font-arabic text-2xl leading-none text-ink">ع</span>
        <span className="font-mono-site text-[10px] font-medium tracking-[0.28em] text-ink md:text-[11px]">
          ALLAM GHABEN
        </span>
      </a>

      {/* Desktop: the full index. Mobile: one destination, so the bar never
          overflows and never needs a drawer. */}
      <nav className="hidden items-center gap-8 md:flex">
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="font-mono-site border-b border-transparent pb-1 text-[11px] tracking-[0.26em] text-ink-dim transition-colors hover:border-b-[var(--blue)] hover:text-ink"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <a
        href="https://www.instagram.com/_3a1m/"
        target="_blank"
        rel="noreferrer"
        className="font-mono-site flex min-h-11 items-center text-[10px] tracking-[0.26em] text-ink md:hidden"
      >
        IG ↗
      </a>
    </header>
  );
}

/* ---------------------------------------------------------------- hero */

const DISCIPLINES = ["GENERATIVE\nMEDIA", "MACHINE\nLEARNING", "AUTOMATION", "AGENT\nSYSTEMS"];

export function Hero() {
  return (
    <section
      id="hero"
      className="paper relative flex min-h-dvh flex-col overflow-hidden pt-24 md:pt-28"
    >
      {/* blue plate — sweeps low and loops up behind the subject */}
      <div
        data-parallax="0.12"
        className="art-layer inset-x-[-14%] bottom-[-4%] z-0 h-[54%] md:bottom-[-5%] md:h-[60%]"
      >
        <Ribbon variant="hero" className="h-full w-full" />
      </div>

      {/* chrome + light, skimming the foot of the sheet */}
      <div
        data-parallax="0.05"
        className="art-layer inset-x-0 bottom-[6%] z-[5] h-[17%] md:bottom-[4%]"
      >
        <ChromeWave className="h-full w-full" />
        <ChromeBeads className="absolute inset-0" />
      </div>
      <div className="art-layer inset-x-0 bottom-[2%] z-[6] h-[28%] opacity-75">
        <LightStreaks className="h-full w-full" />
        <Spark
          className="spark"
          style={{ left: "54%", top: "46%", width: 200, height: 200, translate: "-50% -50%" }}
        />
      </div>

      {/* the subject — stands into the last headline word */}
      <div
        data-follow="-16"
        className="pointer-events-none absolute -right-[9%] bottom-0 z-20 h-[54dvh] sm:-right-[2%] md:right-[4%] md:h-[80dvh] lg:right-[7%] lg:h-[84dvh]"
      >
        <img
          data-hero-subject
          src="/assets/hero-cutout.webp"
          alt="Allam Ghaben, standing"
          className="subject h-full w-auto select-none"
          draggable={false}
          fetchPriority="high"
        />
        <span className="subject-floor" aria-hidden="true" />
      </div>

      {/* headline — set to the trim, so the last word runs off the sheet */}
      <div className="pointer-events-none relative z-10 flex-1 px-5 md:px-10">
        <h1 className="mega w-[112%] text-[19.5vw] md:text-[16.8vw] lg:text-[15.6vw]">
          <span className="mega-line">
            <span data-reveal-line className="block">
              I Build
            </span>
          </span>
          <span className="mega-line">
            <span data-reveal-line className="block">
              What Moves
            </span>
          </span>
        </h1>

        {/* the disciplines, ruled off directly beneath the statement */}
        <div data-reveal className="rule-list label mt-7 max-w-[58%] md:mt-9 md:max-w-none">
          {DISCIPLINES.map((d) => (
            <span key={d} className="whitespace-pre-line">
              {d}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-30 flex items-center gap-4 px-5 pb-7 md:px-10 md:pb-9">
        <span className="chip">ORIGIN / GAZA</span>
        <span className="hidden h-px flex-1 bg-[var(--hairline)] md:block" />
        <span className="font-mono-site hidden text-[10px] tracking-[0.26em] text-ink-faint md:inline">
          SCROLL ↓
        </span>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- ticker */

const TICKER = [
  "GENERATIVE MEDIA",
  "MACHINE LEARNING",
  "AUTOMATION",
  "AGENT SYSTEMS",
  "SOFTWARE ENGINEER",
  "GAZA · PS",
];

export function Ticker() {
  const run = (
    <div className="ticker-item" aria-hidden="true">
      {TICKER.map((t) => (
        <span key={t} className="flex items-center gap-10">
          {t}
          <span className="text-[var(--blue-lit)]">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="ticker relative z-10">
      {/* Two identical runs so the -50% loop is seamless. */}
      <div className="ticker-track py-3">
        {run}
        {run}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- profile */

const FACTS = [
  { k: "NAME", v: "Allam Ghaben · علام غبن" },
  { k: "ROLE", v: "Software Engineer" },
  { k: "FIELD", v: "Intelligent systems, end to end" },
  { k: "REACH", v: "@_3a1m, everywhere" },
];

const EXPERIENCE = [
  {
    n: "01",
    title: "Generative Media",
    body: "Cinematic images, video, and sound. Full visual worlds, consistent characters, film-grade color.",
  },
  {
    n: "02",
    title: "Machine Learning",
    body: "Training and fine-tuning, datasets to deployment. Weights that behave in the real world.",
  },
  {
    n: "03",
    title: "Automation",
    body: "Pipelines and bots that erase manual work while you sleep.",
  },
  {
    n: "04",
    title: "Agent Systems",
    body: "Tools, memory, guardrails. Systems that plan, act, and report back.",
  },
];

export function Profile() {
  return (
    <section id="profile" className="paper relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
        <div data-reveal className="flex items-center gap-4">
          <span className="label">01 — PROFILE</span>
          <span className="h-px flex-1 bg-[var(--hairline)]" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-12 md:gap-14">
          {/* portrait, plated */}
          <div className="md:col-span-5">
            <div data-reveal className="portrait-frame plate">
              <video
                data-inview-video
                src="/assets/portrait-loop.mp4"
                poster="/assets/portrait-poster.webp"
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Portrait of Allam Ghaben"
              />
            </div>
            <p className="font-mono-site mt-4 text-[10px] tracking-[0.24em] text-ink-faint">
              FIG. 01 — THE OPERATOR
            </p>
          </div>

          {/* identity */}
          <div className="flex flex-col gap-10 md:col-span-7">
            <h2 data-reveal className="mega text-[15vw] md:text-[8.4vw]">
              <span className="mega-line">
                <span data-reveal-line className="block">
                  Allam
                </span>
              </span>
              <span className="mega-line">
                <span data-reveal-line className="block">
                  Ghaben
                </span>
              </span>
            </h2>

            <p data-reveal className="max-w-[46ch] text-lg leading-relaxed text-ink-dim md:text-xl">
              I build intelligent systems end to end — the model, the pipeline, and the interface
              somebody actually touches. If it should move, I make it move.
            </p>

            <dl data-reveal className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {FACTS.map((f) => (
                <div key={f.k} className="fact">
                  <dt className="label">{f.k}</dt>
                  <dd className="mt-1.5 text-[15px] text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* capability index */}
        <div className="mt-20 md:mt-28">
          <div data-reveal className="flex items-center gap-4">
            <span className="label">02 — WHAT I DO</span>
            <span className="h-px flex-1 bg-[var(--hairline)]" />
          </div>
          <div className="mt-8">
            {EXPERIENCE.map((x) => (
              <div key={x.n} data-reveal className="xp-row group">
                <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-10">
                  <span className="xp-num shrink-0 md:w-16" aria-hidden="true">
                    {x.n}
                  </span>
                  <h3 className="mega w-full shrink-0 text-[9vw] leading-none md:w-[34%] md:text-[3.1vw]">
                    {x.title}
                  </h3>
                  <p className="max-w-[46ch] text-[15px] leading-relaxed text-ink-dim">{x.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- manifesto */

export function Manifesto() {
  return (
    <section
      id="manifesto"
      className="paper relative flex min-h-dvh flex-col justify-center overflow-hidden py-24 md:py-32"
    >
      <div data-parallax="0.1" className="art-layer inset-x-[-12%] inset-y-0 z-0">
        <Ribbon variant="manifesto" className="h-full w-full" />
      </div>
      <div className="art-layer inset-x-0 top-[22%] z-[5] h-[52%] opacity-90">
        <LightStreaks className="h-full w-full" />
        <Spark
          className="spark"
          style={{ left: "47%", top: "50%", width: 240, height: 240, translate: "-50% -50%" }}
        />
      </div>

      {/* the question, at maximum trim */}
      <div className="pointer-events-none relative z-10 px-5 md:px-10">
        {/* Full width on phones: the sheet is narrow enough that bleeding past
            the trim would clip the question mark, and losing the punctuation
            reads as a bug rather than as a crop. */}
        <h2 className="mega w-full text-[16vw] md:w-[108%] md:text-[14.6vw]">
          <span className="mega-line">
            <span data-reveal-line className="block">
              What Should
            </span>
          </span>
          <span className="mega-line">
            <span data-reveal-line className="block">
              Not Exist Yet?
            </span>
          </span>
        </h2>
      </div>

      <div
        data-follow="-12"
        className="pointer-events-none absolute -right-[8%] bottom-[6%] z-20 h-[34dvh] md:right-[4%] md:bottom-[8%] md:h-[52dvh]"
      >
        <img
          src="/assets/hero-cutout.webp"
          alt=""
          className="subject h-full w-auto select-none"
          draggable={false}
          loading="lazy"
        />
      </div>

      <div data-reveal className="relative z-30 mt-10 flex flex-col gap-5 px-5 md:mt-14 md:px-10">
        <p className="font-mono-site knockout self-start text-[11px] tracking-[0.26em] text-ink md:text-xs">
          I BUILD IT. — ALLAM GHABEN
        </p>
        <span className="h-3.5 w-3.5 bg-blue" aria-hidden="true" />
        <span className="chip self-start">ORIGIN / GAZA</span>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- reels */

const REELS = ["reel-1", "reel-2", "reel-3", "reel-4"].map((name, i) => ({
  src: `/assets/reels/${name}.mp4`,
  poster: `/assets/reels/${name}-poster.webp`,
  n: String(i + 1).padStart(2, "0"),
}));

export function Reels() {
  return (
    <section id="reels" className="paper relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
        <div data-reveal className="flex items-center gap-4">
          <span className="label">03 — REELS</span>
          <span className="h-px flex-1 bg-[var(--hairline)]" />
        </div>

        <h2 data-reveal className="mega mt-8 text-[16vw] md:text-[10vw]">
          <span className="mega-line">
            <span data-reveal-line className="block">
              Built in motion
            </span>
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:gap-6 lg:grid-cols-4">
          {REELS.map((reel) => (
            <div key={reel.src} data-reveal className="reel-card group" data-cursor>
              <video
                data-inview-video
                src={reel.src}
                poster={reel.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-label={`Reel ${reel.n}`}
              />
              <span className="reel-num" aria-hidden="true">
                {reel.n}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- instagram */

const IG_BIO = [
  "Gaza · PS",
  "AI agents & automation Developer",
  "Hyper-Automation Catalyst",
  "Software Engineer",
];

export function Playground() {
  const igRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const card = igRef.current;
    if (reduced || !card) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const r = card.getBoundingClientRect();
      const inX = e.clientX > r.left - 260 && e.clientX < r.right + 260;
      const inY = e.clientY > r.top - 260 && e.clientY < r.bottom + 260;
      if (!inX || !inY) return;
      const nx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const ny = (e.clientY - (r.top + r.height / 2)) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `perspective(900px) rotateY(${nx * 8}deg) rotateX(${ny * -8}deg)`;
      });
    };
    const onLeave = () => {
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseout", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return (
    <section id="contact" className="paper relative overflow-hidden">
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 py-20 md:grid-cols-12 md:px-10 md:py-32">
        <div className="flex flex-col gap-8 md:col-span-7">
          <div data-reveal className="flex items-center gap-4">
            <span className="label">04 — ELSEWHERE</span>
            <span className="h-px flex-1 bg-[var(--hairline)]" />
          </div>
          <h2 data-reveal className="mega text-[15vw] md:text-[8.4vw]">
            <span className="mega-line">
              <span data-reveal-line className="block">
                Off the stage,
              </span>
            </span>
            <span className="mega-line">
              <span data-reveal-line className="block">
                on the feed.
              </span>
            </span>
          </h2>
          <p data-reveal className="max-w-[42ch] text-lg leading-relaxed text-ink-dim md:text-xl">
            The builds, the drops, and the behind the scenes. One tap on the card and you are in.
          </p>
          <div data-reveal>
            <a
              href="https://www.instagram.com/_3a1m/"
              target="_blank"
              rel="noreferrer"
              className="cta-frame"
            >
              OPEN INSTAGRAM <span className="arrow">↗</span>
            </a>
          </div>
        </div>

        {/* the card, printed slightly out of register */}
        <div className="flex justify-center md:col-span-5 md:justify-end">
          <a
            ref={igRef}
            data-reveal
            href="https://www.instagram.com/_3a1m/"
            target="_blank"
            rel="noreferrer"
            className="ig-card plate transition-transform duration-200 ease-out"
            data-cursor
            aria-label="Allam on Instagram, @_3a1m"
          >
            <div className="flex items-center gap-5">
              <img
                src="/assets/ig-avatar.jpg"
                alt=""
                className="ig-avatar"
                draggable={false}
                loading="lazy"
              />
              <div>
                <p className="mega text-4xl">_3a1m</p>
                <p className="font-mono-site mt-1 text-[10px] tracking-[0.24em] text-ink-faint">
                  ALLAM · INSTAGRAM
                </p>
              </div>
            </div>
            <div className="mt-6 flex gap-10 border-y border-hairline py-4">
              <div>
                <p className="mega text-2xl">2,444</p>
                <p className="font-mono-site mt-1 text-[10px] tracking-[0.2em] text-ink-faint">
                  FOLLOWERS
                </p>
              </div>
              <div>
                <p className="mega text-2xl">309</p>
                <p className="font-mono-site mt-1 text-[10px] tracking-[0.2em] text-ink-faint">
                  FOLLOWING
                </p>
              </div>
            </div>
            <ul className="mt-5 flex flex-col gap-1.5">
              {IG_BIO.map((line) => (
                <li key={line} className="text-sm leading-relaxed text-ink-dim">
                  {line}
                </li>
              ))}
            </ul>
            <p className="font-mono-site mt-6 text-[11px] tracking-[0.22em] text-blue">
              TAP TO OPEN PROFILE ↗
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- footer */

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-[var(--paper)]">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-10 md:pt-24">
        <div className="flex flex-col gap-6 border-b border-[rgba(233,227,214,0.18)] pb-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[34ch] text-lg leading-relaxed text-[rgba(233,227,214,0.62)]">
            Building what should not exist yet. Open to work that is genuinely hard.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              { label: "INSTAGRAM", href: "https://www.instagram.com/_3a1m/" },
              { label: "TOP", href: "#hero" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                className="font-mono-site flex min-h-11 items-center text-[11px] tracking-[0.26em] text-[var(--paper)] transition-colors hover:text-[var(--blue-lit)]"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* the sign-off, trimmed by the sheet edge */}
        <p className="mega mega-paper mt-10 w-full text-center text-[19vw] leading-[0.8] md:mt-14">
          Allam Ghaben
        </p>

        <div className="flex items-center justify-between py-6 md:py-8">
          <span className="font-mono-site text-[10px] tracking-[0.24em] text-[rgba(233,227,214,0.5)]">
            © {new Date().getFullYear()}
          </span>
          <span className="font-arabic text-xl leading-none text-[rgba(233,227,214,0.7)]">
            علام غبن
          </span>
        </div>
      </div>
    </footer>
  );
}
