import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Founder from './pages/Founder'
import Principal from './pages/Principal'
import Team from './pages/Team'
import Programs from './pages/Programs'
import OnlineSchool from './pages/OnlineSchool'
import Facilities from './pages/Facilities'
import Admissions from './pages/Admissions'
import Franchise from './pages/Franchise'
import Branches from './pages/Branches'
import GalleryPage from './pages/GalleryPage'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/founder" element={<Founder />} />
        <Route path="/principal" element={<Principal />} />
        <Route path="/team" element={<Team />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/online-school" element={<OnlineSchool />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/franchise" element={<Franchise />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
