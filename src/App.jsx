import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Loader from './components/Loader'
import CardFx from './components/CardFx'
import Home from './pages/Home'
import About from './pages/About'
import Cycles, { CyclePage } from './pages/Cycles'
import SchoolLife from './pages/SchoolLife'
import Activities from './pages/Activities'
import News from './pages/News'
import Contact from './pages/Contact'
import PreRegistration from './pages/PreRegistration'
import NotFound from './pages/NotFound'

function ScrollTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) { document.querySelector(hash)?.scrollIntoView(); return }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">Aller au contenu</a>
      <Loader />
      <ScrollTop />
      <CardFx />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etablissement" element={<About />} />
          <Route path="/cycles" element={<Cycles />} />
          <Route path="/cycles/:slug" element={<CyclePage />} />
          <Route path="/vie-scolaire" element={<SchoolLife />} />
          <Route path="/activites" element={<Activities />} />
          <Route path="/actualites" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pre-inscription" element={<PreRegistration />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  )
}
