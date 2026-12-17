import { useEffect, useState } from 'react'

export default function Toast() {
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    let t
    const onToast = (e) => {
      setMsg(e.detail || 'Thank you! Our team will contact you shortly.')
      clearTimeout(t)
      t = setTimeout(() => setMsg(null), 3800)
    }
    window.addEventListener('bw:toast', onToast)
    return () => { window.removeEventListener('bw:toast', onToast); clearTimeout(t) }
  }, [])
  return (
    <div className={`toast${msg ? ' show' : ''}`} role="status">
      <i className="fa-solid fa-circle-check"></i>{msg || 'Thank you!'}
    </div>
  )
}
