import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import { services, practice } from '../data'

export default function Home() {
  const servicesTrackRef = useRef(null)

  const scrollServices = (direction) => {
    const track = servicesTrackRef.current
    const firstCard = track?.querySelector('article')
    if (!track || !firstCard) return

    const cardWidth = firstCard.getBoundingClientRect().width
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    track.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' })
  }

  return <>
    <SEO title="Oxford Dental Centre | Dentist in Oxford" description="Looking for a dentist in Oxford? Oxford Dental Centre offers personalised general, restorative and cosmetic dental care. Contact the practice to enquire."/>

<section className="relative isolate min-h-[560px] overflow-hidden bg-[#102D4C] sm:min-h-[650px]">
  <img
    src="/images/hero-dental.jpg"
    alt="Modern dental clinic"
    className="absolute inset-0 -z-30 h-full w-full scale-[1.03] object-cover object-center blur-[1.5px]"
  />

  <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#123B66]/95 via-[#123B66]/78 to-[#123B66]/18" />
  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#123B66]/55 via-transparent to-[#123B66]/10" />

  <div className="container-shell flex min-h-[560px] items-center py-12 sm:min-h-[650px] sm:py-16 lg:py-20">
    <div className="relative z-10 max-w-[620px] text-white">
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

    <section className="section-pad"><div className="container-shell grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="eyebrow">WELCOME TO OUR PRACTICE</p><h2 className="section-title">Confident smiles, thoughtful dentistry.</h2></div>
      <div><p className="text-base leading-8 text-slate-600">At Oxford Dental Centre, we are committed to high-quality dental care in a comfortable and welcoming environment. Our services include routine check-ups, dental implants, white fillings, teeth whitening, composite bonding and wisdom teeth extractions.</p><Link to="/about-us" className="text-link mt-5">Discover Oxford Dental Centre <ArrowRight size={16}/></Link></div>
    </div></section>
    <section className="section-pad overflow-hidden bg-mint/60">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">OUR DENTAL SERVICES</p>
          <h2 className="section-title">Care for every stage of your smile</h2>
          <p className="mt-4 leading-7 text-slate-600">Explore our services and find out how we can help you make informed decisions about your dental health.</p>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-xs font-medium text-slate-500 sm:text-sm">Swipe or use the arrows to explore</p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => scrollServices(-1)}
              aria-label="Previous dental services"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#123B66]/20 bg-white text-[#123B66] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123B66]"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollServices(1)}
              aria-label="Next dental services"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#123B66]/20 bg-white text-[#123B66] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123B66]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          id="home-services-carousel"
          ref={servicesTrackRef}
          role="region"
          aria-label="Dental services carousel"
          tabIndex={0}
          className="mt-5 grid auto-cols-[88%] grid-flow-col gap-5 overflow-x-auto overscroll-x-contain pb-5 snap-x snap-mandatory scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123B66] sm:auto-cols-[48%] lg:auto-cols-[32%]"
        >
          {services.map(service => (
            <div key={service.path} className="snap-start">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        <div className="mt-5 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-teal transition-colors hover:text-[#123B66]">
            View all dental services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
    <section className="section-pad"><div className="container-shell grid items-center gap-12 lg:grid-cols-2"><img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85" alt="Dental professional speaking with a patient" loading="lazy" className="h-[360px] w-full rounded-3xl object-cover"/><div><p className="eyebrow">A PERSONAL APPROACH</p><h2 className="section-title">Get to know your dental team</h2><p className="mt-5 leading-8 text-slate-600">We believe good dental care begins with listening. Our team aims to explain your options clearly and help you feel comfortable throughout your care.</p><Link to="/about-us" className="btn-primary mt-7">About the practice <ArrowRight size={17}/></Link></div></div></section>
    <section className="bg-forest py-16 text-white"><div className="container-shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#a9d4c8]">YOUR NEXT STEP</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Talk to us about your dental care.</h2><p className="mt-3 text-white/70">Contact Oxford Dental Centre to enquire about an appointment.</p></div><Link to="/contact-us" className="btn-light">Contact the practice <ArrowRight size={17}/></Link></div></section>
    <section className="section-pad"><div className="container-shell text-center"><p className="eyebrow">PROUDLY ASSOCIATED WITH</p><div className="mt-8 flex flex-wrap items-center justify-center gap-12 text-xl font-bold tracking-wide text-slate-400"><span>AAID</span><span className="font-display italic">Smilelign</span></div></div></section>
  </>
}