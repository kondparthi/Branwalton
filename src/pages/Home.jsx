import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'
import Testimonials from '../components/Testimonials'
import Gallery from '../components/Gallery'
import { homeGallery } from '../data/content'

export default function Home() {
  usePageMeta("Home", "Branwalton International School, Kondapur, Hyderabad \u2014 a close and caring pre-primary and primary school. Admissions open.")
  return (
    <>
      <section className="hero">
        <span className="shape blob1"></span><span className="shape blob2"></span>
        <i className="shape star fa-solid fa-star" style={{top: "14%", left: "46%"}}></i>
        <span className="shape dot" style={{background: "var(--orange)", top: "72%", left: "4%", animation: "float 5s infinite"}}></span>
        <span className="shape dot" style={{background: "var(--sky)", top: "22%", left: "3%", animation: "float 6s infinite reverse"}}></span>
        <div className="container">
          <div>
            <span className="eyebrow reveal"><i className="fa-solid fa-wand-magic-sparkles"></i>Admissions Open · Pre-Primary &amp; Primary</span>
            <h1 className="reveal d1">A Great Place to <span className="hl">Learn</span> and <span className="squiggle">Grow</span></h1>
            <p className="lead reveal d2">Branwalton International School is an independent school in Kondapur, Hyderabad — a close and caring community where children build the confidence, curiosity and skills for a rapidly changing world.</p>
            <div className="hero-actions reveal d3">
              <Link to="/admissions#apply" className="btn btn-primary"><i className="fa-solid fa-pen-to-square"></i>Enrol Today</Link>
              <Link to="/about" className="btn btn-outline">Discover Branwalton <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
            <div className="hero-trust reveal d4">
              <div><i className="fa-solid fa-book-open-reader bg-navy"></i>Integrated CBSE<br />Curriculum</div>
              <div><i className="fa-solid fa-shield-heart bg-red"></i>Safe, Child-first<br />Campus</div>
              <div><i className="fa-solid fa-location-dot bg-orange"></i>3 Branches in<br />Hyderabad</div>
            </div>
          </div>
          <div className="hero-visual reveal right">
            <div className="hero-img one"><img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80" alt="Children learning together in a bright classroom" /></div>
            <div className="hero-img two"><img src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80" alt="Young children painting and creating art" /></div>
            <div className="hero-badge b1"><i className="fa-solid fa-award bg-green"></i><div>Since 2016<small>Nurturing young minds</small></div></div>
            <div className="hero-badge b2"><i className="fa-solid fa-heart bg-red"></i><div>Play-based learning<small>Small-group teaching</small></div></div>
          </div>
        </div>
        <div className="wave"><svg viewBox="0 0 1440 70" preserveAspectRatio="none"><path d="M0,40 C240,80 480,0 720,30 C960,60 1200,10 1440,40 L1440,70 L0,70 Z" fill="#fff" /></svg></div>
      </section>

      <section className="section" style={{paddingTop: "40px"}}>
        <div className="container">
          <div className="grid g-4">
            <div className="card reveal d1"><span className="corner bg-yellow"></span><div className="icon bg-yellow"><i className="fa-solid fa-person-chalkboard"></i></div><h3>Expert Teachers</h3><p>Early-years specialists who plan lessons around each child's needs and pace.</p></div>
            <div className="card reveal d2"><span className="corner bg-red"></span><div className="icon bg-red"><i className="fa-solid fa-book-open"></i></div><h3>Quality Education</h3><p>Passionate, committed and result-driven staff with the best training and knowledge.</p></div>
            <div className="card reveal d3"><span className="corner bg-navy"></span><div className="icon bg-navy"><i className="fa-solid fa-building-columns"></i></div><h3>Infrastructure</h3><p>Modern classrooms, smart boards and safe play areas built around young learners.</p></div>
            <div className="card reveal d4"><span className="corner bg-sky"></span><div className="icon bg-sky"><i className="fa-solid fa-hands-holding-child"></i></div><h3>Best Practices</h3><p>Students, teachers, administration and parents play an active role in excellence.</p></div>
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop: "20px"}}>
        <div className="container split">
          <div className="img-stack reveal left">
            <div className="main"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80" alt="Teacher guiding students in a classroom" /></div>
            <div className="accent"><img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80" alt="Colourful learning blocks" /></div>
            <div className="tag"><b>2016</b><span>Established</span></div>
          </div>
          <div className="reveal right">
            <span className="eyebrow"><i className="fa-solid fa-school"></i>Welcome to Branwalton</span>
            <h2>Preparing your child for life in the <span className="squiggle">modern world</span></h2>
            <p>The children we have in school today will go on to have careers that haven't yet been invented. Complex thinking skills, the courage and resilience to think differently, and the ability to solve problems and resolve conflicts will matter.</p>
            <p>Branwalton helps children master these skills from a young age, while developing a strong social conscience and an awareness of the environment, their peers and the world around them.</p>
            <ul className="check-list two">
              <li><i className="fa-solid fa-check"></i>Daily Literacy &amp; Numeracy block</li>
              <li><i className="fa-solid fa-check"></i>Smart boards &amp; large-screen TVs</li>
              <li><i className="fa-solid fa-check"></i>Music, visual arts &amp; PE specialists</li>
              <li><i className="fa-solid fa-check"></i>Nature pedagogy &amp; STEAM</li>
            </ul>
            <Link to="/about" className="btn btn-navy">Read Our Story <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="marquee-track">
        <span>English<i className="fa-solid fa-star"></i></span><span>Mathematics<i className="fa-solid fa-star"></i></span><span>Science<i className="fa-solid fa-star"></i></span><span>Computers<i className="fa-solid fa-star"></i></span><span>Music<i className="fa-solid fa-star"></i></span><span>Geography<i className="fa-solid fa-star"></i></span><span>Digital Literacy<i className="fa-solid fa-star"></i></span><span>STEAM<i className="fa-solid fa-star"></i></span><span>Physical Education<i className="fa-solid fa-star"></i></span><span>Art<i className="fa-solid fa-star"></i></span><span>PSHE<i className="fa-solid fa-star"></i></span><span>Telugu &amp; Hindi<i className="fa-solid fa-star"></i></span><span>English<i className="fa-solid fa-star"></i></span><span>Mathematics<i className="fa-solid fa-star"></i></span><span>Science<i className="fa-solid fa-star"></i></span><span>Computers<i className="fa-solid fa-star"></i></span><span>Music<i className="fa-solid fa-star"></i></span><span>Geography<i className="fa-solid fa-star"></i></span><span>Digital Literacy<i className="fa-solid fa-star"></i></span><span>STEAM<i className="fa-solid fa-star"></i></span><span>Physical Education<i className="fa-solid fa-star"></i></span><span>Art<i className="fa-solid fa-star"></i></span><span>PSHE<i className="fa-solid fa-star"></i></span><span>Telugu &amp; Hindi<i className="fa-solid fa-star"></i></span>
      </div></div>

      <section className="section">
        <div className="container">
          <div className="stats reveal zoom">
            <div className="stat"><b data-count="2016">2016</b><span>Year Founded</span></div>
            <div className="stat"><b data-count="3">3</b><span>Branches in Hyderabad</span></div>
            <div className="stat"><b data-count="12" data-suffix="+">12+</b><span>Subjects &amp; Learning Areas</span></div>
            <div className="stat"><b data-count="2">2</b><span>Key Stages · KS1 &amp; KS2</span></div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-graduation-cap"></i>Our Programs</span>
            <h2>Learning pathways for every stage</h2>
            <p>A structured phase of schooling where young students build the correct foundations for a successful future.</p>
          </div>
          <div className="grid g-3">
            <Link to="/programs" className="prog reveal d1"><div className="thumb"><img src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=800&q=80" alt="Pre-primary children drawing" /><span className="pill">KEY STAGE ONE</span></div><div className="body"><h3>Pre-Primary (KS1)</h3><p>Play-based, small-group learning that builds language, numbers, social skills and a love of discovery.</p><span className="more">Explore <i className="fa-solid fa-arrow-right"></i></span></div></Link>
            <Link to="/programs" className="prog reveal d2"><div className="thumb"><img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80" alt="Primary students in class" /><span className="pill">KEY STAGE TWO</span></div><div className="body"><h3>Primary (KS2)</h3><p>Integrated CBSE curriculum with baseline assessments, individual targets and progress tracking shared with parents.</p><span className="more">Explore <i className="fa-solid fa-arrow-right"></i></span></div></Link>
            <Link to="/online-school" className="prog reveal d3"><div className="thumb"><img src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80" alt="Child learning online on a laptop" /><span className="pill">HYBRID</span></div><div className="body"><h3>Online School Program</h3><p>Hybrid, blended and mixed-model learning that combines face-to-face teaching with digital tools.</p><span className="more">Explore <i className="fa-solid fa-arrow-right"></i></span></div></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-shapes"></i>Campus Life</span>
            <h2>We are the best choice for your child</h2>
            <p>We aim to enhance the lives of our children by fostering a positive self-concept that encourages intellectual, physical and social development.</p>
          </div>
          <div className="bento">
            <div className="tile w2 h2 reveal"><img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=80" alt="Children playing outdoors" /><h3>Outdoor Play Area</h3><p>Swings, slides and a trampoline in open space for activities, celebrations and festivals.</p></div>
            <div className="tile plain reveal d1"><i className="fa-solid fa-heart-pulse"></i><h3>Safety First</h3><p>All equipment and furniture is selected with children's safety in mind.</p></div>
            <div className="tile reveal d2"><img src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=700&q=80" alt="Music class" /><h3>Music &amp; Sound</h3><p>Music room and sound system.</p></div>
            <div className="tile reveal d1"><img src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=700&q=80" alt="Child reading" /><h3>Reading &amp; Phonics</h3><p>Systematic synthetic phonics.</p></div>
            <div className="tile reveal d2"><img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80" alt="Art supplies" /><h3>Art Room</h3><p>Creativity through the Arts.</p></div>
          </div>
          <div className="center" style={{marginTop: "36px"}}><Link to="/facilities" className="btn btn-outline">View All Facilities <i className="fa-solid fa-arrow-right"></i></Link></div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-user-tie"></i>Leadership</span>
            <h2>Meet the people behind Branwalton</h2>
          </div>
          <div className="grid g-2">
            <Link to="/founder" className="leader compact reveal left">
              <div className="photo"><img src="/assets/img/founder.jpg" alt="Mr. Rakesh Kakumanu, Founder and Director" /></div>
              <div><span className="role">Founder &amp; Director</span><h3>Mr. Rakesh Kakumanu</h3><p>Leads branding, marketing and creative departments across the schools — constantly innovating so the brand creates a legacy.</p><span className="more-link">View Profile <i className="fa-solid fa-arrow-right"></i></span></div>
            </Link>
            <Link to="/principal" className="leader compact reveal right">
              <div className="photo"><img src="/assets/img/principal.jpg" alt="Mrs. Kancharla Josephin Latha, Associate Director and Principal" /></div>
              <div><span className="role">Associate Director &amp; Principal</span><h3>Mrs. K. Josephin Latha</h3><p>A versatile, innovative leader dedicated to lifelong learning and to meaningful, effective lesson design.</p><span className="more-link">View Profile <i className="fa-solid fa-arrow-right"></i></span></div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="video-card reveal zoom">
            <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1600&q=80" alt="Happy students at Branwalton" />
            <a className="play" href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="Watch our video"><i className="fa-solid fa-play"></i></a>
            <div className="vtext"><h3>Watch Our Video</h3><p>Take a peek inside a day at Branwalton International School.</p></div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-comments"></i>Parent Voices</span>
            <h2>What parents tell us</h2>
          </div>
          <Testimonials />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-images"></i>Photo Gallery</span>
            <h2>Moments from our school</h2>
          </div>
          <Gallery items={homeGallery} />
          <div className="center" style={{marginTop: "20px"}}><Link to="/gallery" className="btn btn-primary">View Full Gallery <i className="fa-solid fa-arrow-right"></i></Link></div>
        </div>
      </section>
      <Cta />
    </>
  )
}
