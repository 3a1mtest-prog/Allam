/**
 * Poster art layer.
 *
 * Every piece here is vector + CSS: no raster assets, so the composition stays
 * razor sharp at any viewport and every element can be animated or parallaxed
 * individually. The vocabulary is fixed — riso-grained paper, an extruded
 * electric-blue ribbon, a chrome liquid wave, and warm light filaments.
 */

/* ------------------------------------------------------------ blue ribbon */

type RibbonProps = {
  /** Which pre-drawn sweep to render. */
  variant: "hero" | "manifesto";
  className?: string;
};

/**
 * Extruded blue ribbon. The 3D read comes from stacking three strokes of the
 * same path: a dark offset copy (the extrusion side), the lit top face, and a
 * hairline specular edge along the top.
 */
export function Ribbon({ variant, className }: RibbonProps) {
  // The hero band enters low on the left, troughs, then crests high on the
  // right so the subject is standing against it; the manifesto band cuts the
  // sheet corner to corner behind the type.
  const d =
    variant === "hero"
      ? "M-60 300C120 300 200 470 380 470c200 0 260-330 470-330 160 0 230 250 470 250"
      : "M-60 170C170 170 250 430 470 430c220 0 250-320 490-320 180 0 240 280 400 280";

  const width = variant === "hero" ? 52 : 52;
  const id = `ribbon-${variant}`;

  return (
    <svg
      className={className}
      viewBox="0 0 1200 620"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* Lit top face: brightest where the band turns toward the light. */}
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="var(--blue-deep)" />
          <stop offset="26%" stopColor="var(--blue)" />
          <stop offset="52%" stopColor="var(--blue-lit)" />
          <stop offset="78%" stopColor="var(--blue)" />
          <stop offset="100%" stopColor="var(--blue-deep)" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--blue-lit)" stopOpacity="0" />
          <stop offset="45%" stopColor="#9db0ff" stopOpacity="0.75" />
          <stop offset="100%" stopColor="var(--blue-lit)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* extrusion — the shaded side of the band */}
      <path
        d={d}
        stroke="var(--blue-shadow)"
        strokeWidth={width + 5}
        strokeLinecap="round"
        transform="translate(5 13)"
      />
      {/* top face */}
      <path
        data-ribbon-face
        d={d}
        stroke={`url(#${id}-face)`}
        strokeWidth={width}
        strokeLinecap="round"
      />
      {/* specular edge */}
      <path
        d={d}
        stroke={`url(#${id}-edge)`}
        strokeWidth="2.5"
        strokeLinecap="round"
        transform={`translate(0 -${width / 2 - 4})`}
      />
    </svg>
  );
}

/* ------------------------------------------------------------ chrome wave */

/**
 * Liquid chrome band. Chrome is entirely a gradient problem: hard, closely
 * spaced light/dark stops across the band's thickness read as polished metal,
 * so the fill runs vertically while the silhouette does the waving.
 */
export function ChromeWave({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 200"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chrome-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f7fa" />
          <stop offset="16%" stopColor="#b9bcc6" />
          <stop offset="30%" stopColor="#6f7480" />
          <stop offset="44%" stopColor="#e9ebf1" />
          <stop offset="55%" stopColor="#ffffff" />
          <stop offset="67%" stopColor="#8b909c" />
          <stop offset="82%" stopColor="#d7dae2" />
          <stop offset="100%" stopColor="#5d626d" />
        </linearGradient>
        {/* Masks are luminance-based: white keeps, black cuts. */}
        <linearGradient id="chrome-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" />
          <stop offset="9%" stopColor="#fff" />
          <stop offset="91%" stopColor="#fff" />
          <stop offset="100%" stopColor="#000" />
        </linearGradient>
        <mask id="chrome-mask">
          <rect width="1200" height="200" fill="url(#chrome-fade)" />
        </mask>
      </defs>

      <g mask="url(#chrome-mask)">
        {/* the band: two mirrored sine edges closed into one liquid ribbon */}
        <path
          data-chrome-body
          fill="url(#chrome-body)"
          d="M0 120C90 120 130 44 232 44c104 0 138 92 246 92s142-96 250-96 140 84 244 84c78 0 148-40 228-40v46c-80 0-150 42-228 42-104 0-136-84-244-84s-142 96-250 96-142-92-246-92C130 92 90 166 0 166z"
        />
        {/* specular skim along the crest */}
        <path
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          fill="none"
          d="M0 124C90 124 130 48 232 48c104 0 138 92 246 92s142-96 250-96 140 84 244 84c78 0 148-40 228-40"
        />
      </g>
    </svg>
  );
}

/** Small polished ball bearings that ride along the chrome wave. */
export function ChromeBeads({ className }: { className?: string }) {
  const beads = [
    { left: "18%", top: "62%", size: 11 },
    { left: "31%", top: "34%", size: 7 },
    { left: "44%", top: "78%", size: 14 },
    { left: "58%", top: "26%", size: 9 },
    { left: "71%", top: "68%", size: 8 },
    { left: "86%", top: "40%", size: 12 },
  ];
  return (
    <div className={className} aria-hidden="true">
      {beads.map((b) => (
        <span
          key={`${b.left}-${b.top}`}
          className="chrome-bead"
          style={{ left: b.left, top: b.top, width: b.size, height: b.size }}
        />
      ))}
    </div>
  );
}

/* ----------------------------------------------------------- gold streaks */

/**
 * Warm light filaments. Drawn as unclosed hairlines with a shared blur so they
 * behave like light rather than ink — they blow out to white where they cross.
 */
export function LightStreaks({ className }: { className?: string }) {
  const paths = [
    "M-20 210C180 210 260 96 470 96c220 0 300 150 520 150 130 0 190-60 260-60",
    "M-20 246C170 246 250 140 470 140c210 0 292 122 512 122 140 0 200-44 268-44",
    "M-20 180C190 180 268 60 476 60c214 0 288 176 508 176 132 0 194-78 256-78",
    "M-20 276C160 276 244 176 468 176c216 0 296 96 516 96 136 0 198-30 256-30",
  ];
  return (
    <svg
      className={className}
      viewBox="0 0 1200 340"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="streak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--amber)" stopOpacity="0" />
          <stop offset="30%" stopColor="var(--amber)" stopOpacity="0.85" />
          <stop offset="58%" stopColor="#fff3d0" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--amber)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#streak)" fill="none" style={{ filter: "blur(0.4px)" }}>
        {paths.map((d, i) => (
          <path key={d} d={d} strokeWidth={i % 2 === 0 ? 1.4 : 0.8} />
        ))}
      </g>
    </svg>
  );
}

/** The hot point where the filaments converge. Additive, so it blows to white. */
export function Spark({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <span className={className} style={style} aria-hidden="true" />;
}
