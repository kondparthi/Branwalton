import { useEffect, useState } from 'react'

// Replace with real parent testimonials
const ITEMS = [
  { text: 'Add a real parent testimonial here — e.g. how their child has grown in confidence since joining Branwalton.', name: 'Parent Name', role: 'Parent of KS1 student', color: 'bg-green' },
  { text: 'Add a second testimonial — e.g. about the daily reports and how teachers keep parents informed.', name: 'Parent Name', role: 'Parent of KS2 student', color: 'bg-navy' },
  { text: 'Add a third testimonial — e.g. about the safe campus, celebrations and the caring school community.', name: 'Parent Name', role: 'Miyapur branch', color: 'bg-orange' },
]

export default function Testimonials({ items = ITEMS, interval = 5500 }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((n) => (n + 1) % items.length), interval)
    return () => clearInterval(t)
  }, [paused, items.length, interval, i])

  return (
    <div className="testi-wrap reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="testi-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {items.map((t, n) => (
          <div className="testi" key={n}>
            <div className="testi-card">
              <div className="stars">★★★★★</div>
              <p>“{t.text}”</p>
              <div className="who">
                <span className={t.color}>{t.name[0]}</span>
                <div><b>{t.name}</b><small>{t.role}</small></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="dots">
        {items.map((_, n) => (
          <button key={n} className={n === i ? 'active' : ''} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`}></button>
        ))}
      </div>
    </div>
  )
}
