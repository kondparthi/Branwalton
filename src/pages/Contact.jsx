import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'

export default function Contact() {
  usePageMeta("Contact Us", "Contact Branwalton International School, Kondapur \u2014 phone, email, office hours and map.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Contact Us</span></div>
          <h1 className="reveal d1">Contact Us</h1>
          <p className="reveal d2">We'd love to hear from you — call, email, or drop by the school office.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid g-4 contact-cards">
          <div className="card reveal d1"><div className="icon bg-green"><i className="fa-solid fa-phone"></i></div><h3>Call Us</h3><p><a href="tel:+914048598699">040 48598699</a><br /><a href="tel:+917093096020">70930 96020</a></p></div>
          <div className="card reveal d2"><div className="icon bg-navy"><i className="fa-solid fa-envelope"></i></div><h3>Mail Us</h3><p><a href="mailto:info@branwaltonschools.com">info@branwaltonschools.com</a><br /><a href="mailto:rakesh@branwaltonschools.com">rakesh@branwaltonschools.com</a></p></div>
          <div className="card reveal d3"><div className="icon bg-orange"><i className="fa-solid fa-clock"></i></div><h3>Office Hours</h3><p>Mon – Fri: 10 AM – 2 PM<br />Sat – Sun: Closed</p></div>
          <div className="card reveal d4"><div className="icon bg-sky"><i className="fa-solid fa-location-dot"></i></div><h3>Address</h3><p>H.No. 1-111/1/B/6, Raghavendra Colony, Kondapur – 500084</p></div>
        </div>
      </section>
      <section className="section" style={{paddingTop: "0"}}>
        <div className="container split" style={{alignItems: "stretch"}}>
          <form className="form-card reveal left" action="#" method="post" onSubmit={demoSubmit}>
            <span className="eyebrow"><i className="fa-solid fa-paper-plane"></i>Get In Touch</span>
            <h2 style={{fontSize: "2rem"}}>Send us a message</h2>
            <div className="form-grid" style={{marginTop: "18px"}}>
              <div className="field"><label>First Name <span className="req">*</span></label><input name="first_name" required /></div>
              <div className="field"><label>Last Name</label><input name="last_name" /></div>
              <div className="field"><label>Email Address <span className="req">*</span></label><input type="email" name="email" required /></div>
              <div className="field"><label>Phone <span className="req">*</span></label><input type="tel" name="phone" required /></div>
              <div className="field full"><label>Subject</label><select name="subject"><option>Admission Enquiry</option><option>School Visit</option><option>Franchise</option><option>General</option></select></div>
              <div className="field full"><label>Message</label><textarea name="message"></textarea></div>
            </div>
            <button className="btn btn-primary" type="submit" style={{marginTop: "22px"}}><i className="fa-solid fa-paper-plane"></i>Send Message</button>
          </form>
          <div className="map reveal right"><iframe title="Branwalton International School location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Raghavendra%20Colony%20Kondapur%20Hyderabad%20500084&t=&z=15&ie=UTF8&iwloc=&output=embed"></iframe></div>
        </div>
      </section>

    </>
  )
}
