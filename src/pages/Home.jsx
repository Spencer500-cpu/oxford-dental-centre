import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import { gdcRegisterUrl, services, practice } from '../data'

const featuredServicePaths = new Set([
  '/dental-emergencies',
  '/general-dentistry',
  '/cosmetic-treatments',
  '/dental-implants',
])

export default function Home() {
  return <>
    <SEO title="Oxford Dental Centre | Dentist in Oxford" description="Looking for a dentist in Oxford? Oxford Dental Centre offers personalised general, restorative and cosmetic dental care. Contact the practice to enquire."/>

<section className="relative isolate min-h-[560px] overflow-hidden bg-[#102D4C] sm:min-h-[650px]">
  <div className="hero-parallax-layer absolute inset-x-0 -inset-y-[6%] -z-30">
    <picture className="block h-full w-full"><source srcSet="/images/hero-dental.webp" type="image/webp"/><img
      src="/images/hero-dental.jpg"
      alt="Modern dental clinic"
      decoding="async"
      className="hero-ken-burns h-full w-full scale-[1.02] object-cover object-center"
    /></picture>
  </div>

  <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#123B66]/90 via-[#123B66]/65 to-[#123B66]/12" />
  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#123B66]/45 via-transparent to-[#123B66]/10" />

  <div className="container-shell flex min-h-[560px] items-center py-12 sm:min-h-[650px] sm:py-16 lg:py-20">
    <div data-scroll-reveal className="relative z-10 max-w-[620px] text-white">
      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] sm:mb-5 sm:text-sm sm:tracking-[0.25em]">
        WELCOME TO OXFORD DENTAL CENTRE
      </p>

      <h1 className="max-w-[600px] font-display text-[clamp(2.25rem,10vw,3rem)] font-bold leading-[1.05] sm:text-6xl lg:text-[68px]">
        A Beautiful Smile
        <span className="block">
          Begins With <em className="font-normal text-[#D4AF37]">Exceptional Care.</em>
        </span>
      </h1>

      <p className="mt-5 max-w-[520px] text-[15px] leading-7 text-white/85 sm:mt-6 sm:text-lg sm:leading-8">
        Discover personalised dental care in a welcoming,
        comfortable environment. Our team is here to help you
        achieve and maintain a healthy, confident smile.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
        <Link
          to="/book-appointment"
          className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D4AF37] px-5 py-3.5 text-sm font-bold text-[#123B66] shadow-lg transition hover:-translate-y-0.5 hover:bg-white sm:w-auto sm:px-7 sm:py-4 sm:text-base"
        >
          Book an Appointment
          <ArrowRight size={18} />
        </Link>

        <a
          href={`tel:${practice.phone.replaceAll(' ', '')}`}
          className="inline-flex w-full items-center justify-center rounded-full border-2 border-white/80 px-5 py-3.5 text-sm font-bold text-white transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#123B66] sm:w-auto sm:px-7 sm:py-4 sm:text-base"
        >
          Call {practice.phone}
        </a>
      </div>

      <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4 sm:mt-12 sm:gap-x-8 sm:gap-y-5">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-[#D4AF37] backdrop-blur-sm">
            <ShieldCheck size={22} />
          </span>
          <div>
            <strong className="block text-sm text-white">Personalised Care</strong>
            <span className="text-xs text-white/65">Focused on your needs</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-[#D4AF37] backdrop-blur-sm">
            <HeartHandshake size={22} />
          </span>
          <div>
            <strong className="block text-sm text-white">Patient First</strong>
            <span className="text-xs text-white/65">Friendly dental care</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    <section className="section-pad"><div data-scroll-reveal className="container-shell grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="eyebrow">WELCOME TO OUR PRACTICE</p><h2 className="section-title">Confident smiles, thoughtful dentistry.</h2></div>
      <div><p className="text-base leading-8 text-slate-600">At Oxford Dental Centre, we are committed to high-quality dental care in a comfortable and welcoming environment. Our services include routine check-ups, dental implants, white fillings, teeth whitening, composite bonding and wisdom teeth extractions.</p><Link to="/about-us" className="text-link mt-5">Discover Oxford Dental Centre <ArrowRight size={16}/></Link></div>
    </div></section>
    <section className="section-pad bg-mint/60">
      <div className="container-shell">
        <div data-scroll-reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">OUR DENTAL SERVICES</p>
          <h2 className="section-title">Care for every stage of your smile</h2>
          <p className="mt-4 leading-7 text-slate-600">Explore our services and find out how we can help you make informed decisions about your dental health.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.filter(service => featuredServicePaths.has(service.path)).map(service => (
            <ServiceCard key={service.path} service={service} />
          ))}
        </div>
        <div data-scroll-reveal className="mt-8 text-center">
          <Link to="/services" className="btn-primary">
            View all {services.length} dental services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
    <section className="section-pad">
      <div data-scroll-reveal className="container-shell grid items-center gap-10 lg:grid-cols-[1fr_.85fr]">
        <div>
          <p className="eyebrow">MEET YOUR DENTAL TEAM</p>
          <h2 className="section-title">Care from a named, registered dentist.</h2>
          <p className="mt-5 leading-8 text-slate-600">
            The practice identifies Dr Leonard Bowora as its principal dentist. Read about his published qualifications and GDC registration on our practice page.
          </p>
          <Link to="/about-us" className="btn-primary mt-7">Meet Dr Bowora <ArrowRight size={17}/></Link>
        </div>
        <div className="rounded-3xl bg-cream p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-teal">PRINCIPAL DENTIST</p>
          <h3 className="mt-3 font-display text-2xl text-forest">Dr Leonard Bowora</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Dental surgeon · GDC registration number 75199</p>
          <a
            href={gdcRegisterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-bold text-teal underline underline-offset-4"
          >
            Check the GDC register
          </a>
          <p className="mt-5 border-t border-[#123B66]/10 pt-5 text-sm leading-7 text-slate-600">
            Oxford Dental Centre’s published profile says the practice has served its community since 2004.
          </p>
        </div>
      </div>
    </section>
    <section className="bg-forest py-16 text-white"><div data-scroll-reveal className="container-shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#a9d4c8]">YOUR NEXT STEP</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Talk to us about your dental care.</h2><p className="mt-3 text-white/70">Contact Oxford Dental Centre to enquire about an appointment.</p></div><Link to="/contact-us" className="btn-light">Contact the practice <ArrowRight size={17}/></Link></div></section>
    <section className="section-pad">
      <div data-scroll-reveal className="container-shell text-center">
        <p className="eyebrow">PROUDLY ASSOCIATED WITH</p>
        <ul aria-label="Professional associations" className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-8 sm:gap-x-8">
          <li>
            <img
              src="/images/association-invisalign.png"
              alt="Invisalign Provider"
              loading="lazy"
              decoding="async"
              className="interactive-logo h-16 w-[132px] object-contain sm:h-20 sm:w-44 md:w-48"
            />
          </li>
          <li>
            <img
              src="/images/association-aaid.png"
              alt="American Academy of Implant Dentistry (AAID)"
              loading="lazy"
              decoding="async"
              className="interactive-logo h-16 w-[132px] object-contain sm:h-20 sm:w-44 md:w-48"
            />
          </li>
          <li>
            <img
              src="/images/association-smilelign.png"
              alt="Smilelign"
              loading="lazy"
              decoding="async"
              className="interactive-logo h-16 w-[132px] object-contain sm:h-20 sm:w-44 md:w-48"
            />
          </li>
        </ul>
      </div>
    </section>
  </>
}