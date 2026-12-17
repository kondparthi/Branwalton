import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="f-logo"><img src="/assets/img/logo.png" alt="Branwalton International School" /></Link>
            <p>An independent school in Kondapur, Hyderabad, creating a close and caring school community that encourages intellectual, physical and social development.</p>
            <div className="socials-f">
              <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" aria-label="X / Twitter"><i className="fa-brands fa-x-twitter"></i></a>
              <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about"><i className="fa-solid fa-chevron-right"></i>About Us</Link></li>
              <li><Link to="/founder"><i className="fa-solid fa-chevron-right"></i>Founder &amp; Director</Link></li>
              <li><Link to="/principal"><i className="fa-solid fa-chevron-right"></i>Principal</Link></li>
              <li><Link to="/team"><i className="fa-solid fa-chevron-right"></i>Our Team</Link></li>
              <li><Link to="/programs"><i className="fa-solid fa-chevron-right"></i>Programs</Link></li>
              <li><Link to="/facilities"><i className="fa-solid fa-chevron-right"></i>Facilities</Link></li>
              <li><Link to="/gallery"><i className="fa-solid fa-chevron-right"></i>Gallery</Link></li>
            </ul>
          </div>
          <div>
            <h4>Opening Hours</h4>
            <div className="hours">
              <div><span>Monday – Friday</span><span>8:00 AM – 2:00 PM</span></div>
              <div><span>Office Enquiries</span><span>10:00 AM – 2:00 PM</span></div>
              <div><span>Saturday</span><span>Closed</span></div>
              <div><span>Sunday</span><span>Closed</span></div>
            </div>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul className="f-contact">
              <li><i className="fa-solid fa-location-dot"></i><span>Head Office: H.No. 1-111/1/B/6, Raghavendra Colony, Kondapur, Hyderabad – 500084</span></li>
              <li><i className="fa-solid fa-phone"></i><a href="tel:+914048598699">040 48598699</a></li>
              <li><i className="fa-solid fa-mobile-screen"></i><a href="tel:+917093096020">70930 96020</a></li>
              <li><i className="fa-solid fa-envelope"></i><a href="mailto:info@branwaltonschools.com">info@branwaltonschools.com</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© <span>{new Date().getFullYear()}</span> Branwalton International School. All rights reserved.</span>
          <span><Link to="/admissions">Admissions</Link> · <Link to="/franchise">Franchise</Link> · <Link to="/contact">Contact</Link></span>
        </div>
      </div>
    </footer>
  )
}
