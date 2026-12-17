export default function Topbar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="tb-left">
          <a href="tel:+914048598699"><i className="fa-solid fa-phone"></i>040 48598699</a>
          <a href="mailto:info@branwaltonschools.com" className="hide-sm"><i className="fa-solid fa-envelope"></i>info@branwaltonschools.com</a>
          <span className="hide-sm"><i className="fa-solid fa-location-dot"></i>Kondapur · Miyapur · Vanasthalipuram</span>
        </div>
        <div className="tb-right">
          <span className="hide-sm"><i className="fa-solid fa-bullhorn"></i>Admissions Open</span>
          <div className="socials">
            <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="X / Twitter"><i className="fa-brands fa-x-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
          </div>
        </div>
      </div>
    </div>
  )
}
