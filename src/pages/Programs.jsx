import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function Programs() {
  usePageMeta("Programs & Curriculum", "Pre-primary and primary programmes at Branwalton International School \u2014 Key Stages, subjects and assessment.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Programs</span></div>
          <h1 className="reveal d1">Programs &amp; Curriculum</h1>
          <p className="reveal d2">Encouraging children to be academically inquisitive and to take responsibility and initiative.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="reveal left">
            <span className="eyebrow"><i className="fa-solid fa-book-open"></i>Our Approach</span>
            <h2>A personalised learning environment</h2>
            <p>Our diverse primary school programme opens the door to a more structured phase of schooling, as young students build the correct foundations for a successful future.</p>
            <p>Under the guidance of our experienced team, children become truly global citizens, embark on a range of challenging extracurricular activities and make lifelong friends. Our programmes include core subjects, learning goals and tracking your child's progress.</p>
          </div>
          <div className="grid g-2 reveal right">
            <div className="card"><span className="num">01</span><div className="icon bg-green"><i className="fa-solid fa-shapes"></i></div><h3>Key Stage One</h3><p>Pre-Primary (KS1)</p></div>
            <div className="card"><span className="num">02</span><div className="icon bg-navy"><i className="fa-solid fa-graduation-cap"></i></div><h3>Key Stage Two</h3><p>Primary (KS2)</p></div>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal"><span className="eyebrow"><i className="fa-solid fa-trophy"></i>Four Aspects of Achievement</span><h2>What our programme develops</h2></div>
          <div className="grid g-4">
            <div className="card reveal d1"><div className="icon bg-orange"><i className="fa-solid fa-comment-dots"></i></div><h3>Expression</h3><p>Expressing oneself in oral and written form, and remembering facts accurately to use them constructively.</p></div>
            <div className="card reveal d2"><div className="icon bg-sky"><i className="fa-solid fa-puzzle-piece"></i></div><h3>Application</h3><p>Applying knowledge through practical tasks, problem solving, investigation and language.</p></div>
            <div className="card reveal d3"><div className="icon bg-green"><i className="fa-solid fa-people-group"></i></div><h3>Social Skills</h3><p>Working with others and taking on a leadership role within a group.</p></div>
            <div className="card reveal d4"><div className="icon bg-red"><i className="fa-solid fa-mountain-sun"></i></div><h3>Confidence</h3><p>Self-discipline and the commitment to learn and persevere even when tasks seem difficult.</p></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal"><span className="eyebrow"><i className="fa-solid fa-layer-group"></i>Subjects</span><h2>Major subjects &amp; areas of learning</h2></div>
          <div className="grid g-4">
            <div className="card reveal d1" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-green" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-spell-check"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>English</h3></div><div className="card reveal d2" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-navy" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-square-root-variable"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Mathematics</h3></div><div className="card reveal d3" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-orange" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-flask"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Science</h3></div><div className="card reveal d4" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-sky" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-computer"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Computers</h3></div><div className="card reveal d1" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-red" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-music"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Music</h3></div><div className="card reveal d2" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-green" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-earth-asia"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Geography</h3></div><div className="card reveal d3" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-navy" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-wifi"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Digital Literacy</h3></div><div className="card reveal d4" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-orange" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-robot"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>STEAM</h3></div><div className="card reveal d1" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-sky" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-person-running"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Physical Education</h3></div><div className="card reveal d2" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-red" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-palette"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Art</h3></div><div className="card reveal d3" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-green" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-heart"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>PSHE</h3></div><div className="card reveal d4" style={{padding: "24px", display: "flex", gap: "16px", alignItems: "center"}}><div className="icon bg-navy" style={{margin: "0", width: "52px", height: "52px", fontSize: "1.2rem", flex: "none"}}><i className="fa-solid fa-language"></i></div><h3 style={{margin: "0", fontSize: "1.1rem"}}>Telugu &amp; Hindi</h3></div>
          </div>
        </div>
      </section>
      <section className="section cream">
        <div className="container split">
          <div className="reveal left">
            <span className="eyebrow"><i className="fa-solid fa-chart-simple"></i>Assessment</span>
            <h2>How we assess &amp; track progress</h2>
            <p>All Key Stage One and Two pupils have a baseline assessment at the start of the academic year. Using this, teachers predict end-of-year attainment and set individual targets for English and Numeracy, shared with parents.</p>
            <p>Gifted and talented students can be identified at this point, as can students who need to join support programmes. At regular intervals, teachers review each student's attainment and create individual support plans.</p>
          </div>
          <div className="panel reveal right">
            <h3><i className="fa-solid fa-list-check bg-green"></i>Through the year we assess by</h3>
            <ul className="check-list">
              <li><i className="fa-solid fa-check"></i>Observing them working in their ability groups</li>
              <li><i className="fa-solid fa-check"></i>Asking questions and giving complex problems to solve</li>
              <li><i className="fa-solid fa-check"></i>Looking at their completed work</li>
              <li><i className="fa-solid fa-check"></i>End-of-unit assessments</li>
              <li><i className="fa-solid fa-check"></i>External integrated CBSE-based assessments</li>
              <li><i className="fa-solid fa-check"></i>Regular online formative assessments</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container center">
          <div className="maxw-760 mx-auto reveal">
            <span className="eyebrow"><i className="fa-solid fa-mobile-screen"></i>Coming Soon</span>
            <h2>Resources in the Branwalton App</h2>
            <p>The following will be available digitally in the Branwalton App:</p>
            <div className="chips" style={{justifyContent: "center", marginTop: "20px"}}>
              <span><i className="fa-solid fa-book"></i>Primary Handbook</span><span><i className="fa-solid fa-spell-check"></i>English Curriculum Guide</span><span><i className="fa-solid fa-calculator"></i>Maths Curriculum Guide</span><span><i className="fa-solid fa-a"></i>Read &amp; Write Phonics</span><span><i className="fa-solid fa-house-laptop"></i>Home Learning Policy</span><span><i className="fa-solid fa-file-lines"></i>Primary Report (Q&amp;A)</span>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
