import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function Team() {
  usePageMeta("Our Team", "Meet the leadership and teachers of Branwalton International School, Kondapur.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Team</span></div>
          <h1 className="reveal d1">Our Team</h1>
          <p className="reveal d2">Experienced, caring educators who get to know every child in the class.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-crown"></i>Leadership</span>
            <h2>School leadership</h2>
          </div>
          <div className="grid" style={{gap: "30px"}}>
            <Link to="/founder" className="leader reveal left">
              <div className="photo"><img src="/assets/img/founder.jpg" alt="Mr. Rakesh Kakumanu" /></div>
              <div><span className="role">Founder &amp; Director</span><h3>Mr. Rakesh Kakumanu</h3><p>Leads the branding, marketing and creative departments across the schools — from advertisements and events to designing the spaces in the schools. Brand strategy, content creation and communication with external stakeholders are an intrinsic part of his responsibility.</p><span className="btn btn-outline" style={{marginTop: "6px"}}>Full Profile <i className="fa-solid fa-arrow-right"></i></span></div>
            </Link>
            <Link to="/principal" className="leader reveal right">
              <div className="photo"><img src="/assets/img/principal.jpg" alt="Mrs. Kancharla Josephin Latha" /></div>
              <div><span className="role">Associate Director &amp; Principal</span><h3>Mrs. Kancharla Josephin Latha</h3><p>Leads the team at Branwalton Schools. A versatile and innovative leader with an exceptional background in designing meaningful lesson plans, she sets curriculum expectations and promotes activities that support all-round development.</p><span className="btn btn-outline" style={{marginTop: "6px"}}>Full Profile <i className="fa-solid fa-arrow-right"></i></span></div>
            </Link>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container split">
          <div className="reveal left">
            <span className="eyebrow"><i className="fa-solid fa-person-chalkboard"></i>Branwalton Teachers</span>
            <h2>Early-years specialists</h2>
            <p>Our teachers have the experience and flexibility to build age-appropriate lessons and activities based around our curriculum. Branwalton lead teachers have:</p>
            <ul className="check-list">
              <li><i className="fa-solid fa-check"></i>A degree and/or an appropriate qualification to teach young children</li>
              <li><i className="fa-solid fa-check"></i>A minimum of two years' teaching experience</li>
              <li><i className="fa-solid fa-check"></i>Attended a professional development training programme</li>
            </ul>
            <p>Our teachers get to know every child in the class and plan lessons to meet each child's needs, helping them progress at their own pace.</p>
            <div className="badge-row"><span><i className="fa-solid fa-kit-medical"></i> First Aid certified</span><span><i className="fa-solid fa-shield-halved"></i> Child protection trained</span></div>
          </div>
          <div className="img-stack reveal right">
            <div className="main"><img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80" alt="Teacher with students" /></div>
            <div className="accent"><img src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=600&q=80" alt="Child reading with a teacher" /></div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
