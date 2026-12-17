import { useEffect } from 'react'
import { GLIDE, gliding } from './still.js'

// Anything marked data-tilt leans towards the pointer, with a glint that follows it.
export function useTilt() {
  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
    let held = null
    const release = () => {
      held?.style.removeProperty('--rx'); held?.style.removeProperty('--ry'); held?.removeAttribute('data-held'); held = null
    }
    const move = (e) => {
      const el = ok.matches && !gliding() && e.target.closest ? e.target.closest('[data-tilt]') : null
      if (el !== held) { release(); held = el; held?.setAttribute('data-held', '') }
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
      el.style.setProperty('--ry', `${((x - 0.5) * 16).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${((0.5 - y) * 12).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
    }
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', release)
    document.addEventListener(GLIDE, release)
    return () => { document.removeEventListener(GLIDE, release); document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', release); release() }
  }, [])
}
