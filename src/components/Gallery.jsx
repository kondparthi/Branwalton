import { useEffect, useState } from 'react'

const FILTERS = [
  ['all', 'All'], ['events', 'Events'], ['activities', 'Activities'], ['sports', 'Sports'], ['campus', 'Campus'],
]

export default function Gallery({ items, filters = false }) {
  const [active, setActive] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <>
      {filters && (
        <div className="filters reveal">
          {FILTERS.map(([key, label]) => (
            <button key={key} className={active === key ? 'active' : ''} onClick={() => setActive(key)}>{label}</button>
          ))}
        </div>
      )}
      <div className="masonry">
        {items.map((it, n) => (
          <figure key={it.src + n} className={`reveal d${(n % 3) + 1}${active !== 'all' && it.cat !== active ? ' hide' : ''}`}
            onClick={() => setLightbox(it)}>
            <img src={it.src} alt={it.title} loading="lazy" />
            <figcaption>{it.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className={`lightbox${lightbox ? ' show' : ''}`} onClick={(e) => e.target === e.currentTarget && setLightbox(null)}>
        <button aria-label="Close" onClick={() => setLightbox(null)}><i className="fa-solid fa-xmark"></i></button>
        {lightbox && <img src={lightbox.src} alt={lightbox.title} />}
      </div>
    </>
  )
}
