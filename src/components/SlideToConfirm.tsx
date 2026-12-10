import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { flushSync } from 'react-dom'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

const SPAN = 280
const H = 56
/* the inset the handle keeps from the track, all four sides */
const PAD = 4
/* the handle is a circle in a 56 track, so it is sized by the
   HEIGHT and the width knob does not touch it. Widening the
   track buys travel, not a longer handle — the thing you push
   stays the thing you push. */
const GRIP = H - PAD * 2
/* the shortest track worth drawing. Below this the centred
   label starts to sit under the resting handle, which is the
   one collision this layout has. */
const MIN = 220
const MAX = 380

/* a pill, and the top of the Corner knob */
const CORNER = H / 2
const SPEED = 50

/* ── how far the swell is, and it is TINY ──────────────────
   The dot sits four pixels inside the track, so the ring round
   it is the whole budget for a hover. 3% of 48 is 1.4, which
   is 0.7 a side and leaves 3.3 — the liquid toggle's note is
   the long version of this arithmetic. */
const SWELL = 1.03

/* how long the finished state stands before it resets. It has
   to reset: the wall keeps one instance of a block for the
   session, so a slide that stayed confirmed would show every
   later visitor a component with nothing to do — the fault the
   Notify demo had. */
const HOLD = 1500

export function SlideToConfirm({
  /* the track's corner, px. The handle's is this less the
     inset, which is the concentric rule every nested pair on
     this bench follows. */
  corner = CORNER,
  /* how quickly it takes over once you let go, 0..100 */
  speed = SPEED,
  /* the track's length, px. Everything that reads as distance
     in this component — the mark, the label's fade, the
     arrow's — is a fraction of the travel rather than a fixed
     number of pixels, so all of it follows this. */
  width = SPAN,
  label = 'Slide to confirm',
  doneLabel = 'Confirmed',
  onConfirm,
}: {
  corner?: number
  speed?: number
  width?: number
  label?: string
  doneLabel?: string
  onConfirm?: () => void
} = {}) {
  const [done, setDone] = useState(false)
  const [held, setHeld] = useState(false)
  const [hot, setHot] = useState(false)
  const track = useRef<HTMLDivElement | null>(null)
  /* the live grab. A ref rather than state for the reason every
     drag on this bench uses one: it changes on every frame of a
     gesture, which is exactly the value that must not render. */
  const grip = useRef<{ id: number; grab: number } | null>(null)
  const beat = useRef(0)

  const x = useMotionValue(0)
  /* ── the width is READ EVERY RENDER, not captured ────────
     Every derived value below is built with an inline closure,
     and useTransform re-runs those during the render that
     changes them — so moving this knob re-derives the mark,
     the fade and the wash on the same frame the number
     changes. Nothing here has to be told the width moved. */
  const span = clamp(Math.round(width), MIN, MAX)
  const TRAVEL = span - PAD * 2 - GRIP

  const r = clamp(corner, 0, CORNER)
  /* ── the handle's corner is DERIVED ──────────────────────
     `r - PAD`, floored at zero: the radius of a thing inside
     another, less the gap between them, is what keeps the two
     curves parallel. At r = 0 both are square together rather
     than a square track holding a rounded handle. */
  const gripR = Math.max(0, r - PAD)
  /* ── the end IS the commit, and there is no knob ─────────
     There was a Commit dial, 40..100, and it had no meaning to
     set: a slide-to-confirm that fires at 60% is one you can
     trigger by knocking the handle, which is the single thing
     the gesture exists to prevent. The only honest answer is
     the end of the track, so the end is what it is. */
  const mark = TRAVEL

  /* ── SPEED, and deliberately not Bounce ──────────────────
     There was a Bounce knob and it had to go, for the reason
     the liquid toggle's did: this shape has a hard wall at
     both ends. On commit the handle exactly fills the track,
     so there is nowhere for an overshoot to go — and because
     the right edge is pinned by the arithmetic above, the
     overshoot came out of the LEFT edge instead. Measured at
     Bounce 50: the handle shot 42px out of its own track.

     A dial whose every setting above zero breaks the component
     is not a dial. Speed is the real question here — how fast
     it takes over once you let go — and the damping is derived
     to sit exactly on critical, so nothing overshoots at any
     setting of it.

     zeta = c / (2 * sqrt(k * m)), so c at zeta 1 is
     2 * sqrt(k * m). Written that way the knob can move the
     stiffness freely and the spring stays honest. */
  const stiff = 260 + (clamp(speed, 0, 100) / 100) * 640
  /* the COMMIT stays exactly on critical. It has a wall at the
     far end and the settle is what gives it a landing. */
  const spring = {
    type: 'spring' as const,
    stiffness: stiff,
    damping: 2 * Math.sqrt(stiff * 0.9),
    mass: 0.9,
  }
  /* ── the RETURN is not ───────────────────────────────────
     0.62 of critical, so it arrives with something left over
     rather than stopping dead. The overshoot never shows as
     movement — `seen` clamps the position at the wall — it
     shows as the squash above, which is the same energy
     spent somewhere it fits. */
  const home = { ...spring, damping: 2 * Math.sqrt(stiff * 0.9) * 0.62 }

  useEffect(
    () => () => {
      window.clearTimeout(beat.current)
      loose.current?.()
    },
    [],
  )

  /* ── THE DRAG IS FOLLOWED ON THE WINDOW ──────────────────
     It used to be followed on the track, with pointer capture
     to keep the events coming once the cursor left it. That is
     the textbook arrangement and it has one failure the
     textbook does not mention: capture is best-effort. The call
     is wrapped in a try/catch here — it throws on a synthetic
     pointer id — and a browser can also drop it mid-gesture, on
     its own, when a touch turns into a system gesture or the
     pointer leaves the window. When that happened the release
     landed on some other element, the track never heard it, and
     the handle sat held at the far end forever: reported as "I
     slide all the way to the end with my cursor outside the
     slider and it stays in a constant drag state".

     Listening on the window removes the dependency. The events
     reach it whatever they are retargeted to and whether or not
     the capture survived, so a release ANYWHERE ends the drag —
     which is what a slider promises: your finger owns the
     handle until you lift it, not until you wander off the
     track. Capture stays on because it still suppresses text
     selection and the grip's own hover, but nothing depends on
     it any more.

     ── AND IT IS BOUND AT THE PRESS, NOT IN AN EFFECT ───────
     The first version of this bound them from a `useEffect` on
     `held`, which is the tidier-looking arrangement and drops
     moves: an effect does not run until React has committed the
     render, and a fast flick can put its first pointermove in
     that gap. That first move is the one that sets the grab
     offset, so losing it means the whole drag does nothing —
     measured, with the handle sitting at home after a full
     sweep. Bound inside `down`, they are live on the same tick
     as the press. */
  const loose = useRef<(() => void) | null>(null)
  /* the handlers are rebuilt every render and the listeners are
     not, so they are reached through a ref rather than captured
     — live rather than one render stale */
  const live = useRef<{
    move: (e: PointerEvent) => void
    up: (e: PointerEvent) => void
  }>({ move: () => {}, up: () => {} })

  const watch = () => {
    loose.current?.()
    const onMove = (e: PointerEvent) => live.current.move(e)
    const onUp = (e: PointerEvent) => {
      if (grip.current?.id !== e.pointerId) return
      live.current.up(e)
      loose.current?.()
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    loose.current = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      loose.current = null
    }
  }

  /* ── everything else is read off x ───────────────────────
     The wash behind the handle, the label giving up its ink,
     and the arrow fading as the end approaches are three
     readings of one number rather than three things animated
     toward the same moment. Same rule the checklist follows. */
  /* ── and both readings clamp ─────────────────────────────
     The spring is critically damped so x should never go below
     zero, but a handle that can paint outside its own groove is
     one line away from doing it again the next time somebody
     touches these numbers. `seen` is what the transform uses;
     `x` stays the honest value the drag wrote. */
  const seen = useTransform(x, (v) => clamp(v, 0, TRAVEL))

  /* ── the overshoot becomes a SQUASH ──────────────────────
     The return spring is under-damped now, so it wants to
     carry past zero — and it cannot: at zero the handle is
     already against the end of its track, and four pixels of
     inset is not room to bounce in. Letting it through was
     measured at 42px outside the block when the commit spring
     was under-damped.

     So the position clamps and the energy that would have
     carried it past turns into compression instead. That is
     what a bounce off a wall IS, and it reads as a soft
     landing rather than a stop. `over` is the part of the
     spring that went past; the two scales are read off it, and
     they multiply so area is kept — the ball's rule.

     Origin at the LEFT edge, because that is the wall it hit.
     The BounceDot puts its origin at the foot for the same
     reason. */
  const over = useTransform(x, (v) => Math.max(0, -v))
  /* 8%, and the cap is the number that matters rather than the
     divisor: the return overshoots by about 18 units, so any
     real landing reaches the ceiling and the ceiling IS the
     squash. 14 was measured first and reads as a squish; 8 is
     a give. */
  const squash = useTransform(over, (o) => 1 - Math.min(0.08, o / 110))
  const wash = useTransform(seen, (v) => v + GRIP)
  const say = useTransform(seen, [0, TRAVEL * 0.55], [1, 0])
  const arrow = useTransform(seen, (v) =>
    clamp(1 - (v - TRAVEL * 0.55) / (TRAVEL * 0.4), 0, 1),
  )
  /* both scales ride the same product — the swell has to be
     multiplied INTO the transform rather than set as its own
     `scale` property, which applies first and would move the
     handle along the track it is sitting on. That bug is
     written up on the liquid toggle. */
  const sx = useTransform(squash, (q) => q * (hot && !held && !done ? SWELL : 1))
  const sy = useTransform(squash, (q) => (1 / q) * (hot && !held && !done ? SWELL : 1))

  const local = (clientX: number) => {
    const box = track.current?.getBoundingClientRect()
    if (!box) return 0
    /* the block is drawn at a fraction of its own size on the
       wall and larger in the overlay, so a pointer delta in
       screen pixels is not a delta in the component's own. The
       rect's width against the width it is laid out at IS that
       scale, and dividing by it puts the finger back into the
       coordinates the geometry above is written in. */
    const k = box.width / span
    return (clientX - box.left) / (k || 1)
  }

  const finish = () => {
    // Commit the full-width state before the mail client can take focus.
    flushSync(() => setDone(true))
    beat.current = window.setTimeout(() => {
      x.set(0)
      setDone(false)
    }, HOLD)
    onConfirm?.()
  }
  const down = (e: ReactPointerEvent) => {
    if (done || grip.current || e.button !== 0 || !e.isPrimary) return
    e.stopPropagation()
    x.stop()
    grip.current = { id: e.pointerId, grab: local(e.clientX) - x.get() }
    setHeld(true)
    /* it throws if the id is not a live pointer — a synthetic
       event from a test or a rehearsal is exactly that — and
       the drag works without it, so it must not take the grab
       down with it */
    try {
      track.current?.setPointerCapture(e.pointerId)
    } catch {
      /* not live */
    }
    watch()
  }

  /* both handlers take the NATIVE event as well as React's,
     because the ones that matter now arrive from `window`.
     The two shapes agree on the only two fields read here. */
  const move = (e: PointerEvent | ReactPointerEvent) => {
    const g = grip.current
    if (!g || g.id !== e.pointerId) return
    x.set(clamp(local(e.clientX) - g.grab, 0, TRAVEL))
  }

  const up = (e: PointerEvent | ReactPointerEvent) => {
    const g = grip.current
    if (!g || g.id !== e.pointerId) return
    grip.current = null
    /* ── AND THE RELEASE IS GUARDED TOO ────────────────────
       It throws when the pointer was never captured, which the
       guard above makes possible — and unguarded it threw
       before setHeld(false), leaving the handle stuck wherever
       the drag ended. Three blocks on this bench have had that
       exact bug; both halves of the pair throw. */
    try {
      track.current?.releasePointerCapture?.(e.pointerId)
    } catch {
      /* never captured */
    }
    setHeld(false)
    const releasedAt = clamp(local(e.clientX) - g.grab, 0, TRAVEL)
    if (e.type === 'pointerup' && releasedAt >= mark - 3) {
      x.set(TRAVEL)
      finish()
    }
    else {
      animate(x, 0, home)
    }
  }

  live.current = { move, up }

  return (
    <div className="sld" style={{ width: span, height: H }}>
      <motion.div
        className="sld-track"
        ref={track}
        style={{ borderRadius: r }}
        data-held={held || undefined}
        data-done={done || undefined}
        onPointerDown={down}
      >
        {/* the part already crossed. It is not a progress bar —
            it is the ground the handle has covered, which is why
            it ends AT the handle rather than under it */}
        <motion.i
          className="sld-wash"
          aria-hidden="true"
          style={{ width: wash, borderRadius: gripR }}
        />

        <motion.span className="sld-say" style={{ opacity: say }}>
          {label}
        </motion.span>

        <motion.button
          type="button"
          className="sld-grip"
          onClick={(event) => {
            if (!done && event.detail === 0) {
              x.set(TRAVEL)
              finish()
            }
          }}
          onPointerEnter={() => setHot(true)}
          onPointerLeave={() => setHot(false)}
          style={{
            x: seen,
            scaleX: sx,
            scaleY: sy,
            width: GRIP,
            borderRadius: gripR,
          }}
          transition={{ type: 'spring', stiffness: 380, damping: 34, mass: 0.7 }}
          aria-label={done ? doneLabel : label}
        >
          <motion.span className="sld-arrow" style={{ opacity: arrow }} aria-hidden="true">
            <ArrowRight size={20} strokeWidth={2} />
          </motion.span>

          {/* the word only exists once there is room for it, and
              it arrives with the width rather than after it */}
          <motion.span
            className="sld-done"
            aria-hidden="true"
            initial={false}
            animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.7 }}
            transition={{ duration: 0.16, ease: [0.33, 0.55, 0.2, 1] }}
          >
            <Check size={20} strokeWidth={2} />
            {doneLabel}
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  )
}
