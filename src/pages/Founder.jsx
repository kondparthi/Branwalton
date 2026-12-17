import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function Founder() {
  usePageMeta("Mr. Rakesh Kakumanu \u2013 Founder & Director", "Mr. Rakesh Kakumanu, Founder and Director of Branwalton International School, leads branding, marketing and creative departments.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Founder &amp; Director</span></div>
          <h1 className="reveal d1">Founder &amp; Director</h1>
          <p className="reveal d2">The vision, creativity and brand leadership behind Branwalton Schools.</p>
        </div>
      </section>

      <section className="section">
        <div className="container profile">
          <aside className="profile-card reveal left">
            <div className="photo"><img src="/assets/img/founder.jpg" alt="Mr. Rakesh Kakumanu, Founder and Director" /></div>
            <div className="info">
              <h3>Mr. Rakesh Kakumanu</h3>
              <span className="role">Founder &amp; Director</span>
              <div className="meta">
                <div><i className="fa-solid fa-school"></i>Branwalton Schools, Hyderabad</div>
                <div><i className="fa-solid fa-calendar-check"></i>Founded the school in 2016</div>
                <div><i className="fa-solid fa-envelope"></i><a href="mailto:rakesh@branwaltonschools.com">rakesh@branwaltonschools.com</a></div>
              </div>
              <Link to="/contact" className="btn btn-primary">Connect with the Director <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </aside>
          <div className="prose reveal right">
            <span className="eyebrow"><i className="fa-solid fa-user-tie"></i>Meet Our Founder</span>
            <h2>Building a school brand that creates a <span className="squiggle">legacy</span></h2>
            <p>Mr. Rakesh Kakumanu leads the branding, marketing and creative departments across the Branwalton schools. His work ranges from advertisements and events to creatively designing the spaces children learn in every day.</p>
            <p>His passion has always been to pursue art, and his role lets him translate that passion into reality — whether it is designing a classroom, a hallway or an invitation, or conceptualising an event.</p>
            <div className="quote"><p>As a Director, he is constantly innovating to ensure that the Branwalton brand creates a legacy.</p></div>
            <h3>Areas of Leadership</h3>
            <div className="resp">
              <div><i className="fa-solid fa-bullhorn bg-green"></i><div><h4>Branding &amp; Strategy</h4><p>Brand strategy, look and feel across every branch.</p></div></div>
              <div><i className="fa-solid fa-pen-ruler bg-navy"></i><div><h4>Learning Spaces</h4><p>Creatively designing classrooms, hallways and campuses.</p></div></div>
              <div><i className="fa-solid fa-calendar-days bg-orange"></i><div><h4>Events</h4><p>Conceptualising school events and celebrations.</p></div></div>
              <div><i className="fa-solid fa-comments bg-sky"></i><div><h4>Communication</h4><p>Content creation and engaging external stakeholders.</p></div></div>
              <div><i className="fa-solid fa-chart-line bg-red"></i><div><h4>Marketing</h4><p>Advertising and outreach for admissions and franchises.</p></div></div>
              <div><i className="fa-solid fa-handshake bg-yellow" style={{color: "var(--navy-900)"}}></i><div><h4>Franchise Growth</h4><p>Bringing the Branwalton model to new cities.</p></div></div>
            </div>
            <h3>The Founding Story</h3>
            <p>The foundation for today's vibrant learning environment began in 2016, when the Branwalton School opened under its founding Directors, Mr. Rakesh and Mrs. Latha. Together with their staff, they were commissioned "to guide and instruct the students in their care".</p>
            <div style={{borderRadius: "24px", overflow: "hidden", marginTop: "24px", boxShadow: "var(--shadow-sm)", background: "linear-gradient(160deg,var(--green-50),#e7f0fb)"}}><img src="/assets/img/founders-duo.jpg" alt="Founding Directors Mr. Rakesh Kakumanu and Mrs. Kancharla Josephin Latha" /></div>
            <div style={{display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "30px"}}>
              <Link to="/principal" className="btn btn-navy">Meet the Principal <i className="fa-solid fa-arrow-right"></i></Link>
              <Link to="/franchise" className="btn btn-outline">Franchise Opportunities</Link>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
