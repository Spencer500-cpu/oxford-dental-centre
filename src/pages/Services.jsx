import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import { practice, services } from '../data'

export default function Services() {
  return <>
    <SEO title="Dental Services in Oxford | Oxford Dental Centre" description="Explore dental services at Oxford Dental Centre in Oxford, including general dentistry, cosmetic treatments, dentures, crowns, bridges, root canal treatment and dental implants." path="/services"/>
    <section className="bg-cream py-12 sm:py-20">
      <div data-scroll-reveal className="container-shell">
        <p className="eyebrow">OXFORD DENTAL CENTRE · OUR SERVICES</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-forest sm:text-5xl">Complete dental care for every smile</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Explore the dental services listed by Oxford Dental Centre. Each patient's needs are different, so a consultation is the best way to discuss your concerns, suitable options and costs.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link to="/book-appointment" className="btn-primary w-full sm:w-auto">Enquire about an appointment <ArrowRight size={17}/></Link>
          <a href={`tel:${practice.phone.replaceAll(' ', '')}`} className="btn-secondary w-full sm:w-auto"><Phone size={16}/> Call the practice</a>
        </div>
      </div>
    </section>
    <section className="section-pad">
      <div className="container-shell">
        <div data-scroll-reveal className="mx-auto max-w-2xl text-center"><p className="eyebrow">HOW WE MAY HELP</p><h2 className="section-title">Explore our dental services</h2><p className="mt-4 leading-7 text-slate-600">Choose a service to read an introduction, understand common considerations and prepare questions for your dental appointment.</p></div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map(service => <ServiceCard key={service.path} service={service}/>)}</div>
      </div>
    </section>
    <section className="bg-mint/60 py-16">
      <div data-scroll-reveal className="container-shell grid items-center gap-7 md:grid-cols-[1fr_auto]">
        <div><p className="eyebrow">PERSONALISED CARE</p><h2 className="mt-3 font-display text-3xl text-forest">Not sure which service you need?</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">Tell the practice what is concerning you. The dental team can advise on arranging an assessment and explain the next steps.</p></div>
        <Link to="/contact-us" className="btn-primary">Contact the practice <ArrowRight size={17}/></Link>
      </div>
    </section>
  </>
}
