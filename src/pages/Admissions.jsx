import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'
import Faq from '../components/Faq'
import { faqs } from '../data/content'

export default function Admissions() {
  usePageMeta("Admissions", "Apply for admission at Branwalton International School, Kondapur \u2014 online application form, process and FAQs.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Admissions</span></div>
          <h1 className="reveal d1">Admissions</h1>
          <p className="reveal d2">A fast and smooth admission process — apply online or visit the school.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal"><span className="eyebrow"><i className="fa-solid fa-route"></i>How It Works</span><h2>Admission in four simple steps</h2><p>Enrol your child through an online application or a school visit.</p></div>
          <div className="steps">
            <div className="step reveal d1"><i className="fa-solid fa-phone-volume"></i><h3>Enquire</h3><p>Call, email or chat with the Branwalton team about your questions.</p></div>
            <div className="step reveal d2"><i className="fa-solid fa-school-flag"></i><h3>Visit</h3><p>Arrange a tour of the school and discuss your admission needs.</p></div>
            <div className="step reveal d3"><i className="fa-solid fa-file-signature"></i><h3>Apply</h3><p>Fill in the online admission form below with your child's details.</p></div>
            <div className="step reveal d4"><i className="fa-solid fa-champagne-glasses"></i><h3>Welcome</h3><p>Complete documentation and join the Branwalton family.</p></div>
          </div>
        </div>
      </section>
      <section className="section soft" id="apply">
        <div className="container">
          <div className="section-head center maxw-640 mx-auto reveal"><span className="eyebrow"><i className="fa-solid fa-pen-to-square"></i>Admission Form</span><h2>Apply for admission</h2><p>Fields marked <span style={{color: "var(--red)"}}>*</span> are required.</p></div>
          {/* Submissions are handled in src/lib/forms.js — connect it to your API / PHP endpoint */}
          <form className="form-card reveal" action="#" method="post" onSubmit={demoSubmit}>
            <div className="form-grid">
              <div className="fieldset-title"><i className="fa-solid fa-child"></i>Basic Details</div>
              <div className="field"><label>Name of the Student <span className="req">*</span></label><input name="student_name" required /></div>
              <div className="field"><label>Date of Birth (as per birth certificate) <span className="req">*</span></label><input type="date" name="dob" required /></div>
              <div className="field"><label>Father's Name <span className="req">*</span></label><input name="father_name" required /></div>
              <div className="field"><label>Mother's Name <span className="req">*</span></label><input name="mother_name" required /></div>
              <div className="fieldset-title"><i className="fa-solid fa-briefcase"></i>Occupation &amp; Education</div>
              <div className="field"><label>Father's Occupation</label><input name="father_occupation" /></div>
              <div className="field"><label>Mother's Occupation</label><input name="mother_occupation" /></div>
              <div className="field"><label>Father's Qualification</label><input name="father_qualification" /></div>
              <div className="field"><label>Mother's Qualification</label><input name="mother_qualification" /></div>
              <div className="fieldset-title"><i className="fa-solid fa-house"></i>Address &amp; Contact</div>
              <div className="field full"><label>Residential Address <span className="req">*</span></label><input name="residential_address" required /></div>
              <div className="field full"><label>Office Address</label><input name="office_address" /></div>
              <div className="field"><label>Mobile Number <span className="req">*</span></label><input type="tel" name="mobile" pattern="[0-9+ ]{10,15}" required /></div>
              <div className="field"><label>Alternative Number</label><input type="tel" name="alt_mobile" /></div>
              <div className="field"><label>Email Address</label><input type="email" name="email" /></div>
              <div className="field"><label>Nationality</label><input name="nationality" defaultValue="Indian" /></div>
              <div className="fieldset-title"><i className="fa-solid fa-user-shield"></i>Guardian (if applicable)</div>
              <div className="field"><label>Guardian Name</label><input name="guardian_name" /></div>
              <div className="field"><label>Guardian Address</label><input name="guardian_address" /></div>
              <div className="fieldset-title"><i className="fa-solid fa-clipboard-list"></i>Other Details</div>
              <div className="field"><label>Academic Year <span className="req">*</span></label><select name="academic_year" required><option>2026 – 2027</option><option>2027 – 2028</option></select></div>
              <div className="field"><label>Admission to Class <span className="req">*</span></label><select name="class" required><option value="">Select class</option><option>Play Group</option><option>Nursery</option><option>LKG</option><option>UKG</option><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option></select></div>
              <div className="field"><label>Preferred Branch</label><select name="branch"><option>Kondapur</option><option>Miyapur</option><option>Vanasthalipuram</option></select></div>
              <div className="field"><label>Preferred Visit Date</label><input type="date" name="visit_date" /></div>
            </div>
            <div style={{marginTop: "28px", display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap"}}>
              <button className="btn btn-primary" type="submit"><i className="fa-solid fa-paper-plane"></i>Submit Application</button>
              <span className="form-note"><i className="fa-solid fa-lock"></i> Your details are only used to process this admission.</span>
            </div>
          </form>
        </div>
      </section>
      <section className="section">
        <div className="container split" style={{alignItems: "start"}}>
          <div className="reveal left">
            <span className="eyebrow"><i className="fa-solid fa-circle-question"></i>FAQs</span>
            <h2>Questions parents often ask</h2>
            <p>Can't find an answer? Call <a href="tel:+914048598699" className="text-green"><b>040 48598699</b></a> or email <a className="text-green" href="mailto:info@branwaltonschools.com"><b>info@branwaltonschools.com</b></a>.</p>
            <div className="img-stack" style={{marginTop: "24px"}}><div className="main" style={{aspectRatio: "4/3"}}><img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80" alt="Happy student" /></div></div>
          </div>
          <Faq items={faqs} className="reveal right" />
        </div>
      </section>
      <Cta />
    </>
  )
}
