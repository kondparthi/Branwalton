import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'

export default function Franchise() {
  usePageMeta("Pre-Primary School Franchise", "Open a Branwalton pre-primary school franchise \u2014 360-degree support, training, software and no royalty.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Franchise</span></div>
          <h1 className="reveal d1">Open a Pre-Primary School Franchise</h1>
          <p className="reveal d2">Start your own Branwalton school in your city with full academic, marketing and set-up support.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="reveal left">
            <span className="eyebrow"><i className="fa-solid fa-handshake"></i>Partner With Us</span>
            <h2>Your dream school, our proven model</h2>
            <div className="quote" style={{marginTop: "10px"}}><p style={{fontSize: "1.05rem"}}>Looking to start a pre-primary school franchise in your city? Want to know how to start a pre-primary school in India? Branwalton can help.</p></div>
            <p>Education is a sector that stays strong regardless of economic conditions. It takes more than bricks, mortar and teachers to build a school — the Branwalton team helps you create your dream school. Once your franchise is approved, our interior and exterior design team works with you, and we help you choose the best location and market your school.</p>
            <a href="#franchise-form" className="btn btn-primary">Request Franchise Proposal <i className="fa-solid fa-arrow-right"></i></a>
          </div>
          <div className="img-stack reveal right"><div className="main"><img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80" alt="School building" /></div><div className="accent"><img src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80" alt="Students" /></div></div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal"><span className="eyebrow"><i className="fa-solid fa-star"></i>Benefits</span><h2>Why start a Branwalton franchise</h2></div>
          <div className="grid g-4">
            <div className="card reveal d1"><span className="num">01</span><div className="icon bg-green"><i className="fa-solid fa-circle-nodes"></i></div><h3>360-Degree Support</h3><p>Branwalton monitors, guides and directs the educational programme, staff recruitment, training and development, plus academic and non-academic procedures, infrastructure set-up, marketing and branding.</p></div><div className="card reveal d2"><span className="num">02</span><div className="icon bg-navy"><i className="fa-solid fa-chalkboard-user"></i></div><h3>Teacher &amp; Staff Training</h3><p>Professional development workshops for teachers, heads and non-academic staff so everyone shares the school's vision, philosophy and best practices.</p></div><div className="card reveal d3"><span className="num">03</span><div className="icon bg-sky"><i className="fa-solid fa-cloud"></i></div><h3>School Software</h3><p>A school application for management and owners — fee receipts, syllabus, order books, uniform and marketing material — with cloud backup and an Android/iOS parent app.</p></div><div className="card reveal d4"><span className="num">04</span><div className="icon bg-orange"><i className="fa-solid fa-school"></i></div><h3>Open Your Dream School</h3><p>Have land or resources? Our team helps you plan the design and location, coordinates interior and exterior design, and supports permissions.</p></div><div className="card reveal d1"><span className="num">05</span><div className="icon bg-red"><i className="fa-solid fa-user-check"></i></div><h3>Admission Support</h3><p>Digital marketing (Facebook, Instagram, Google, display, email) alongside offline promotion based on your locality.</p></div><div className="card reveal d2"><span className="num">06</span><div className="icon bg-yellow" style={{color: "var(--navy-900)"}}><i className="fa-solid fa-ban"></i></div><h3>No Royalty</h3><p>No royalty is charged on admissions, reducing the burden of sharing revenue.</p></div><div className="card reveal d3"><span className="num">07</span><div className="icon bg-green"><i className="fa-solid fa-book"></i></div><h3>Curriculum Support</h3><p>Integrated CBSE syllabus designed to suit each student's learning style while reducing mental pressure.</p></div><div className="card reveal d4"><span className="num">08</span><div className="icon bg-navy"><i className="fa-solid fa-helmet-safety"></i></div><h3>Infrastructure Set-up</h3><p>Full assistance from property search to finalisation, with our real estate and interior teams setting up infrastructure quickly.</p></div>
          </div>
        </div>
      </section>
      <section className="section" id="franchise-form">
        <div className="container split" style={{alignItems: "start"}}>
          <div className="reveal left">
            <span className="eyebrow"><i className="fa-solid fa-file-contract"></i>Franchise Enquiry</span>
            <h2>Get our franchise proposal</h2>
            <p>No prior experience is required to open a pre-primary school with us — we provide full training, recruitment and assistance. If you already have experience in education, you have an edge.</p>
            <ul className="check-list"><li><i className="fa-solid fa-check"></i>Both online and offline franchise support</li><li><i className="fa-solid fa-check"></i>360-degree marketing support</li><li><i className="fa-solid fa-check"></i>Minimum area required to open as per your convenience</li></ul>
            <p>Email: <a className="text-green" href="mailto:franchise@branwaltonschools.com"><b>franchise@branwaltonschools.com</b></a></p>
          </div>
          <form className="form-card reveal right" action="#" method="post" onSubmit={demoSubmit}>
            <div className="form-grid">
              <div className="field"><label>Your Name <span className="req">*</span></label><input name="name" required /></div>
              <div className="field"><label>Mobile Number <span className="req">*</span></label><input type="tel" name="mobile" required /></div>
              <div className="field full"><label>Email <span className="req">*</span></label><input type="email" name="email" required /></div>
              <div className="field"><label>City</label><input name="city" /></div>
              <div className="field"><label>Do you own property?</label><select name="property"><option>Yes</option><option>No</option><option>Planning to rent</option></select></div>
              <div className="field full"><label>Address</label><textarea name="address" style={{minHeight: "80px"}}></textarea></div>
              <div className="field full"><label>Message</label><textarea name="message"></textarea></div>
            </div>
            <button className="btn btn-primary" type="submit" style={{marginTop: "22px"}}><i className="fa-solid fa-paper-plane"></i>Submit Enquiry</button>
          </form>
        </div>
      </section>
      <Cta />
    </>
  )
}
