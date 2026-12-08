import { useState } from 'react'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import SEO from '../components/SEO'
import { practice, services } from '../data'

const inputClassName = 'mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#123B66] outline-none transition placeholder:text-slate-400 focus:border-[#123B66] focus:ring-2 focus:ring-[#123B66]/15'

function getLocalDate() {
  const now = new Date()
  const localNow = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localNow.toISOString().slice(0, 10)
}

export default function BookAppointment() {
  const [mailtoHref, setMailtoHref] = useState('')
  const phoneNumber = practice.phone.replaceAll(' ', '')
  const today = getLocalDate()

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const phone = formData.get('phone')
    const email = formData.get('email') || 'Not provided'
    const patientType = formData.get('patientType')
    const service = formData.get('service')
    const preferredDate = formData.get('preferredDate') || 'Flexible'
    const preferredTime = formData.get('preferredTime')
    const note = formData.get('note') || 'None'

    const subject = `Appointment request from ${name}`
    const body = [
      'Appointment request (not yet confirmed)',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Patient: ${patientType}`,
      `Service: ${service}`,
      `Preferred date: ${preferredDate}`,
      `Preferred time: ${preferredTime}`,
      `Additional note: ${note}`,
    ].join('\n')
    const href = `mailto:${practice.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setMailtoHref(href)
    window.location.href = href
  }

  return (
    <>
      <SEO
        title="Request an Appointment | Oxford Dental Centre"
        description="Send Oxford Dental Centre an appointment request and preferred times. The practice will contact you to confirm availability."
        path="/book-appointment"
        robots="noindex,follow"
      />
      <section className="bg-cream py-12 sm:py-16">
        <div className="container-shell">
          <div data-scroll-reveal className="mx-auto max-w-3xl">
            <p className="eyebrow">OXFORD DENTAL CENTRE</p>
            <h1 className="mt-3 font-display text-3xl leading-tight text-forest sm:text-5xl">
              Request an appointment
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Call the practice to arrange an appointment, or send an appointment request by email and the team will contact you to discuss availability.
            </p>

            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#D4AF37]/40 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="font-display text-xl text-forest">Need to arrange a visit?</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">Calling is the most direct way to discuss appointment availability.</p>
              </div>
              <a href={`tel:${phoneNumber}`} className="btn-primary min-h-12 shrink-0">
                <Phone size={17} />
                Call {practice.phone}
              </a>
            </div>

            <div className="mt-7 grid gap-3 rounded-2xl border border-[#D4AF37]/40 bg-white p-5 sm:grid-cols-2 sm:p-6">
              <p className="text-sm leading-6 text-slate-600">
                <strong className="text-[#123B66]">Please note:</strong> this is a request, not a confirmed booking. The website prepares an email; review it and press Send in your email app.
              </p>
              <p className="text-sm leading-6 text-slate-600">
                Please do not include detailed medical or other sensitive information. For urgent concerns, call <a href={`tel:${phoneNumber}`} className="font-semibold text-[#123B66] underline">{practice.phone}</a> during practice hours or <a href={`tel:${practice.emergencyPhone.replaceAll(' ', '')}`} className="font-semibold text-[#123B66] underline">{practice.emergencyPhone}</a> for out-of-hours guidance.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl bg-white p-5 shadow-soft sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-bold text-[#123B66]">Your name *</label>
                  <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} className={inputClassName} />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-bold text-[#123B66]">Phone number *</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} className={inputClassName} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="text-sm font-bold text-[#123B66]">Email address (optional)</label>
                  <input id="email" name="email" type="email" autoComplete="email" maxLength={254} className={inputClassName} />
                </div>
                <div>
                  <label htmlFor="patientType" className="text-sm font-bold text-[#123B66]">Are you a current patient? *</label>
                  <select id="patientType" name="patientType" required defaultValue="" className={inputClassName}>
                    <option value="" disabled>Select one</option>
                    <option>New patient</option>
                    <option>Existing patient</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="service" className="text-sm font-bold text-[#123B66]">What would you like an appointment for? *</label>
                <select id="service" name="service" required defaultValue="" className={inputClassName}>
                  <option value="" disabled>Select a service</option>
                  {services.map(service => <option key={service.path}>{service.title}</option>)}
                  <option>Not sure - I would like advice</option>
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="preferredDate" className="text-sm font-bold text-[#123B66]">Preferred date (optional)</label>
                  <input id="preferredDate" name="preferredDate" type="date" min={today} className={inputClassName} />
                </div>
                <div>
                  <label htmlFor="preferredTime" className="text-sm font-bold text-[#123B66]">Preferred time *</label>
                  <select id="preferredTime" name="preferredTime" required defaultValue="" className={inputClassName}>
                    <option value="" disabled>Select a time</option>
                    <option>Morning (09:00–12:00)</option>
                    <option>Afternoon (12:00–17:00)</option>
                    <option>Any time</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="note" className="text-sm font-bold text-[#123B66]">Anything else? (optional)</label>
                <textarea
                  id="note"
                  name="note"
                  rows="4"
                  maxLength={500}
                  placeholder="Keep this brief; please do not include medical or sensitive details."
                  className={`${inputClassName} min-h-28 resize-y`}
                />
              </div>

              <button type="submit" className="btn-primary min-h-12 w-full sm:w-auto">
                Open appointment request email
                <ArrowRight size={17} />
              </button>

              <p className="text-xs leading-5 text-slate-500">
                Your details are not stored by this website. The form prepares an email to {practice.email}; you must send it from your email app.
              </p>

              {mailtoHref && (
                <p role="status" className="rounded-xl bg-mint p-4 text-sm leading-6 text-[#123B66]">
                  If your email app did not open, <a href={mailtoHref} className="font-bold underline">tap here to open the prepared email</a>, or call <a href={`tel:${phoneNumber}`} className="font-bold underline">{practice.phone}</a>.
                </p>
              )}
            </form>

            <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
              <a href={`mailto:${practice.email}`} className="inline-flex items-center gap-2 font-semibold text-teal">
                <Mail size={17} />
                {practice.email}
              </a>
              <a href={`tel:${phoneNumber}`} className="inline-flex items-center gap-2 font-semibold text-teal">
                <Phone size={17} />
                {practice.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
