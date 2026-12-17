import { useRef, useState } from 'react'

function FaqItem({ q, a, open, onToggle }) {
  const panel = useRef(null)
  return (
    <div className={`acc-item${open ? ' open' : ''}`}>
      <button className="acc-btn" aria-expanded={open} onClick={onToggle}>
        {q}<i className="fa-solid fa-plus"></i>
      </button>
      <div className="acc-panel" ref={panel} style={{ maxHeight: open ? panel.current?.scrollHeight : 0 }}>
        <p>{a}</p>
      </div>
    </div>
  )
}

export default function Faq({ items, className = '' }) {
  const [openIdx, setOpenIdx] = useState(null)
  return (
    <div className={`acc ${className}`}>
      {items.map((f, i) => (
        <FaqItem key={f.q} {...f} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
      ))}
    </div>
  )
}
