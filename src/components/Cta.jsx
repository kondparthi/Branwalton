import { Link } from 'react-router-dom'

export default function Cta() {
  return (
    <>
      <section className="section" style={{paddingTop: "0"}}>
        <div className="container">
          <div className="cta reveal zoom">
            <div>
              <span className="eyebrow" style={{background: "rgba(255,255,255,.18)", color: "#fff"}}><i className="fa-solid fa-child-reaching"></i>Admissions Open</span>
              <h2>Call to Enrol Your Child</h2>
              <p>Our committed Parents and Citizens Association supports our school in realising its vision to foster a love of learning in a community that is inclusive, nurturing and engaged.</p>
            </div>
            <div className="actions">
              <a className="phone" href="tel:+914048598699"><i className="fa-solid fa-phone-volume"></i>040 48598699</a>
              <Link to="/admissions#apply" className="btn btn-navy">Book a School Visit <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
