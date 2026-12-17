import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { demoSubmit } from '../lib/forms'
import Cta from '../components/Cta'
import Gallery from '../components/Gallery'
import { galleryItems } from '../data/content'

export default function GalleryPage() {
  usePageMeta("Photo Gallery", "Photo gallery of Branwalton International School \u2014 events, activities, sports and campus life.")
  return (
    <>
      <section className="page-hero">
        <div className="bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1800&q=80')"}}></div>
        <span className="deco d1"></span><span className="deco d2"></span><span className="deco d3"></span>
        <div className="container">
          <div className="breadcrumb reveal"><Link to="/"><i className="fa-solid fa-house" style={{fontSize: ".75rem", opacity: "1"}}></i> Home</Link><i className="fa-solid fa-chevron-right"></i><span>Gallery</span></div>
          <h1 className="reveal d1">Photo Gallery</h1>
          <p className="reveal d2">Celebrations, activities and everyday moments at Branwalton.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Gallery items={galleryItems} filters />
        </div>
      </section>
      <Cta />
    </>
  )
}
