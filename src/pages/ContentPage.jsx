import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Phone, ChevronRight } from 'lucide-react'
import SEO from '../components/SEO'
import { pageContent, practice, services } from '../data'

export default function ContentPage() {
  const { pathname } = useLocation()
  const page = pageContent[pathname] || pageContent['/about-us']
  const currentService = services.find(service => service.path === pathname)
  return <>
    <SEO title={`${page.title} | Oxford Dental Centre`} description={page.description} path={pathname}/>
    {currentService ? (
      <section className="relative isolate min-h-[420px] overflow-hidden bg-[#123B66]">
        <img
          src={currentService.image}
          alt={`${currentService.title} at Oxford Dental Centre`}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#123B66]/95 via-[#123B66]/82 to-[#123B66]/20" />
        <div className="container-shell relative py-16 sm:py-20">
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-white/75"><Link to="/" className="hover:text-[#D4AF37]">Home</Link><ChevronRight size={13}/><Link to="/services" className="hover:text-[#D4AF37]">Services</Link><ChevronRight size={13}/><span className="text-[#D4AF37]">{page.title}</span></div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">OUR DENTAL SERVICES</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-white sm:text-5xl">{page.intro}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">{page.body}</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link to="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-3.5 text-sm font-bold text-[#123B66] transition hover:bg-white">Enquire about an appointment <ArrowRight size={17}/></Link><a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-5 py-3.5 text-sm font-bold text-white transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#123B66]"><Phone size={16}/> Call the practice</a></div>
        </div>
      </section>
    ) : (
      <section className="bg-cream py-16 sm:py-20"><div className="container-shell">
        <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-slate-500"><Link to="/" className="hover:text-teal">Home</Link><ChevronRight size={13}/><span className="text-teal">{page.title}</span></div>
        <p className="eyebrow">OXFORD DENTAL CENTRE</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-forest sm:text-5xl">{page.intro}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{page.body}</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link to="/contact-us" className="btn-primary">Enquire about an appointment <ArrowRight size={17}/></Link><a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="btn-secondary"><Phone size={16}/> Call the practice</a></div>
      </div></section>
    )}
    <section className="section-pad"><div className="container-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
      <aside className="space-y-6"><div className="rounded-2xl bg-mint p-7"><p className="eyebrow">CONTACT DETAILS</p><h2 className="mt-3 font-display text-2xl text-forest">Oxford Dental Centre</h2><p className="mt-3 text-sm leading-7 text-slate-600">{practice.address}</p><a className="mt-4 block font-bold text-teal" href={`tel:${practice.phone.replaceAll(' ', '')}`}>{practice.phone}</a><a className="mt-2 block text-sm text-teal" href={`mailto:${practice.email}`}>{practice.email}</a></div>
      {currentService && <div className="rounded-2xl border border-slate-200 p-6"><h2 className="font-display text-xl text-forest">Explore other services</h2><div className="mt-3 grid gap-2">{services.filter(s => s.path !== pathname).slice(0, 7).map(s => <Link key={s.path} to={s.path} className="text-sm text-slate-600 hover:text-teal">{s.title} <span aria-hidden="true">→</span></Link>)}<Link to="/services" className="mt-2 text-sm font-bold text-teal">View all services</Link></div></div>}
      </aside>
      <div className="space-y-10">{page.sections.map(([heading, body]) => <article key={heading} className="border-b border-slate-200 pb-8 last:border-0"><h2 className="font-display text-2xl text-forest">{heading}</h2><p className="mt-4 leading-8 text-slate-600">{body}</p></article>)}
        {currentService && <div className="rounded-2xl bg-cream p-6 sm:p-8"><p className="text-sm leading-7 text-slate-600">This page provides general information to help you prepare for a conversation with your dentist. It is not a diagnosis or a personalised treatment recommendation. Your dentist will assess your circumstances and explain appropriate options, risks and costs.</p><Link to="/contact-us" className="mt-5 inline-flex items-center gap-2 font-bold text-teal">Contact us about this service <ArrowRight size={16}/></Link></div>}
        {pathname === '/contact-us' && <div className="overflow-hidden rounded-2xl border border-slate-200"><iframe title="Map showing Oxford Dental Centre" src="https://www.google.com/maps?q=162%20Banbury%20Road%2C%20Oxford%20OX2%207BT&output=embed" width="100%" height="340" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>}
      </div>
    </div></section>
  </>
}
