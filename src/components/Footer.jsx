import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { directionsUrl, practice } from '../data'
export default function Footer() {
  return <footer className="bg-[#102f32] text-white">
    <div className="container-shell grid gap-10 py-14 md:grid-cols-3">
      <div data-scroll-reveal><div className="font-display text-2xl">Oxford Dental Centre</div><p className="mt-4 max-w-sm text-sm leading-7 text-white/70">Personalised dental care in a comfortable and welcoming environment in Oxford.</p><Link to="/book-appointment" className="footer-cta mt-6">Book an appointment <ArrowRight size={17}/></Link></div>
      <div data-scroll-reveal style={{ transitionDelay: '100ms' }}><h3 className="footer-heading">Contact</h3><ul className="mt-4 space-y-4 text-sm text-white/75">
        <li className="flex gap-3"><MapPin size={17}/><div><span className="block">{practice.address}</span><a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="footer-link mt-2 inline-block font-semibold text-[#D4AF37]">Get directions</a></div></li>
        <li className="flex gap-3"><Phone size={17}/><a className="footer-link" href={`tel:${practice.phone.replaceAll(' ', '')}`}>{practice.phone}</a></li>
        <li className="flex gap-3"><Mail size={17}/><a className="footer-link" href={`mailto:${practice.email}`}>{practice.email}</a></li>
        <li className="flex gap-3"><Clock size={17}/><span>{practice.openingHours}<br/>{practice.weekendHours}</span></li>
      </ul></div>
      <div data-scroll-reveal style={{ transitionDelay: '200ms' }}><h3 className="footer-heading">Explore</h3><div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/75">
        <Link className="footer-link" to="/about-us">About Us</Link><Link className="footer-link" to="/fees-and-finance">Fees &amp; Finance</Link><Link className="footer-link" to="/faqs">FAQs</Link><Link className="footer-link" to="/services">All Services</Link><Link className="footer-link" to="/general-dentistry">General Dentistry</Link><Link className="footer-link" to="/root-canal-treatment">Root Canal Treatment</Link><Link className="footer-link" to="/dentures">Dentures</Link><Link className="footer-link" to="/dental-implants">Dental Implants</Link><Link className="footer-link" to="/contact-us">Contact Us</Link>
      </div></div>
    </div>
    <div className="border-t border-white/10"><div data-scroll-reveal className="container-shell flex flex-col justify-between gap-2 py-5 text-xs text-white/55 sm:flex-row"><span>© {new Date().getFullYear()} Oxford Dental Centre. All rights reserved.</span><a href="https://www.lanternintelligencesolutions.com/" target="_blank" rel="noopener noreferrer" aria-label="Website designed and developed by Lantern Solutions" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D4AF37]"><span>Website by</span><span className="font-semibold text-white/75">Lantern Solutions</span><span aria-hidden="true">↗</span></a></div></div>
  </footer>
}