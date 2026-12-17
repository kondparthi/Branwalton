import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function OnlineSchool() {
  usePageMeta("Online School Program", "Branwalton's Online School Program \u2014 hybrid, blended and mixed-model learning.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Online School Program</span></div>
          <h1 className="reveal d1">Online School Program</h1>
          <p className="reveal d2">Hybrid, blended and mixed-model learning that fits your child's pattern and pace.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="reveal left">
            <span className="eyebrow"><i className="fa-solid fa-laptop-code"></i>Learning Beyond Walls</span>
            <h2>Face-to-face values, digital flexibility</h2>
            <p>Our online school programme focuses on hybrid learning, with lessons taught simultaneously in person and online. Parents get access to all education materials, resources and tools.</p>
            <p>Branwalton follows a brick-and-mortar education system, and technology is used to complement traditional classroom learning. Online classes combined with hands-on exercises, real-world exploration and thorough assessments can be highly beneficial to learning progress.</p>
            <p>Teachers and parents act as anchors and mentors, curating the content children are exposed to.</p>
          </div>
          <div className="img-stack reveal right">
            <div className="main"><img src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=900&q=80" alt="Child attending an online class" /></div>
            <div className="accent"><img src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80" alt="Laptop learning" /></div>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal"><span className="eyebrow"><i className="fa-solid fa-diagram-project"></i>Three Learning Models</span><h2>Choose the model that fits</h2></div>
          <div className="grid g-3">
            <div className="card reveal d1"><span className="num">01</span><div className="icon bg-green"><i className="fa-solid fa-arrows-rotate"></i></div><h3>Hybrid Learning</h3>
              <ul className="check-list" style={{margin: "14px 0 0"}}><li><i className="fa-solid fa-check"></i>Flexible teaching and learning</li><li><i className="fa-solid fa-check"></i>Different methodologies for more types of learners</li><li><i className="fa-solid fa-check"></i>Face-to-face community in the online programme</li><li><i className="fa-solid fa-check"></i>Both online and in-person classes</li></ul></div>
            <div className="card reveal d2"><span className="num">02</span><div className="icon bg-navy"><i className="fa-solid fa-blender"></i></div><h3>Blended Learning</h3><p>Integrates digital technologies, especially online tools and techniques.</p>
              <ul className="check-list" style={{margin: "14px 0 0"}}><li><i className="fa-solid fa-check"></i>Personalised needs</li><li><i className="fa-solid fa-check"></i>Structured environments</li><li><i className="fa-solid fa-check"></i>No technology learning curves</li><li><i className="fa-solid fa-check"></i>More peer-to-peer interaction</li></ul></div>
            <div className="card reveal d3"><span className="num">03</span><div className="icon bg-orange"><i className="fa-solid fa-shuffle"></i></div><h3>Mixed Model Learning</h3><p>Mainly face-to-face teaching combined with virtual experiences. Teachers rearrange learning spaces into flexible areas where students choose when and where they learn, supporting self-directed learning.</p></div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
