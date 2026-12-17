import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV, SITE } from '../data/site'

const path = (to) => to.split('#')[0]

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close drawer on route change; lock body scroll while open
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (item) =>
    path(item.to) === pathname || (item.children || []).some((c) => path(c.to) === pathname)

  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <Link to="/" className="logo" aria-label="Branwalton International School home">
            <img src="/assets/img/logo.png" height="68" alt="Branwalton International School logo" />
          </Link>
          <nav aria-label="Main">
            <ul className="nav">
              {NAV.map((item) => (
                <li key={item.label} className={isActive(item) ? 'active' : undefined}>
                  <Link to={item.to}>
                    {item.label} {item.children && <i className="fa-solid fa-chevron-down caret"></i>}
                  </Link>
                  {item.children && (
                    <div className="dropdown">
                      {item.children.map((c) => (
                        <Link key={c.to} to={c.to}><i className={`fa-solid ${c.icon}`}></i>{c.label}</Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-cta">
            <a href={`tel:${SITE.phoneLink}`} className="btn btn-outline"><i className="fa-solid fa-phone"></i>Call</a>
            <Link to="/admissions#apply" className="btn btn-primary">Apply Now <i className="fa-solid fa-arrow-right"></i></Link>
            <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
              <i className="fa-solid fa-bars-staggered"></i>
            </button>
          </div>
        </div>
      </header>

      <div className="drawer-backdrop" onClick={() => setOpen(false)}></div>
      <aside className="drawer" aria-label="Mobile menu" aria-hidden={!open}>
        <div className="drawer-head">
          <img src="/assets/img/logo.png" alt="Branwalton" />
          <button className="drawer-close" onClick={() => setOpen(false)} aria-label="Close menu"><i className="fa-solid fa-xmark"></i></button>
        </div>
        <div className="drawer-nav">
          {NAV.map((item) => (
            <div key={item.label}>
              <Link className={path(item.to) === pathname ? 'active' : ''} to={item.to}>
                <i className={`fa-solid ${item.icon}`}></i>{item.label}
              </Link>
              {item.children && (
                <div className="sub">
                  {item.children.filter((c) => c.to !== item.to).map((c) => (
                    <Link key={c.to} className={c.to === pathname ? 'active' : ''} to={c.to}>{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <Link to="/admissions#apply" className="btn btn-primary">Apply for Admission</Link>
          <a href={`tel:${SITE.phoneLink}`} className="btn btn-navy"><i className="fa-solid fa-phone"></i>{SITE.phone}</a>
        </div>
      </aside>
    </>
  )
}
