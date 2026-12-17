import { createBrowserRouter, createRoutesFromElements, Outlet, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Collection from './pages/Collection.jsx'
import Piece from './pages/Piece.jsx'
import Visit from './pages/Visit.jsx'
import NotFound from './pages/NotFound.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { useSmoothScroll } from './lib/scroll.js'
import { useTilt } from './lib/tilt.js'
import { useStillness } from './lib/still.js'
import './styles/site.css'
import './styles/motion.css'

function Root() {
  useSmoothScroll()
  useStillness()
  useTilt()
  return (
    <>
      <Outlet />
      <ScrollToTop />
    </>
  )
}

export const router = createBrowserRouter(createRoutesFromElements(
  <Route element={<Root />}>
    <Route path="/" element={<Home />} />
    <Route path="/collections/:slug" element={<Collection />} />
    <Route path="/collections/:slug/:piece" element={<Piece />} />
    <Route path="/visit" element={<Visit />} />
    <Route path="*" element={<NotFound />} />
  </Route>
), {
  future: { v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true, v7_partialHydration: true, v7_skipActionErrorRevalidation: true },
})
