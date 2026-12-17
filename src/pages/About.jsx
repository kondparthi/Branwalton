import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function About() {
  usePageMeta("About Us", "About Branwalton International School, Kondapur \u2014 our story, vision, values and objectives.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>About Us</span></div>
          <h1 className="reveal d1">About Branwalton</h1>
          <p className="reveal d2">An independent school in Kondapur, Hyderabad, creating a close and caring school community since 2016.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="img-stack reveal left">
            <div className="main"><img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80" alt="Teacher with young students" /></div>
            <div className="accent"><img src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80" alt="Students smiling" /></div>
            <div className="tag"><b>3</b><span>Branches</span></div>
          </div>
          <div className="reveal right">
            <span className="eyebrow"><i className="fa-solid fa-seedling"></i>A Great Place to Learn &amp; Grow</span>
            <h2>Welcome to Branwalton International School</h2>
            <p>We aim to enhance the lives of our children by fostering a positive self-concept which encourages intellectual, physical and social development, resulting in successful participation in the school. Students live out the ethos of courtesy, consideration and cooperation through all of our learning programs.</p>
            <p>Teachers provide a full and balanced curriculum that encourages supported risk-taking and caters to individual student needs, regardless of their abilities, while challenging their strengths.</p>
            <ul className="check-list">
              <li><i className="fa-solid fa-check"></i>Highly motivated staff with a wide range of experience and expertise</li>
              <li><i className="fa-solid fa-check"></i>Play-based and small-group learning with interactive whiteboards</li>
              <li><i className="fa-solid fa-check"></i>A diverse school community that celebrates cultural identity</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="grid g-3">
            <div className="panel reveal d1"><h3><i className="fa-solid fa-calculator bg-navy"></i>Daily Literacy &amp; Numeracy</h3><p>Every day includes a dedicated literacy and numeracy block, with explicit teaching using interactive whiteboards.</p></div>
            <div className="panel reveal d2"><h3><i className="fa-solid fa-palette bg-orange"></i>Specialist Programs</h3><p>Music, visual arts and physical education, with IT and nature pedagogy embedded across curriculum areas.</p></div>
            <div className="panel reveal d3"><h3><i className="fa-solid fa-tv bg-green"></i>Modern Classrooms</h3><p>Large-screen TVs, smart boards and computers support play-based and small-group learning.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="vision">
        <div className="container">
          <div className="split">
            <div className="reveal left">
              <span className="eyebrow"><i className="fa-solid fa-eye"></i>Our Vision</span>
              <h2>To foster a love of learning</h2>
              <div className="quote"><p>Branwalton International School aims to foster a love of learning in a community that is inclusive, nurturing and engaged.</p></div>
              <p>The primary purpose of Branwalton is to prepare your child for life in the modern world. Educational experiences provide balance and variety among physical, mental and social activities as the child's world of awareness is extended from the home to the classroom.</p>
            </div>
            <div className="reveal right">
              <span className="eyebrow"><i className="fa-solid fa-bullseye"></i>Our Objectives</span>
              <h2>What we work towards</h2>
              <ul className="check-list">
                <li><i className="fa-solid fa-check"></i>Resilient, confident and caring students</li>
                <li><i className="fa-solid fa-check"></i>Motivate and engage students through structured play and enquiry-based learning</li>
                <li><i className="fa-solid fa-check"></i>Support students to achieve their best across all aspects of the curriculum</li>
                <li><i className="fa-solid fa-check"></i>Practise and teach environmental responsibility and sustainability</li>
                <li><i className="fa-solid fa-check"></i>Open and respectful communication between all members of the school community</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-gem"></i>Our Values</span>
            <h2>Five values that guide every day</h2>
          </div>
          <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))"}}>
            <div className="card value reveal d1"><div className="icon bg-green"><i className="fa-solid fa-people-roof"></i></div><h3>Community</h3><p>A culture that supports friendship and belonging.</p></div>
            <div className="card value reveal d2"><div className="icon bg-navy"><i className="fa-solid fa-handshake-angle"></i></div><h3>Respect</h3><p>For one's self, other people and the environment.</p></div>
            <div className="card value reveal d3"><div className="icon bg-orange"><i className="fa-solid fa-children"></i></div><h3>Inclusivity</h3><p>Focusing on personal strengths, collaboration and diversity.</p></div>
            <div className="card value reveal d1"><div className="icon bg-red"><i className="fa-solid fa-palette"></i></div><h3>Creativity</h3><p>Exploring and expressing ourselves through the Arts.</p></div>
            <div className="card value reveal d2"><div className="icon bg-sky"><i className="fa-solid fa-leaf"></i></div><h3>Sustainability</h3><p>Teaching the skills needed for a sustainable future.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-clock-rotate-left"></i>Our Journey</span>
            <h2>Milestones along the way</h2>
          </div>
          <div className="timeline">
            <div className="tl-item reveal"><div className="tl-card"><span className="tl-year">2016</span><h3>Branwalton opens</h3><p>The school opens under founding Directors Mr. Rakesh and Mrs. Latha, with staff commissioned "to guide and instruct the students in their care". The Hearing Unit also opens this year.</p></div></div>
            <div className="tl-item reveal"><div className="tl-card"><span className="tl-year">2017</span><h3>Early Learning Centre</h3><p>Our Early Learning Centre officially opens, introducing continuous learning for students from three years of age.</p></div></div>
            <div className="tl-item reveal"><div className="tl-card"><span className="tl-year">Growth</span><h3>New facilities</h3><p>Further works extend the school's facilities to include the Performing Arts Centre and the Physical Education and Sports Complex.</p></div></div>
            <div className="tl-item reveal"><div className="tl-card"><span className="tl-year">2021</span><h3>Shared success</h3><p>The Branwalton community celebrates success across all aspects of school life, with the commitment of students, parents and the wider school community.</p></div></div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
