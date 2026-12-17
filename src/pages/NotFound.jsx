import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page Not Found', 'The page you are looking for could not be found.')
  return (
    <section className="section center">
      <div className="container maxw-640">
        <span className="eyebrow"><i className="fa-solid fa-compass"></i>Error 404</span>
        <h1>Oops! Page not found</h1>
        <p>The page you are looking for may have moved. Let's get you back on track.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
          <Link to="/" className="btn btn-primary">Back to Home <i className="fa-solid fa-arrow-right"></i></Link>
          <Link to="/contact" className="btn btn-outline">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}
