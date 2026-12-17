import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function Principal() {
  usePageMeta("Mrs. K. Josephin Latha \u2013 Associate Director & Principal", "Mrs. Kancharla Josephin Latha, Associate Director and Principal of Branwalton International School \u2014 profile and Principal's message.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Principal</span></div>
          <h1 className="reveal d1">Associate Director &amp; Principal</h1>
          <p className="reveal d2">Leading teaching and learning at Branwalton with a dedication to lifelong learning.</p>
        </div>
      </section>

      <section className="section">
        <div className="container profile">
          <aside className="profile-card reveal left">
            <div className="photo"><img src="/assets/img/principal.jpg" alt="Mrs. Kancharla Josephin Latha, Associate Director and Principal" /></div>
            <div className="info">
              <h3>Mrs. Kancharla Josephin Latha</h3>
              <span className="role">Associate Director &amp; Principal</span>
              <div className="meta">
                <div><i className="fa-solid fa-school"></i>Branwalton International School</div>
                <div><i className="fa-solid fa-calendar-check"></i>Founding Director since 2016</div>
                <div><i className="fa-solid fa-envelope"></i><a href="mailto:info@branwaltonschools.com">info@branwaltonschools.com</a></div>
              </div>
              <Link to="/admissions#apply" className="btn btn-primary">Book a Meeting <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </aside>
          <div className="prose reveal right">
            <span className="eyebrow"><i className="fa-solid fa-chalkboard-user"></i>Meet Our Principal</span>
            <h2>A leader dedicated to <span className="squiggle">lifelong learning</span></h2>
            <p>Mrs. K. Josephin Latha leads the team at Branwalton Schools. She is a versatile and innovative leader with a dedication to lifelong learning and continuing education.</p>
            <p>She has an exceptional background in designing meaningful and effective lesson plans that engage students and enhance learning. She also sets expectations for which parts of the curriculum must be covered within the school year to achieve maximum learning opportunities, and promotes activities that support intellectual and all-round development of growing children.</p>
            <div className="resp">
              <div><i className="fa-solid fa-book bg-green"></i><div><h4>Curriculum Planning</h4><p>Year-long curriculum expectations and coverage.</p></div></div>
              <div><i className="fa-solid fa-lightbulb bg-navy"></i><div><h4>Lesson Design</h4><p>Meaningful lesson plans that engage students.</p></div></div>
              <div><i className="fa-solid fa-users bg-orange"></i><div><h4>Team Leadership</h4><p>Leading and developing Branwalton's teachers.</p></div></div>
              <div><i className="fa-solid fa-child-reaching bg-sky"></i><div><h4>All-round Growth</h4><p>Activities for intellectual and personal development.</p></div></div>
            </div>

            <h3>Principal's Message</h3>
            <p><strong style={{color: "var(--navy-900)"}}>Here at Branwalton…</strong> Since being appointed as the permanent Principal of Branwalton International School, I have been inspired by the joy and creativity of the children, delighted by the warmth and strength of our community, and highly motivated to journey with our staff through continuous school improvement.</p>
            <p>One of the joys of my role is meeting new families and welcoming them to consider our school for their children. We look forward to a strong future as these students grow, develop, progress, achieve and thrive as happy and capable ambassadors for our environment, community and world.</p>
            <div className="quote"><p>Anything we can teach inside, we can teach outside.</p></div>
            <p>Our school values are Community, Respect, Inclusivity, Creativity and Sustainability. Our school grounds provide rich opportunities to teach, learn and play inside and outside the classrooms. Through each school year we focus on four key areas:</p>
            <div className="chips" style={{margin: "18px 0 26px"}}>
              <span><i className="fa-solid fa-star"></i>Excellence in teaching and learning</span>
              <span><i className="fa-solid fa-shield-heart"></i>Safe and supportive environment</span>
              <span><i className="fa-solid fa-handshake"></i>Positive partnerships</span>
              <span><i className="fa-solid fa-award"></i>Distinctive school</span>
            </div>
            <p>Explicit teaching of Numeracy happens after recess, and specialist classes in Art, Music and Physical Education are scheduled across the week. Our areas for continuous school improvement are:</p>
            <ul className="check-list">
              <li><i className="fa-solid fa-check"></i>Up-skilled in systematic, synthetic phonics (letters and sounds)</li>
              <li><i className="fa-solid fa-check"></i>Reviewed our process for Students At Educational Risk (SAER)</li>
              <li><i className="fa-solid fa-check"></i>Considered Positive Behaviour Support (PBS)</li>
              <li><i className="fa-solid fa-check"></i>Continued STEAM initiatives and explored Nature Pedagogy</li>
            </ul>
            <p>Please contact our school office if you would like any further information about Branwalton International School.</p>
            <p className="signature">Mrs. Kancharla Josephin Latha</p>
            <div style={{display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "20px"}}>
              <Link to="/founder" className="btn btn-navy">Meet the Founder <i className="fa-solid fa-arrow-right"></i></Link>
              <Link to="/programs" className="btn btn-outline">Our Curriculum</Link>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
