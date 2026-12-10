import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  useVelocity,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CloudOff,
  Database,
  FolderGit2,
  Gauge,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";

/* Five figures from the shipped work, each on its own card, standing on a ring. The ring
   turns one card at a time: a quick push, then a long slow glide into place,
   the way a heavy carousel settles. Cards on the way out fold towards the
   edges and stretch a little, as if seen through a wide lens, and while the
   ring is fast they smear sideways. That smear is the only blur in the
   section and it only exists while things move.

   The ring is plain CSS 3D: every card is placed from one number, the ring
   position, so autoplay, dragging, the arrows and a click on a side card all
   move the same value. Above and below the stage, two faint bands take the
   colour of the card in front. Each card runs through four muted tones of
   one colour family on a long diagonal, and its little chart plays when
   the card comes to the front.

   Drag sideways or use the arrow keys. With reduced motion nothing turns on
   its own and a change lands at once.

   Figures are the portfolio's own, measured from the shipped products.

   Needs: npm i framer-motion lucide-react */

const DISPLAY = '"General Sans", ui-sans-serif, system-ui, sans-serif';
const BODY = '"General Sans", ui-sans-serif, system-ui, sans-serif';
const PAGE = "#010103";
const INK = "#f4f4f6";
const MUTED = "rgba(244,244,246,0.56)";

type Detail = "meter" | "dial" | "climb" | "ticks" | "dots";

type Stat = {
  title: string;
  value: string;
  unit: string;
  note: string;
  detail: Detail;
  icon: LucideIcon;
  // Four muted tones of one family, from the light top corner down to the
  // deepest bottom corner.
  tones: [string, string, string, string];
  // How the light falls on this card. Every card gets its own, the way a
  // series of out of focus photographs never shares one highlight.
  light: Light;
  glow: string;
};

const STATS: Stat[] = [
  {
    title: "Detection\naccuracy",
    value: "97.8",
    unit: "%",
    note: "Phishing detector, holdout set",
    detail: "climb",
    icon: Gauge,
    tones: ["#b3cde0", "#7fa7c8", "#5384ad", "#3f6d94"],
    light: {
      angle: 168,
      glow: "linear-gradient(64deg, transparent 30%, rgba(255,255,255,0.18) 48%, transparent 64%)",
    },
    glow: "#7fa7c8",
  },
  {
    title: "Malware\nsignatures",
    value: "500",
    unit: "K+",
    note: "Local hash lookup, offline",
    detail: "meter",
    icon: Database,
    tones: ["#f4bba3", "#ef9270", "#e86f45", "#de5b33"],
    light: {
      angle: 205,
      glow: "linear-gradient(20deg, rgba(255,236,222,0.32) 0%, transparent 38%)",
    },
    glow: "#ef9270",
  },
  {
    title: "Local scan\nengines",
    value: "4",
    unit: "",
    note: "Hash, signature, YARA, deep analysis",
    detail: "ticks",
    icon: ScanSearch,
    tones: ["#4b201b", "#6b2c20", "#903e24", "#b5572e"],
    light: {
      angle: 145,
      glow: "linear-gradient(325deg, rgba(232,140,82,0.36) 0%, transparent 46%)",
    },
    glow: "#903e24",
  },
  {
    title: "Projects\nshipped",
    value: "6",
    unit: "",
    note: "Open source, privacy-first",
    detail: "dots",
    icon: FolderGit2,
    tones: ["#dfc463", "#cbb96b", "#adb77c", "#b7c98c"],
    light: {
      angle: 180,
      glow: "linear-gradient(180deg, transparent 52%, rgba(240,246,214,0.26) 78%, transparent 100%)",
    },
    glow: "#cbb96b",
  },
  {
    title: "Cloud\nuploads",
    value: "0",
    unit: "",
    note: "No telemetry, nothing leaves the device",
    detail: "dial",
    icon: CloudOff,
    tones: ["#8c9874", "#6c7a55", "#556343", "#434f36"],
    light: {
      angle: 190,
      glow: "linear-gradient(232deg, transparent 18%, rgba(230,236,206,0.2) 34%, transparent 50%)",
    },
    glow: "#6c7a55",
  },
];

type Light = { angle: number; glow: string };

// Crisp grain: noise cut at a threshold into single light and dark specks,
// drawn at twice the size it is shown, so one speck is one device pixel on a
// sharp screen. Soft noise would read as haze; this reads as film.
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='280' height='280'><filter id='g' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' seed='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncR type='discrete' tableValues='0 0 1 1'/><feFuncG type='discrete' tableValues='0 0 1 1'/><feFuncB type='discrete' tableValues='0 0 1 1'/><feFuncA type='discrete' tableValues='0 1 0 1'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>",
)}")`;

/* ---- Ring path -------------------------------------------------------------
   Where a card stands at distance a from the front (0 front, 1 the first
   neighbour, 2.5 the back), in steps of half a card. Sideways offset and
   depth are in card widths. A Catmull-Rom curve through these points keeps
   the motion free of kinks at the knots. */
const PATH = {
  x: [0, 0.56, 1.02, 1.36, 1.62, 1.78],
  z: [0, -0.28, -0.62, -1.0, -1.35, -1.6],
  turn: [0, 34, 56, 72, 82, 88],
  fade: [1, 1, 1, 0.97, 0.85, 0],
  stretch: [1, 1, 1, 1.06, 1.18, 1.3],
};

function along(points: number[], a: number) {
  const u = Math.max(0, Math.min(points.length - 1, a * 2));
  const i = Math.min(points.length - 2, Math.floor(u));
  const t = u - i;
  const p0 = points[Math.max(0, i - 1)];
  const p1 = points[i];
  const p2 = points[i + 1];
  const p3 = points[Math.min(points.length - 1, i + 2)];
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

const wrap = (v: number, n: number) => ((v % n) + n) % n;
// Fast push, long settle.
const SPIN = [0.08, 0.82, 0.17, 1] as const;

export function SpinRingStats() {
  const reduce = !!useReducedMotion();
  const n = STATS.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const ring = useMotionValue(0);
  const speed = useVelocity(ring);
  const [front, setFront] = useState(0);
  const [cardW, setCardW] = useState(260);
  const [held, setHeld] = useState(false);
  const run = useRef<AnimationPlaybackControls | null>(null);
  const drag = useRef({ on: false, x: 0, start: 0, moved: false });

  useMotionValueEvent(ring, "change", (v) => {
    const i = wrap(Math.round(v), n);
    setFront((f) => (f === i ? f : i));
  });

  // Card size follows the stage, so phones get the same ring, smaller.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => setCardW(Math.round(Math.max(176, Math.min(300, el.clientWidth * 0.28))));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (to: number) => {
    run.current?.stop();
    if (reduce) {
      ring.set(to);
      return;
    }
    run.current = animate(ring, to, { duration: 1.5, ease: SPIN });
  };
  const step = (d: number) => go(Math.round(ring.get()) + d);

  // Autoplay, only while seen and not held.
  useEffect(() => {
    if (reduce || !inView || held) return;
    const id = window.setInterval(() => go(Math.round(ring.get()) + 1), 3800);
    return () => window.clearInterval(id);
    // go only reads refs and the motion value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, inView, held]);

  useEffect(() => () => run.current?.stop(), []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    run.current?.stop();
    drag.current = { on: true, x: e.clientX, start: ring.get(), moved: false };
    setHeld(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* dragging works without capture */
      }
    }
    if (d.moved) ring.set(d.start - dx / (cardW * 1.1));
  };
  const onUp = () => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    setHeld(false);
    if (!d.moved) return;
    // A flick carries on a little, never more than two cards.
    const throwTo = ring.get() + Math.max(-2, Math.min(2, ring.getVelocity() * 0.18));
    run.current?.stop();
    const target = Math.round(throwTo);
    run.current = reduce
      ? null
      : animate(ring, target, { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] });
    if (reduce) ring.set(target);
  };

  const pick = (i: number) => {
    if (drag.current.moved) return;
    const now = ring.get();
    let d = wrap(i - Math.round(now), n);
    if (d > n / 2) d -= n;
    if (d !== 0) go(Math.round(now) + d);
  };

  const stat = STATS[front];
  const cardH = Math.round(cardW * 1.25);

  return (
    <section
      className="w-full overflow-hidden px-5 py-20 sm:px-8 md:py-28"
      style={{ backgroundColor: PAGE, color: INK, fontFamily: BODY }}
    >
      <style>{`
        .srs-btn { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 8px; background: rgba(255,255,255,0.06); color: ${INK}; transition: background-color 300ms; }
        .srs-track { display: grid; width: 16px; height: 16px; overflow: hidden; }
        .srs-btn:hover { background: rgba(255,255,255,0.1); }
        .srs-btn:focus-visible { outline: 2px solid ${INK}; outline-offset: 2px; }
        .srs-btn .srs-a, .srs-btn .srs-b { grid-area: 1 / 1; transition: transform 460ms cubic-bezier(0.22,1,0.36,1); }
        .srs-btn .srs-b { transform: translateX(var(--from)); }
        .srs-btn:hover .srs-a { transform: translateX(var(--to)); }
        .srs-btn:hover .srs-b { transform: translateX(0); }
        .srs-stage:focus-visible { outline: 2px solid ${INK}; outline-offset: 6px; border-radius: 16px; }
        @media (prefers-reduced-motion: reduce) {
          .srs-btn .srs-a, .srs-btn .srs-b { transition: none; }
        }
      `}</style>

      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="text-[14px]" style={{ color: MUTED }}>
              Karthik M · by the numbers
            </p>
            <h2
              className="mt-4 max-w-[14ch] text-[2.5rem] leading-[1.02] tracking-[-0.03em] sm:text-6xl"
              style={{ fontFamily: DISPLAY, fontWeight: 600 }}
            >
              Numbers the work stands on.
            </h2>
          </div>
          <p
            className="max-w-[40ch] text-[16px] leading-relaxed md:justify-self-end"
            style={{ color: MUTED }}
          >
            Real figures from shipped, open-source products — measured on the bench, not rounded up for show.
          </p>
        </div>
      </div>

      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Karthik M figures"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          }
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !drag.current.on) setHeld(false);
        }}
        className="srs-stage relative mx-auto mt-12 max-w-[1280px] cursor-grab select-none active:cursor-grabbing md:mt-16"
        style={{ height: cardH + 140, touchAction: "pan-y", perspective: cardW * 3.4 }}
      >
        {/* Two faint bands that take the colour of the card in front. */}
        {[0, 1].map((k) => (
          <div
            key={k}
            aria-hidden
            className="pointer-events-none absolute left-1/2 h-24 w-[min(80%,820px)] -translate-x-1/2 transition-colors duration-1000"
            style={{
              top: k === 0 ? -8 : undefined,
              bottom: k === 1 ? -8 : undefined,
              color: stat.glow,
              background:
                "radial-gradient(closest-side, color-mix(in srgb, currentColor 60%, transparent), transparent)",
              opacity: 0.16,
            }}
          />
        ))}

        <div
          className="absolute left-1/2 top-1/2"
          style={{ transformStyle: "preserve-3d", width: 0, height: 0 }}
        >
          {STATS.map((s, i) => (
            <RingCard
              key={s.title}
              stat={s}
              index={i}
              count={n}
              ring={ring}
              speed={speed}
              width={cardW}
              height={cardH}
              onPick={() => pick(i)}
              isFront={i === front}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1200px] items-center justify-between gap-6 md:mt-10">
        <p className="text-[14px]" aria-live="polite">
          <span className="tabular-nums" style={{ color: MUTED }}>
            {String(front + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <span className="ml-4">
            {stat.title.replace("\n", " ")}, {stat.value} {stat.unit}
          </span>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="srs-btn"
            aria-label="Previous figure"
            onClick={() => step(-1)}
            style={{ "--to": "-140%", "--from": "140%" } as CSSProperties}
          >
            <span className="srs-track" aria-hidden>
              <ArrowLeft className="srs-a h-4 w-4" strokeWidth={1.8} />
              <ArrowLeft className="srs-b h-4 w-4" strokeWidth={1.8} />
            </span>
          </button>
          <button
            type="button"
            className="srs-btn"
            aria-label="Next figure"
            onClick={() => step(1)}
            style={{ "--to": "140%", "--from": "-140%" } as CSSProperties}
          >
            <span className="srs-track" aria-hidden>
              <ArrowRight className="srs-a h-4 w-4" strokeWidth={1.8} />
              <ArrowRight className="srs-b h-4 w-4" strokeWidth={1.8} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function RingCard({
  stat,
  index,
  count,
  ring,
  speed,
  width,
  height,
  onPick,
  isFront,
}: {
  stat: Stat;
  index: number;
  count: number;
  ring: MotionValue<number>;
  speed: MotionValue<number>;
  width: number;
  height: number;
  onPick: () => void;
  isFront: boolean;
}) {
  // Signed distance from the front, wrapped so every card takes the short way.
  const offset = useTransform(ring, (r) => wrap(index - r + count / 2, count) - count / 2);
  const transform = useTransform(offset, (q) => {
    const a = Math.abs(q);
    const s = q < 0 ? -1 : 1;
    const x = s * along(PATH.x, a) * width;
    const z = along(PATH.z, a) * width;
    const turn = -s * along(PATH.turn, a);
    const stretch = along(PATH.stretch, a);
    return `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${turn.toFixed(2)}deg) scaleX(${stretch.toFixed(4)})`;
  });
  const opacity = useTransform(offset, (q) =>
    Math.max(0, Math.min(1, along(PATH.fade, Math.abs(q)))),
  );
  // Sideways smear while the ring is fast, stronger towards the edges.
  const filter = useTransform([offset, speed], ([q, v]: number[]) => {
    const amount = Math.min(5, Math.abs(v) * (0.35 + Math.abs(q)) * 1.1);
    return amount < 0.35 ? "none" : `blur(${amount.toFixed(2)}px)`;
  });

  // Reads like an out of focus photograph: one long run through four muted
  // tones, in this card's own direction, and this card's own light on top.
  // No round patches, so nothing looks like a blob.
  const [top, upper, lower, bottom] = stat.tones;
  const Icon = stat.icon;
  const mesh = [
    stat.light.glow,
    `linear-gradient(${stat.light.angle}deg, ${top} 0%, ${upper} 34%, ${lower} 68%, ${bottom} 100%)`,
  ].join(", ");

  return (
    <motion.article
      onClick={onPick}
      aria-hidden={!isFront}
      className="absolute left-0 top-0 overflow-hidden rounded-[14px] text-white"
      style={{
        width,
        height,
        transform,
        opacity,
        filter,
        backgroundImage: mesh,
        backfaceVisibility: "hidden",
        willChange: "transform",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-overlay"
        style={{ backgroundImage: GRAIN, backgroundSize: "140px 140px", opacity: 0.16 }}
      />
      <div className="relative flex h-full flex-col p-[7%]" style={{ fontFamily: BODY }}>
        <div className="flex items-start justify-between gap-3">
          <p
            className="whitespace-pre-line leading-snug text-white/90"
            style={{ fontSize: Math.max(11, width * 0.05) }}
          >
            {stat.title}
          </p>
          <Icon
            aria-hidden
            className="shrink-0 text-white/80"
            style={{ width: Math.max(14, width * 0.068), height: Math.max(14, width * 0.068) }}
            strokeWidth={1.6}
          />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center">
          <p
            className="leading-none tracking-[-0.04em]"
            style={{
              fontFamily: DISPLAY,
              fontWeight: 500,
              fontSize: width * (stat.value.length > 3 ? 0.24 : 0.3),
              color: "#fff",
            }}
          >
            {stat.value}
            <sup className="ml-1 align-top" style={{ fontSize: "0.3em" }}>
              {stat.unit}
            </sup>
          </p>
          <DetailMark kind={stat.detail} play={isFront} />
        </div>
        <p className="text-white/80" style={{ fontSize: Math.max(10, width * 0.044) }}>
          {stat.note}
        </p>
      </div>
    </motion.article>
  );
}

// A small drawing under the number that says something about it. It
// plays each time its card reaches the front and rests when it leaves.
function DetailMark({ kind, play }: { kind: Detail; play: boolean }) {
  const reduce = !!useReducedMotion();
  const on = play || reduce;
  const ease = [0.22, 1, 0.36, 1] as const;
  const t = (delay: number, duration = 0.5) =>
    reduce ? { duration: 0 } : { duration, ease, delay: on ? delay : 0 };
  const FAINT = "rgba(255,255,255,0.22)";
  const common = {
    className: "mt-4 h-8 w-[70%] overflow-visible",
    viewBox: "0 0 160 32",
    "aria-hidden": true,
  } as const;

  if (kind === "meter") {
    // Bars filling most of the scale, one after another.
    return (
      <svg {...common}>
        {Array.from({ length: 18 }, (_, i) => (
          <g key={i}>
            <rect x={i * 9} y={10} width={6} height={12} rx={1.5} fill={FAINT} />
            {i < 14 && (
              <motion.rect
                x={i * 9}
                y={10}
                width={6}
                height={12}
                rx={1.5}
                fill="#fff"
                initial={false}
                animate={{ opacity: on ? 1 : 0 }}
                transition={t(0.25 + i * 0.045, 0.3)}
              />
            )}
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "dial") {
    // A gauge arc sweeping up as the card arrives.
    return (
      <svg {...common}>
        <path
          d="M52 31 A28 28 0 0 1 108 31"
          fill="none"
          stroke={FAINT}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <motion.path
          d="M52 31 A28 28 0 0 1 94.4 7"
          fill="none"
          stroke="#fff"
          strokeWidth={3}
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
          transition={t(0.3, 1.1)}
        />
      </svg>
    );
  }
  if (kind === "climb") {
    // A fast rise, then the slow final stretch. The line draws, the dot lands.
    return (
      <svg {...common}>
        <path
          d="M4 28 C 40 26, 70 8, 112 6 S 150 4, 156 4"
          fill="none"
          stroke={FAINT}
          strokeWidth={2}
        />
        <motion.path
          d="M4 28 C 40 26, 70 8, 112 6"
          fill="none"
          stroke="#fff"
          strokeWidth={2.4}
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
          transition={t(0.3, 1)}
        />
        <motion.circle
          cx={112}
          cy={6}
          r={3.2}
          fill="#fff"
          initial={false}
          animate={{ scale: on ? 1 : 0 }}
          style={{ transformOrigin: "112px 6px" }}
          transition={t(1.2, 0.35)}
        />
      </svg>
    );
  }
  if (kind === "ticks") {
    // A signal trace that rises from the baseline in one wave.
    return (
      <svg {...common}>
        {Array.from({ length: 32 }, (_, i) => {
          const h = 6 + 16 * Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17));
          return (
            <motion.rect
              key={i}
              x={i * 5}
              y={16 - h / 2}
              width={1.6}
              height={h}
              fill={i === 20 ? "#fff" : "rgba(255,255,255,0.45)"}
              style={{ transformOrigin: `${i * 5 + 0.8}px 16px` }}
              initial={false}
              animate={{ scaleY: on ? 1 : 0.15 }}
              transition={t(0.2 + i * 0.025, 0.45)}
            />
          );
        })}
      </svg>
    );
  }
  // Dots lighting up one after another.
  return (
    <svg {...common}>
      {Array.from({ length: 20 }, (_, i) => (
        <g key={i}>
          <circle cx={6 + (i % 10) * 16.5} cy={i < 10 ? 9 : 23} r={2.6} fill={FAINT} />
          {i < 5 && (
            <motion.circle
              cx={6 + (i % 10) * 16.5}
              cy={9}
              r={2.6}
              fill="#fff"
              style={{ transformOrigin: `${6 + i * 16.5}px 9px` }}
              initial={false}
              animate={{ scale: on ? 1 : 0 }}
              transition={t(0.3 + i * 0.12, 0.35)}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export default SpinRingStats;
