// Contact details & navigation — edit here, used across the site
export const SITE = {
  phone: '040 48598699',
  phoneLink: '+914048598699',
  mobile: '70930 96020',
  whatsapp: '917093096020',
  email: 'info@branwaltonschools.com',
}

export const NAV = [
  { label: 'Home', to: '/', icon: 'fa-house' },
  {
    label: 'About', to: '/about', icon: 'fa-circle-info',
    children: [
      { label: 'About School', to: '/about', icon: 'fa-school' },
      { label: 'Vision & Values', to: '/about#vision', icon: 'fa-eye' },
      { label: 'Founder & Director', to: '/founder', icon: 'fa-user-tie' },
      { label: 'Associate Director & Principal', to: '/principal', icon: 'fa-chalkboard-user' },
      { label: 'Our Team', to: '/team', icon: 'fa-people-group' },
    ],
  },
  {
    label: 'Academics', to: '/programs', icon: 'fa-graduation-cap',
    children: [
      { label: 'Programs & Curriculum', to: '/programs', icon: 'fa-book-open' },
      { label: 'Online School Program', to: '/online-school', icon: 'fa-laptop' },
      { label: 'Facilities', to: '/facilities', icon: 'fa-shapes' },
    ],
  },
  { label: 'Admissions', to: '/admissions', icon: 'fa-file-pen' },
  { label: 'Franchise', to: '/franchise', icon: 'fa-handshake' },
  { label: 'Branches', to: '/branches', icon: 'fa-location-dot' },
  { label: 'Gallery', to: '/gallery', icon: 'fa-images' },
  { label: 'Contact', to: '/contact', icon: 'fa-envelope' },
]
