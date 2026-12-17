import StoreWall from '../components/StoreWall.jsx'
import WallWalk from '../components/WallWalk.jsx'
import VisitBand from '../components/VisitBand.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { useStrides } from '../lib/strides.js'
import '../styles/stage.css'

export default function Home() {
  useStrides()
  return (
    <>
      <main>
        <StoreWall />
        <WallWalk />
        <VisitBand />
      </main>
      <SiteFooter />
    </>
  )
}
