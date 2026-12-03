import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { practice, services } from '../data'

const nav = [
  ['Home', '/'],
  ['About Us', '/about-us'],
  ['Contact Us', '/contact-us'],
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const closeMenus = () => { setMobileOpen(false); setServicesOpen(false) }

  return <header className="sticky top-0 z-50 border-b border-forest/10 bg-white/95 backdrop-blur">
    <div className="bg-forest text-white">
      <div className="container-shell flex flex-wrap items-center justify-between gap-2 py-2 text-xs sm:text-sm">
        <span>Personalised dental care in Oxford</span>
        <a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="inline-flex items-center gap-2 font-semibold"><Phone size={14}/>{practice.phone}</a>
      </div>
    </div>
    <div className="container-shell flex min-h-[82px] items-center justify-between gap-5 py-3">
      <Link to="/" className="flex shrink-0 items-center gap-3" onClick={closeMenus}>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-forest font-display text-2xl text-white">O</span>
        <span className="leading-tight"><strong className="block font-display text-xl text-forest sm:text-2xl">Oxford Dental Centre</strong><small className="text-[10px] uppercase tracking-[.24em] text-teal">Personalised quality care</small></span>
      </Link>

      <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
        {nav.map(([label, to]) => <NavLink key={to} to={to} className={({isActive}) => `nav-link ${isActive ? 'nav-active' : ''}`}>{label}</NavLink>)}
        <div className="relative">
          <button type="button" className="nav-link inline-flex items-center gap-1" aria-expanded={servicesOpen} aria-controls="desktop-services-menu" onClick={() => setServicesOpen(v => !v)}>
            Services <ChevronDown size={15} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}/>
          </button>
          {servicesOpen && <div id="desktop-services-menu" className="absolute right-0 top-full z-50 mt-3 max-h-[70vh] w-72 overflow-y-auto rounded-xl border border-slate-100 bg-white p-2 shadow-soft">
            <Link to="/services" onClick={closeMenus} className="mb-1 block rounded-lg bg-mint px-3 py-2.5 text-sm font-bold text-forest hover:bg-mint/80">Explore all services <span aria-hidden="true">→</span></Link>
            {services.map(s => <Link key={s.path} to={s.path} onClick={closeMenus} className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-mint">{s.title}</Link>)}
          </div>}
        </div>
      </nav>
      <a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="btn-primary hidden lg:inline-flex">Call the practice</a>
      <button aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)} className="rounded-lg p-2 text-forest lg:hidden">{mobileOpen ? <X/> : <Menu/>}</button>
    </div>

    {mobileOpen && <nav className="max-h-[75vh] overflow-y-auto border-t border-slate-100 bg-white px-5 py-4 lg:hidden" aria-label="Mobile navigation">
      <div className="container-shell grid gap-1">
        {nav.map(([label, to]) => <NavLink key={to} onClick={closeMenus} to={to} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-forest hover:bg-mint">{label}</NavLink>)}
        <button type="button" onClick={() => setServicesOpen(v => !v)} aria-expanded={servicesOpen} className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-forest hover:bg-mint">Services <ChevronDown size={16} className={servicesOpen ? 'rotate-180' : ''}/></button>
        {servicesOpen && <div className="ml-3 grid border-l-2 border-mint pl-3">
          <Link to="/services" onClick={closeMenus} className="rounded-lg px-3 py-2 text-sm font-bold text-teal">Explore all services</Link>
          {services.map(s => <Link key={s.path} to={s.path} onClick={closeMenus} className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-mint">{s.title}</Link>)}
        </div>}
        <a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="btn-primary mt-3 justify-center">Call the practice</a>
      </div>
    </nav>}
  </header>
}
