import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToY } from '../lib/scroll.js'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    scrollToY(el ? el.getBoundingClientRect().top + window.scrollY : 0, { immediate: true })
  }, [pathname, hash])
  return null
}
