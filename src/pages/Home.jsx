import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import { services, practice } from '../data'

export default function Home() {
  return <>
    <SEO title="Oxford Dental Centre | Dentist in Oxford" description="Looking for a dentist in Oxford? Oxford Dental Centre offers personalised general, restorative and cosmetic dental care. Contact the practice to enquire."/>

<section className="relative overflow-hidden bg-white">
  <div className="container-shell grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">

    {/* LEFT SIDE - TEXT */}
    <div className="relative z-10">

      <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
        WELCOME TO OXFORD DENTAL CENTRE
      </p>

      <h1 className="max-w-xl font-display text-5xl font-bold leading-[1.12] text-[#123B66] sm:text-6xl">
        A Beautiful Smile Begins With
        <span className="text-[#D4AF37]"> Exceptional Care.</span>
      </h1>

      <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
        Discover personalised dental care in a welcoming,
        comfortable environment. Our team is here to help you
        achieve and maintain a healthy, confident smile.
      </p>

      {/* BUTTONS */}
      <div className="mt-9 flex flex-wrap gap-4">

        <Link
          to="/contact-us"
          className="inline-flex items-center gap-3 rounded-full bg-[#123B66] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#D4AF37] hover:text-[#123B66]"
        >
          Book an Appointment
          <ArrowRight size={18} />
        </Link>

        <a
          href={`tel:${practice.phone.replaceAll(' ', '')}`}
          className="inline-flex items-center rounded-full border-2 border-[#D4AF37] px-7 py-4 font-bold text-[#123B66] transition hover:bg-[#D4AF37]"
        >
          Call {practice.phone}
        </a>

      </div>

      {/* TRUST INDICATORS */}
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5">

        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#F8F2DF] text-[#D4AF37]">
            <ShieldCheck size={22} />
          </span>
          <div>
            <strong className="block text-sm text-[#123B66]">
              Personalised Care
            </strong>
            <span className="text-xs text-slate-500">
              Focused on your needs
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#F8F2DF] text-[#D4AF37]">
            <HeartHandshake size={22} />
          </span>
          <div>
            <strong className="block text-sm text-[#123B66]">
              Patient First
            </strong>
            <span className="text-xs text-slate-500">
              Friendly dental care
            </span>
          </div>
        </div>

      </div>
    </div>

    {/* RIGHT SIDE - IMAGE */}
    <div className="relative mx-auto w-full max-w-xl lg:ml-auto">

      <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border-[12px] border-[#D4AF37]/20" />

      <img
        src="/images/hero-dental.jpg"
        alt="Modern dental clinic"
        fetchPriority="high"
        className="relative z-10 h-[420px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[540px]"
      />

      <div className="absolute -bottom-5 -left-5 z-20 rounded-2xl border border-[#D4AF37]/30 bg-white p-5 shadow-xl">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#123B66] text-[#D4AF37]">
            <Sparkles size={24} />
          </span>
          <div>
            <strong className="block text-base text-[#123B66]">
              Your Smile Matters
            </strong>
            <span className="text-xs text-slate-500">
              Oxford Dental Centre
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-8 right-8 h-20 w-20 rounded-full bg-[#D4AF37]/10" />

    </div>

  </div>
</section>

    <section className="section-pad"><div className="container-shell grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="eyebrow">WELCOME TO OUR PRACTICE</p><h2 className="section-title">Confident smiles, thoughtful dentistry.</h2></div>
      <div><p className="text-base leading-8 text-slate-600">At Oxford Dental Centre, we are committed to high-quality dental care in a comfortable and welcoming environment. Our services include routine check-ups, dental implants, white fillings, teeth whitening, composite bonding and wisdom teeth extractions.</p><Link to="/about-us" className="text-link mt-5">Discover Oxford Dental Centre <ArrowRight size={16}/></Link></div>
    </div></section>
    <section className="section-pad bg-mint/60"><div className="container-shell"><div className="mx-auto max-w-2xl text-center"><p className="eyebrow">OUR DENTAL SERVICES</p><h2 className="section-title">Care for every stage of your smile</h2><p className="mt-4 leading-7 text-slate-600">Explore our services and find out how we can help you make informed decisions about your dental health.</p></div><div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map(s => <ServiceCard key={s.path} service={s}/>)}</div></div></section>
    <section className="section-pad"><div className="container-shell grid items-center gap-12 lg:grid-cols-2"><img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85" alt="Dental professional speaking with a patient" loading="lazy" className="h-[360px] w-full rounded-3xl object-cover"/><div><p className="eyebrow">A PERSONAL APPROACH</p><h2 className="section-title">Get to know your dental team</h2><p className="mt-5 leading-8 text-slate-600">We believe good dental care begins with listening. Our team aims to explain your options clearly and help you feel comfortable throughout your care.</p><Link to="/about-us" className="btn-primary mt-7">About the practice <ArrowRight size={17}/></Link></div></div></section>
    <section className="bg-forest py-16 text-white"><div className="container-shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#a9d4c8]">YOUR NEXT STEP</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Talk to us about your dental care.</h2><p className="mt-3 text-white/70">Contact Oxford Dental Centre to enquire about an appointment.</p></div><Link to="/contact-us" className="btn-light">Contact the practice <ArrowRight size={17}/></Link></div></section>
    <section className="section-pad"><div className="container-shell text-center"><p className="eyebrow">PROUDLY ASSOCIATED WITH</p><div className="mt-8 flex flex-wrap items-center justify-center gap-12 text-xl font-bold tracking-wide text-slate-400"><span>AAID</span><span className="font-display italic">Smilelign</span></div></div></section>
  </>
}