import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Topbar from './Topbar'
import Header from './Header'
import Footer from './Footer'
import Toast from './Toast'
import useScrollEffects from '../hooks/useScrollEffects'
import { SITE } from '../data/site'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const [showTop, setShowTop] = useState(false)

  // scroll to top (or to #hash) on navigation
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 80)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useScrollEffects(pathname)

  return (
    <>
      <Topbar />
      <Header />
      <main key={pathname}>
        <Outlet />
      </main>
      <Footer />
      <a className="float-wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <i className="fa-brands fa-whatsapp"></i>
      </a>
      <button className={`to-top${showTop ? ' show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        <i className="fa-solid fa-arrow-up"></i>
      </button>
      <Toast />
    </>
  )
}
