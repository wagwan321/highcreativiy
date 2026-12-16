import { Link } from 'react-router-dom'

// A link whose picture travels: the niche or piece you pick glides into its place on the next
// page (View Transitions). Browsers without it, and reduced motion, simply change page.
export default function MorphLink({ morph, onClick, children, ...rest }) {
  const carry = (e) => {
    onClick?.(e)
    const picked = e.currentTarget.querySelector(`[data-morph="${morph}"]`)
    if (!picked) return
    // A view-transition name may only appear once on the page.
    document.querySelectorAll(`[data-morph="${morph}"]`).forEach((el) => { el.style.viewTransitionName = 'none' })
    picked.style.viewTransitionName = morph
  }
  return <Link viewTransition onClick={carry} {...rest}>{children}</Link>
}
