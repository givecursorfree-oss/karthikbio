"use client";

// A portfolio index built as a wheel you turn.
//
// At rest the work sits in a ring around a title, each card tangent to the
// circle. The first notch of scroll blows the ring open into a vertical drum:
// the card at the front lies flat and full size, the ones above and below
// rotate away into hard perspective and run off the top and bottom of the
// frame. Keep turning and the drum carries the next piece round to the front.
//
// The whole thing is one number - `turn` - read by a single rAF pass that writes
// transforms straight to the DOM. 0 is the ring, 1 is the drum with item 0 at
// the front, and every whole number after that is one more item turned past.
import * as React from "react";

import { cn } from "@/lib/utils";

export interface WorksWheelItem {
  /** Project name. Shown beside the front card and in the index. */
  title: string;
  /** Cover art. Any src an <img> takes. */
  image: string;
  /** Intrinsic image width divided by height. */
  aspectRatio?: number;
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string;
}

export interface WorksWheelProps extends Omit<
  React.ComponentPropsWithoutRef<"section">,
  "children"
> {
  items: WorksWheelItem[];
  /** Sits in the middle of the ring. @default undefined */
  label?: string;
  /** Label on the card's hover affordance. Omit to drop it. @default undefined */
  action?: string;
  scrollTrack?: React.RefObject<HTMLDivElement | null>;
}

/* Geometry. The card is measured against the stage; everything else is measured
   against the card, so a narrow stage - where the card is capped by width, not
   height - scales the whole wheel down with it instead of leaving a small card
   swinging on a huge drum. The three that matter are tuned together: STEP
   against DRUM sets how hard the neighbours rotate away, and DRUM against LENS
   decides whether they land inside the frame or run off it. */
const CARD_H = 0.38; // front card height, of the stage
const CARD_MAX_W = 0.34; // ... but never wider than this much of the stage
const CARD_RATIO = 1.45; // card width / height
const STEP = 40; // degrees between cards on the drum
const DRUM = 2.22; // drum radius, in card heights - and everything below likewise
const LENS = 2.7; // perspective distance
const RING_R = 1.14; // ring radius
/* The drum alone hangs the work on a plumb line. It isn't one: the strip curves
   away round an arc whose centre sits off to the LEFT, so the piece at the front
   is at the arc's near point - dead centre - and its neighbours have already
   swung back left as well as up and down. BOW is that arc's radius; nothing else
   makes the difference between a stack of cards and a wheel seen side on. */
const BOW = 1.82;
const TITLE = 0.124; // ring label and front-card title
const INDEX = 0.04; // the index down the right-hand side
/** Items either side of the front still worth drawing. Past this a card is
    edge-on, and further round it would stack up on the vanishing point. */
const CULL = 1.6;

/** How much of a wheel-notch or a dragged pixel counts as one item. */
const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
/** Quiet time after the last wheel event before the wheel settles on an item. */
const SETTLE = 140;
/** Fraction of the remaining distance closed each frame. 1 = no smoothing. */
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Stage = { w: number; h: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

/** How far left the arc has carried something that has turned `drumDeg` off the
    front. Zero at the front, so the piece being read stays centred. */
const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

/** Both states in one chain: the ring terms fall away as `m` reaches the drum,
    and the drum terms are still zero while the ring is up. The bow is applied
    first, in the wheel's own plane, so it slides the card sideways rather than
    turning with it - and perspective still shrinks it with distance. */
function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number,
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Works '26",
  action = "View",
  scrollTrack,
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);

  // The wheel's position, and where it is heading. Only `active` is state -
  // everything else is written to the DOM, so turning the wheel is not a render.
  const turn = React.useRef(0);
  const target = React.useRef(0);
  const requestDraw = React.useRef<(() => void) | null>(null);
  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });

  const count = items.length;
  const last = Math.max(count - 1, 0);

  // Read after mount, not during render: the server has no matchMedia, and
  // branching on it inline is a hydration mismatch. Reduced motion drops the
  // easing, so the wheel lands where it is put instead of gliding there.
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const compact = w > 0 && w < 640;
    const cardW = compact
      ? Math.min(w - 40, h * 0.85)
      : Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * RING_R;
    // Shrink the ring's cards until the circle reads as a closed loop rather
    // than beads on a wire, however many pieces the wheel is given.
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
      : 1;
    return {
      compact,
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: cardH * TITLE,
      index: cardH * INDEX,
    };
  }, [stage, count]);

  // One pass per frame: ease toward the target, then write every transform.
  React.useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    const { ringR, ringScale, drumR, bow } = metrics;

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const draw = () => {
      frame = 0;
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const t = metrics.compact ? Math.max(1, turn.current) : turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      // The drum is pulled back so its front face lands on the picture plane.
      // That set-back has to arrive with the drum, or the ring would sit at the
      // far side of the perspective and render at half its size.
      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m,
          );
          // Culled by distance, not by angle: at a full turn the far side comes
          // back round to face us, and everything past the neighbours lands on
          // the vanishing point in a heap.
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? "0" : "1";
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) labelRef.current.style.opacity = String(metrics.compact ? 1 : 1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(metrics.compact ? 0 : m);
      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
      if (turn.current !== target.current) schedule();
    };

    requestDraw.current = schedule;
    schedule();
    return () => {
      requestDraw.current = null;
      cancelAnimationFrame(frame);
    };
  }, [metrics, stage.h, count, last, reduced]);

  const followPage = scrollTrack !== undefined;
  const firstTurn = metrics.compact ? 1 : 0;
  const scrollSteps = last + 1 - firstTurn;
  const directSelection = React.useRef<number | null>(null);

  React.useEffect(() => {
    const track = scrollTrack?.current;
    if (!followPage || !track || scrollSteps === 0) return;

    let previousY = window.scrollY;
    let previousHash = window.location.hash;
    const sync = () => {
      const distance = track.clientHeight - stage.h;
      if (distance <= 0) return;
      const scrollY = window.scrollY;
      // Use the same pixel boundaries for scroll destinations and re-entry checks.
      const start = Math.round(scrollY + track.getBoundingClientRect().top);
      const end = start + distance;
      const step = distance / scrollSteps;
      const enteringDown = previousY < start - 1 && scrollY > start + 1;
      const enteringUp = previousY > end + 1 && scrollY < end - 1;
      const hashChanged = previousHash !== window.location.hash;
      const direct = directSelection.current !== null;
      directSelection.current = null;
      previousHash = window.location.hash;

      let nextY = scrollY;
      if (!direct && !hashChanged && (enteringDown || enteringUp || (previousY >= start - 1 && previousY <= end + 1))) {
        const position = clamp(turn.current - firstTurn, 0, scrollSteps);
        if (scrollY > previousY && (enteringDown || previousY < end - 1)) {
          const nextStop = enteringDown ? 0 : Math.min(scrollSteps, Math.floor(position + 0.01) + 1);
          nextY = Math.min(scrollY, Math.round(start + nextStop * step));
        } else if (scrollY < previousY && (enteringUp || previousY > start + 1)) {
          const nextStop = enteringUp ? scrollSteps : Math.max(0, Math.ceil(position - 0.01) - 1);
          nextY = Math.max(scrollY, Math.round(start + nextStop * step));
        }
      }

      if (nextY !== scrollY) window.scrollTo({ top: nextY, behavior: "instant" });
      previousY = nextY;
      const progress = clamp((nextY - start) / distance, 0, 1);
      const position = progress * scrollSteps;
      const next = firstTurn + (reduced ? Math.round(position) : position);
      if (next !== target.current) {
        target.current = next;
        requestDraw.current?.();
      }
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [followPage, scrollTrack, firstTurn, scrollSteps, stage.h, reduced]);

  const select = (next: number) => {
    const track = scrollTrack?.current;
    if (!followPage || !track || scrollSteps === 0) {
      to(next);
      return;
    }
    const distance = track.clientHeight - stage.h;
    const offset = (clamp(next - firstTurn, 0, scrollSteps) / scrollSteps) * distance;
    const start = Math.round(window.scrollY + track.getBoundingClientRect().top);
    const top = start + Math.round(offset);
    if (top === Math.round(window.scrollY)) return;
    directSelection.current = top;
    window.scrollTo({ top, behavior: "instant" });
  };

  const to = React.useCallback(
    (next: number) => {
      target.current = clamp(next, metrics.compact ? 1 : 0, last + 1);
      requestDraw.current?.();
    },
    [last, metrics.compact],
  );

  // Native listener, because the wheel has to be cancellable - and it only
  // cancels while it still has somewhere to go, so the page scrolls on at
  // either end instead of trapping the reader.
  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (followPage || metrics.compact || event.ctrlKey || !event.deltaY) return;
      if (!event.cancelable) return;
      const forward = event.deltaY > 0;
      const atEdge = forward
        ? turn.current >= last + 1 - 0.001 && target.current === last + 1
        : turn.current <= 0.001 && target.current === 0;
      if (atEdge) return;
      const stop = forward
        ? Math.floor(turn.current + 0.001) + 1
        : Math.ceil(turn.current - 0.001) - 1;
      const delta = event.deltaY / WHEEL_UNITS;
      const next = forward
        ? Math.min(target.current + delta, stop)
        : Math.max(target.current + delta, stop);
      event.preventDefault();
      to(next);
      // A wheel gesture arrives as a burst of events with no end of its own, so
      // the rest position is whatever notch it happened to stop on. Left there
      // the drum sits between two cards - nothing at the front, and the pair
      // either side of the gap both turned half away. Settle onto an item.
      window.clearTimeout(settling.current);
      settling.current = window.setTimeout(
        () => to(Math.round(target.current)),
        SETTLE,
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settling.current);
    };
  }, [to, last, metrics.compact, followPage]);

  const drag = React.useRef<number | null>(null);
  const settling = React.useRef(0);

  return (
    <section
      aria-label={label}
      className={cn(
        "bg-background text-foreground relative h-full min-h-[24rem] w-full overflow-hidden select-none",
        className,
      )}
      {...props}
    >
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`works-wheel-${active}`}
        className="focus-visible:outline-foreground absolute inset-0 cursor-grab [touch-action:pan-y_pinch-zoom] outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 active:cursor-grabbing"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(event) => {
          if (followPage) return;
          drag.current = event.pointerType === "touch" ? event.clientX : event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          const position = event.pointerType === "touch" ? event.clientX : event.clientY;
          const distance = event.pointerType === "touch" ? 120 : DRAG_UNITS;
          to(Math.max(metrics.compact ? 1 : 0, target.current) + (drag.current - position) / distance);
          drag.current = event.pointerType === "touch" ? event.clientX : event.clientY;
        }}
        onPointerCancel={() => {
          drag.current = null;
          if (!followPage) to(Math.round(target.current));
        }}
        onPointerUp={() => {
          // Land on an item rather than between two.
          drag.current = null;
          if (!followPage) to(Math.round(target.current));
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") select(Math.max(metrics.compact ? 1 : 0, Math.round(target.current)) + 1);
          else if (event.key === "ArrowUp") select(Math.round(target.current) - 1);
          else return;
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
        >
          {items.map((item, i) => {
            const cardHeight = metrics.cardW / (item.aspectRatio ?? CARD_RATIO);
            const Tag = (item.href ? "a" : "div") as "a";
            return (
              <React.Fragment key={item.title}>
                <Tag
                  id={`works-wheel-${i}`}
                  role="option"
                  aria-selected={i === active}
                  href={item.href}
                  ref={(node: HTMLElement | null) => {
                    cardRefs.current[i] = node;
                  }}
                  className="group absolute [backface-visibility:hidden]"
                  style={{
                    width: metrics.cardW,
                    height: cardHeight,
                    marginLeft: -metrics.cardW / 2,
                    marginTop: -cardHeight / 2,
                  }}
                >
                  <span className="bg-muted shadow-foreground/12 relative block size-full overflow-hidden rounded-lg shadow-[0_18px_40px_-18px_var(--tw-shadow-color)]">
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-xs">
                      {item.title}
                    </span>
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className="relative size-full object-contain"
                      onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                    {action && item.href ? (
                      <span className="bg-background/80 text-foreground pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1 rounded-full px-2.5 py-1 text-[0.7rem] opacity-0 backdrop-blur-sm transition group-hover:translate-y-0 group-hover:opacity-100">
                        <svg
                          viewBox="0 0 12 12"
                          className="size-2.5"
                          aria-hidden="true"
                        >
                          <path
                            d="M3 9 9 3M4 3h5v5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {action}
                      </span>
                    ) : null}
                  </span>
                </Tag>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Ring title and front-card title trade places across the transition.
          Type is sized off the measured stage, not vh, so the wheel keeps its
          proportions inside a card as well as at full bleed. */}
      <div
        ref={labelRef}
        className="works-wheel-label pointer-events-none absolute inset-0 grid place-items-center tracking-tight"
        style={{ fontSize: metrics.title }}
      >
        {label}
      </div>
      <div
        ref={titleRef}
        className="pointer-events-none absolute top-1/2 left-[8%] -translate-y-1/2 tracking-tight opacity-0"
        style={{ fontSize: metrics.title }}
      >
        {items[active]?.title}
      </div>

      <ol
        className="text-muted-foreground absolute top-[7.5%] right-[2.5%] text-right leading-[1.75]"
        style={{ fontSize: metrics.index }}
      >
        {items.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => select(i + 1)}
              className={cn(
                "focus-visible:outline-foreground cursor-pointer transition-colors outline-none focus-visible:outline-1",
                i === active && "text-foreground font-medium",
              )}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default WorksWheel;
