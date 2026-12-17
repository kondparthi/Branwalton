import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function Branches() {
  usePageMeta("Branches", "Branwalton International School branches in Kondapur, Miyapur and Vanasthalipuram, Hyderabad.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Branches</span></div>
          <h1 className="reveal d1">Our Branches</h1>
          <p className="reveal d2">Branwalton schools across Hyderabad — find the campus nearest to you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid g-3">
          <div className="branch reveal d1"><div className="thumb"><img src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80" alt="Kondapur campus" /><span className="tag">Head Office</span></div><div className="body"><h3>Kondapur</h3><ul><li><i className="fa-solid fa-location-dot"></i>H.No. 1-111/1/B/6, Raghavendra Colony, Kondapur, Hyderabad – 500084</li><li><i className="fa-solid fa-phone"></i><a href="tel:+914048598699">040 48598699</a></li><li><i className="fa-solid fa-clock"></i>Mon – Fri, 8:00 AM – 2:00 PM</li></ul><a href="https://www.google.com/maps/search/Branwalton+School+Kondapur+Hyderabad" target="_blank" rel="noopener" className="btn btn-outline"><i className="fa-solid fa-diamond-turn-right"></i>Get Directions</a></div></div><div className="branch reveal d2"><div className="thumb"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80" alt="Miyapur campus" /><span className="tag">Branch</span></div><div className="body"><h3>Miyapur</h3><ul><li><i className="fa-solid fa-location-dot"></i>Miyapur, Hyderabad, Telangana (add full address)</li><li><i className="fa-solid fa-phone"></i><a href="tel:+914048598699">040 48598699</a></li><li><i className="fa-solid fa-clock"></i>Mon – Fri, 8:00 AM – 2:00 PM</li></ul><a href="https://www.google.com/maps/search/Branwalton+School+Miyapur+Hyderabad" target="_blank" rel="noopener" className="btn btn-outline"><i className="fa-solid fa-diamond-turn-right"></i>Get Directions</a></div></div><div className="branch reveal d3"><div className="thumb"><img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80" alt="Vanasthalipuram campus" /><span className="tag">Branch</span></div><div className="body"><h3>Vanasthalipuram</h3><ul><li><i className="fa-solid fa-location-dot"></i>Vanasthalipuram, Hyderabad, Telangana (add full address)</li><li><i className="fa-solid fa-phone"></i><a href="tel:+914048598699">040 48598699</a></li><li><i className="fa-solid fa-clock"></i>Mon – Fri, 8:00 AM – 2:00 PM</li></ul><a href="https://www.google.com/maps/search/Branwalton+School+Vanasthalipuram+Hyderabad" target="_blank" rel="noopener" className="btn btn-outline"><i className="fa-solid fa-diamond-turn-right"></i>Get Directions</a></div></div>
        </div>
      </section>
      <Cta />
    </>
  )
}
