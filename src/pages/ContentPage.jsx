import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Phone, ChevronLeft, ChevronRight } from 'lucide-react'
import SEO from '../components/SEO'
import { directionsUrl, gdcRegisterUrl, pageContent, practice, services } from '../data'

export default function ContentPage() {
  const { pathname } = useLocation()
  const page = pageContent[pathname]
  if (!page) {
    return <>
      <SEO
        title="Page not found | Oxford Dental Centre"
        description="The page you are looking for could not be found. Visit Oxford Dental Centre to explore dental services and contact details."
        path={pathname}
        robots="noindex,follow"
      />
      <section className="bg-cream py-16 sm:py-24">
        <div className="container-shell">
          <p className="eyebrow">404 - PAGE NOT FOUND</p>
          <h1 className="mt-4 font-display text-3xl text-forest sm:text-5xl">We couldn’t find that page</h1>
          <p className="mt-4 max-w-2xl leading-7 text-slate-600">The address may have changed or the page may no longer be available.</p>
          <Link to="/" className="btn-primary mt-7">Return to the homepage <ArrowRight size={17}/></Link>
        </div>
      </section>
    </>
  }

  const currentService = services.find(service => service.path === pathname)
  const currentServiceIndex = services.findIndex(service => service.path === pathname)
  const previousService = currentServiceIndex > 0 ? services[currentServiceIndex - 1] : null
  const nextService = currentServiceIndex >= 0 && currentServiceIndex < services.length - 1
    ? services[currentServiceIndex + 1]
    : null
  const description = currentService
    ? `${currentService.desc} Contact Oxford Dental Centre in Oxford to discuss your options.`
    : page.description
  const faqItems = pathname === '/faqs' ? page.sections : undefined
  return <>
    <SEO title={`${page.title} | Oxford Dental Centre`} description={description} path={pathname} faqItems={faqItems}/>
    {currentService ? (
      <section className="photo-frame relative isolate min-h-[360px] overflow-hidden bg-[#123B66] sm:min-h-[420px]">
        <picture className="absolute inset-0 -z-20 h-full w-full"><source srcSet={currentService.image.replace(/\.jpe?g$/i, '.webp')} type="image/webp"/><img
          src={currentService.image}
          alt={`${currentService.title} at Oxford Dental Centre`}
          className="photo-interactive absolute inset-0 h-full w-full object-cover"
        /></picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#123B66]/95 via-[#123B66]/82 to-[#123B66]/20" />
        <div data-scroll-reveal className="container-shell relative py-12 sm:py-20">
          <div className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-white/75 sm:text-xs"><Link to="/" className="hover:text-[#D4AF37]">Home</Link><ChevronRight size={13}/><Link to="/services" className="hover:text-[#D4AF37]">Services</Link><ChevronRight size={13}/><span className="break-words text-[#D4AF37]">{page.title}</span></div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">OUR DENTAL SERVICES</p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-white sm:text-5xl">{page.intro}</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/85 sm:mt-5 sm:text-lg sm:leading-8">{page.body}</p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row"><Link to="/book-appointment" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-3.5 text-sm font-bold text-[#123B66] transition hover:bg-white sm:w-auto">Enquire about an appointment <ArrowRight size={17}/></Link><a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/80 px-5 py-3.5 text-sm font-bold text-white transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#123B66] sm:w-auto"><Phone size={16}/> Call the practice</a></div>
        </div>
      </section>
    ) : (
      <section className="bg-cream py-12 sm:py-20"><div data-scroll-reveal className="container-shell">
        <div className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-slate-500 sm:text-xs"><Link to="/" className="hover:text-teal">Home</Link><ChevronRight size={13}/><span className="break-words text-teal">{page.title}</span></div>
        <p className="eyebrow">OXFORD DENTAL CENTRE</p>
        <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-forest sm:text-5xl">{page.intro}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{page.body}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row"><Link to="/book-appointment" className="btn-primary w-full sm:w-auto">Enquire about an appointment <ArrowRight size={17}/></Link><a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="btn-secondary w-full sm:w-auto"><Phone size={16}/> Call the practice</a></div>
      </div></section>
    )}
    <section className="section-pad"><div className="container-shell grid gap-8 sm:gap-12 lg:grid-cols-[.7fr_1.3fr]">
      <aside data-scroll-reveal className="space-y-6"><div className="rounded-2xl bg-mint p-5 sm:p-7"><p className="eyebrow">CONTACT DETAILS</p><h2 className="mt-3 font-display text-2xl text-forest">Oxford Dental Centre</h2><p className="mt-3 break-words text-sm leading-7 text-slate-600">{practice.address}</p><a className="mt-3 inline-block font-bold text-teal underline" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a><p className="mt-4 text-sm leading-6 text-slate-600"><strong className="text-[#123B66]">Hours</strong><br/>{practice.openingHours}<br/>{practice.weekendHours}</p><a className="mt-4 block font-bold text-teal" href={`tel:${practice.phone.replaceAll(' ', '')}`}>{practice.phone}</a><a className="mt-2 block break-all text-sm text-teal" href={`mailto:${practice.email}`}>{practice.email}</a></div>
      {currentService && <div className="rounded-2xl border border-slate-200 p-6"><h2 className="font-display text-xl text-forest">Explore other services</h2><div className="mt-3 grid gap-2">{services.filter(s => s.path !== pathname).slice(0, 7).map(s => <Link key={s.path} to={s.path} className="text-sm text-slate-600 hover:text-teal">{s.title} <span aria-hidden="true">→</span></Link>)}<Link to="/services" className="mt-2 text-sm font-bold text-teal">View all services</Link></div></div>}
      </aside>
      <div className="space-y-8 sm:space-y-10">{page.sections.map(([heading, body]) => <article data-scroll-reveal key={heading} className="border-b border-slate-200 pb-8 last:border-0"><h2 className="font-display text-2xl text-forest">{heading}</h2><p className="mt-4 leading-7 text-slate-600 sm:leading-8">{body}</p>{pathname === '/about-us' && heading === 'Meet the principal dentist' && <a href={gdcRegisterUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-bold text-teal underline underline-offset-4">Search the GDC register</a>}</article>)}
        {currentService && <div className="rounded-2xl bg-cream p-6 sm:p-8"><p className="text-sm leading-7 text-slate-600">This page provides general information to help you prepare for a conversation with your dentist. It is not a diagnosis or a personalised treatment recommendation. Your dentist will assess your circumstances and explain appropriate options, risks and costs.</p><Link to="/book-appointment" className="mt-5 inline-flex items-center gap-2 font-bold text-teal">Request an appointment <ArrowRight size={16}/></Link></div>}
        {currentService && <nav data-scroll-reveal aria-label="Browse dental services" className="grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
          {previousService ? (
            <Link to={previousService.path} className="group flex min-h-20 items-center gap-3 rounded-2xl border border-slate-200 px-4 py-4 transition hover:-translate-y-0.5 hover:border-[#D4AF37] hover:shadow-md sm:px-6">
              <ChevronLeft size={20} className="shrink-0 text-teal transition-transform group-hover:-translate-x-1"/>
              <span><span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Previous service</span><span className="mt-1 block font-bold text-forest">{previousService.title}</span></span>
            </Link>
          ) : <span aria-hidden="true" />}
          {nextService && (
            <Link to={nextService.path} className="group flex min-h-20 items-center justify-end gap-3 rounded-2xl border border-slate-200 px-4 py-4 text-right transition hover:-translate-y-0.5 hover:border-[#D4AF37] hover:shadow-md sm:px-6">
              <span><span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Next service</span><span className="mt-1 block font-bold text-forest">{nextService.title}</span></span>
              <ChevronRight size={20} className="shrink-0 text-teal transition-transform group-hover:translate-x-1"/>
            </Link>
          )}
        </nav>}
        {pathname === '/contact-us' && <div className="overflow-hidden rounded-2xl border border-slate-200"><iframe title="Map showing Oxford Dental Centre" src="https://www.google.com/maps?q=162%20Banbury%20Road%2C%20Oxford%20OX2%207BT&output=embed" width="100%" height="340" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>}
      </div>
    </div></section>
  </>
}
