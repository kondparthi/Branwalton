import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function Facilities() {
  usePageMeta("Facilities", "Facilities at Branwalton International School \u2014 outdoor play, smart classrooms, soft play and parent engagement tools.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Facilities</span></div>
          <h1 className="reveal d1">Facilities</h1>
          <p className="reveal d2">Bright, spacious and safe spaces designed around how young children learn and play.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="bento">
            <div className="tile w2 h2 reveal"><img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1100&q=80" alt="Outdoor play area" /><h3>Outdoor Area</h3><p>Open space for activities, celebrations and festivals for learners and parents.</p></div>
            <div className="tile reveal d1"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80" alt="Classroom" /><h3>Smart Classrooms</h3><p>State-of-the-art equipment.</p></div>
            <div className="tile reveal d2"><img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=80" alt="Soft play" /><h3>Soft Play</h3><p>Indoor soft play equipment.</p></div>
            <div className="tile plain reveal d1"><i className="fa-solid fa-shield-heart"></i><h3>Built for Safety</h3><p>Equipment and furniture chosen with children's safety in mind.</p></div>
            <div className="tile reveal d2"><img src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=700&q=80" alt="Music" /><h3>Music &amp; Sound</h3><p>Music room and sound system.</p></div>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container grid g-3">
          <div className="panel reveal d1"><h3><i className="fa-solid fa-tree bg-green"></i>Outdoor Area</h3><ul className="check-list"><li><i className="fa-solid fa-check"></i>Open space</li><li><i className="fa-solid fa-check"></i>Space for various activities</li><li><i className="fa-solid fa-check"></i>Celebrations</li><li><i className="fa-solid fa-check"></i>Festivals for learners and parents</li><li><i className="fa-solid fa-check"></i>Swings, slides and trampoline</li></ul></div>
          <div className="panel reveal d2"><h3><i className="fa-solid fa-cubes bg-navy"></i>Indoor Activities</h3><ul className="check-list"><li><i className="fa-solid fa-check"></i>State-of-the-art equipment in each classroom</li><li><i className="fa-solid fa-check"></i>Bright, spacious classrooms with multiple activity areas</li><li><i className="fa-solid fa-check"></i>Indoor soft play equipment</li><li><i className="fa-solid fa-check"></i>Music and sound system</li><li><i className="fa-solid fa-check"></i>Safety-first furniture</li></ul></div>
          <div className="panel reveal d3"><h3><i className="fa-solid fa-mobile-screen-button bg-orange"></i>Parent Engagement</h3><ul className="check-list"><li><i className="fa-solid fa-check"></i>Digital student check-in &amp; check-out</li><li><i className="fa-solid fa-check"></i>Daily reports on the day's events</li><li><i className="fa-solid fa-check"></i>Monitoring progress and developmental milestones</li><li><i className="fa-solid fa-check"></i>Option to pay tuition fee online</li></ul></div>
        </div>
      </section>
      <Cta />
    </>
  )
}
