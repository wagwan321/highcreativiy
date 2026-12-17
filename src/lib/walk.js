// Screens held upright, phones and small tablets: they get the wall put together two niches over three.
export const TALL_QUERY = '(max-width: 899px) and (max-aspect-ratio: 4/5)'

// Where the full scroll choreography runs: wide and tall enough, or upright; and motion welcome.
// Both queries are written out again in stage.css and site.css.
export const WALK_QUERY = '(min-width: 900px) and (min-height: 560px) and (max-aspect-ratio: 23/10) and (prefers-reduced-motion: no-preference), (max-width: 899px) and (max-aspect-ratio: 4/5) and (min-height: 480px) and (prefers-reduced-motion: no-preference)'

// The dive from the wall into the first niche, in viewport heights. The wall stays pinned for DIVE;
// during the last LEAD of it the collections are already pinned underneath, so the two can cross-fade.
export const DIVE = 1.3
export const LEAD = 0.35

export const clamp01 = (v) => Math.min(1, Math.max(0, v))
// Moves off with the first turn of the wheel, keeps an even pace, and comes to rest. Never past its mark.
export const ease = (t) => 0.5 * (1 - (1 - t) ** 2) + 0.5 * t * t * (3 - 2 * t)

// Runs draw(value) on a spring-like trail behind a scroll-driven target, and sleeps when it arrives.
export function trail(target, draw, speed = 11) {
  let frame = 0
  let last = 0
  let x = null
  const tick = (now) => {
    const goal = target()
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    x = x === null ? goal : x + (goal - x) * (1 - Math.exp(-dt * speed))
    if (Math.abs(goal - x) < 0.0004) x = goal
    draw(x)
    frame = x === goal ? 0 : requestAnimationFrame(tick)
  }
  return {
    wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick) } },
    stop() { cancelAnimationFrame(frame); frame = 0; x = null },
  }
}
