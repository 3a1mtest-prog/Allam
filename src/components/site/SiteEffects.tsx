import { useEffect, useRef } from "react";

/**
 * Client-only site effects.
 *
 * Two independent concerns, deliberately split:
 *  - Video playback is *content*, so it is governed only by visibility. Four
 *    vertical reels plus a portrait is a lot of bytes; nothing is fetched until
 *    it is actually on screen, and everything pauses the moment it leaves.
 *  - Motion is *decoration*, so the whole GSAP/Lenis rig is skipped outright
 *    when the visitor asks for reduced motion.
 *
 * Reveal states are set from JS rather than CSS on purpose: if the bundle never
 * loads, the page is still fully readable instead of a sheet of invisible text.
 */
export function SiteEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);

  /* ------------------------------------------------ videos: play in view */
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("[data-inview-video]"));
    if (videos.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            // preload="none" means the first play() is also the first fetch.
            void video.play().catch(() => {
              /* autoplay refused (low power mode, etc.) — poster stands in */
            });
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "200px 0px", threshold: 0.15 },
    );

    for (const v of videos) io.observe(v);
    return () => io.disconnect();
  }, []);

  /* --------------------------------------------------- motion: the whole rig */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const [{ default: Lenis }, gsapModule, stModule] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapModule.gsap;
      const ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        /* Anything already on screen at boot plays as a load sequence. Driving
         * those off ScrollTrigger instead would leave them hidden until the
         * first scroll — a scroll trigger placed at 88% of the viewport is
         * already *behind* an element sitting at the bottom of the first
         * screen, so it would never fire on its own. */
        const inFirstScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;

        const reveal = (
          el: HTMLElement,
          vars: gsap.TweenVars,
          onLoad: { delay: number } | null,
        ) => {
          gsap.from(el, {
            ...vars,
            ...(onLoad
              ? { delay: onLoad.delay }
              : { scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
          });
        };

        /* Headline slugs slide out from behind their own trimmed edge. */
        const lines = gsap.utils.toArray<HTMLElement>("[data-reveal-line]");
        lines.forEach((line, i) => {
          const onScreen = inFirstScreen(line);
          reveal(
            line,
            { yPercent: 108, duration: 1.15, ease: "expo.out" },
            onScreen ? { delay: 0.1 + i * 0.09 } : null,
          );
        });

        /* Everything else settles up into place. */
        const blocks = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        let staggered = 0;
        for (const block of blocks) {
          const onScreen = inFirstScreen(block);
          reveal(
            block,
            { y: 26, autoAlpha: 0, duration: 0.85, ease: "power3.out" },
            onScreen ? { delay: 0.45 + staggered++ * 0.08 } : null,
          );
        }

        /* The subject lands a beat after the headline. */
        const subject = document.querySelector("[data-hero-subject]");
        if (subject) {
          gsap.from(subject, {
            yPercent: 12,
            autoAlpha: 0,
            duration: 1.3,
            ease: "expo.out",
            delay: 0.15,
          });
        }

        /* Blue plates travel against the scroll. */
        const parallax = gsap.utils.toArray<HTMLElement>("[data-parallax]");
        for (const el of parallax) {
          const speed = Number(el.dataset.parallax ?? "0.2");
          const section = el.closest("section") ?? el.parentElement;
          gsap.to(el, {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        }

        /* Chrome shimmer: the gradient crawls along the band, so the metal
         * looks like it is catching a moving light rather than sitting still. */
        const chrome = gsap.utils.toArray<SVGPathElement>("[data-chrome-body]");
        for (const body of chrome) {
          gsap.to(body, {
            attr: { transform: "translate(-14 0)" },
            duration: 7,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }

        /* Nav picks up a paper backing once the hero is behind it. */
        const nav = document.querySelector<HTMLElement>("[data-nav]");
        if (nav) {
          ScrollTrigger.create({
            start: "top -80",
            onUpdate: (self) => {
              const stuck = self.scroll() > 80;
              nav.style.backgroundColor = stuck ? "rgba(233, 227, 214, 0.86)" : "transparent";
              nav.style.borderBottom = stuck
                ? "1px solid var(--hairline)"
                : "1px solid transparent";
              nav.style.backdropFilter = stuck ? "blur(10px)" : "none";
            },
          });
        }
      });

      /* Cursor-follow drift on the layered art. */
      const followers = gsap.utils.toArray<HTMLElement>("[data-follow]").map((el) => ({
        el,
        depth: Number(el.dataset.follow ?? "10"),
        x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3" }),
      }));
      const onMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        for (const f of followers) {
          f.x(nx * f.depth);
          f.y(ny * f.depth * 0.6);
        }
      };
      window.addEventListener("mousemove", onMove, { passive: true });

      /* Custom cursor. */
      const cursor = cursorRef.current;
      let onCursorMove: ((e: MouseEvent) => void) | undefined;
      let onOver: ((e: MouseEvent) => void) | undefined;
      if (cursor) {
        const cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
        const cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
        onCursorMove = (e: MouseEvent) => {
          cx(e.clientX);
          cy(e.clientY);
        };
        onOver = (e: MouseEvent) => {
          const t = e.target as HTMLElement | null;
          cursor.dataset.hover = t?.closest("a, button, [data-cursor]") ? "true" : "false";
        };
        window.addEventListener("mousemove", onCursorMove, { passive: true });
        window.addEventListener("mouseover", onOver, { passive: true });
      }

      cleanup = () => {
        window.removeEventListener("mousemove", onMove);
        if (onCursorMove) window.removeEventListener("mousemove", onCursorMove);
        if (onOver) window.removeEventListener("mouseover", onOver);
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="site-cursor hidden md:block" aria-hidden="true">
        <div className="ring" />
        <div className="dot" />
      </div>
      {/* Single press plate over the whole document — see styles.css */}
      <div className="press-grain" aria-hidden="true" />
    </>
  );
}
