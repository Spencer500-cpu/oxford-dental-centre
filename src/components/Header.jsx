
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { practice, services } from '../data'

const nav = [
  ['Home', '/'],
  ['About Us', '/about-us'],
  ['Fees & Finance', '/fees-and-finance'],
  ['FAQs', '/faqs'],
  ['Contact Us', '/contact-us'],
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)
  const headerRef = useRef(null)

  const closeMenus = () => {
    setMobileOpen(false)
    setServicesOpen(false)
  }

  const phoneNumber = practice.phone.replaceAll(' ', '')

  useEffect(() => {
    let previousScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (Math.abs(currentScrollY - previousScrollY) < 8) return

      if (mobileOpen) {
        previousScrollY = currentScrollY
        return
      }

      const shouldHide = currentScrollY > 80 && currentScrollY > previousScrollY
      setHeaderHidden(shouldHide)
      if (shouldHide) {
        setServicesOpen(false)
      }
      previousScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [mobileOpen])

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setServicesOpen(false)
        setMobileOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        setMobileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#123B66]/10 bg-[#F7F3EA]/95 backdrop-blur-xl"
    >
      {/* MAIN HEADER */}
      <div
        className="container-shell flex min-h-[78px] items-center justify-between gap-4 py-3 sm:min-h-[86px]"
      >
        <div
          data-hidden={headerHidden}
          inert={headerHidden ? '' : undefined}
          className="site-header-content flex min-w-0 flex-1 items-center justify-between gap-4"
        >

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center"
        >
          <img
            src="/images/oxford-dental-centre-logo.svg"
            alt="Oxford Dental Centre — Personal care. Healthy smiles."
            width="400"
            height="82"
            className="h-12 w-[220px] object-contain sm:h-[54px] sm:w-[260px] lg:h-[58px] lg:w-[280px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="hidden items-center gap-7 lg:flex xl:gap-9"
          aria-label="Main navigation"
        >
          {nav.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative py-3 text-[13px] font-semibold transition-colors ${
                  isActive ? 'text-[#123B66]' : 'text-[#123B66]/75 hover:text-[#123B66]'
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          {/* DESKTOP SERVICES DROPDOWN */}
          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 py-3 text-[13px] font-semibold text-[#123B66]/75 transition-colors hover:text-[#123B66]"
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-menu"
              onClick={() => setServicesOpen(v => !v)}
            >
              Services
              <ChevronDown
                size={15}
                className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {servicesOpen && (
              <div
                id="desktop-services-menu"
                className="absolute right-0 top-full z-50 mt-4 max-h-[70vh] w-80 overflow-y-auto rounded-2xl border border-[#D8CDB8] bg-white p-2 shadow-[0_24px_60px_rgba(18,59,102,0.16)]"
              >
                <Link
                  to="/services"
                  onClick={closeMenus}
                  className="mb-1 flex items-center justify-between rounded-xl bg-[#123B66] px-4 py-3 text-sm font-bold text-[#D4AF37] hover:bg-[#0B2948]"
                >
                  <span>Explore all services</span>
                  <span aria-hidden="true">→</span>
                </Link>

                {services.map(s => (
                  <Link
                    key={s.path}
                    to={s.path}
                    onClick={closeMenus}
                    className="block rounded-lg px-4 py-2.5 text-sm text-[#123B66] transition-colors hover:bg-[#F3EFE5] hover:text-[#B89625]"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* DESKTOP PHONE BUTTON */}
        <Link
          to="/book-appointment"
          onClick={closeMenus}
          className="hidden min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#123B66] px-6 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#D4AF37] hover:text-[#123B66] lg:inline-flex"
        >
          <span>Book an appointment</span>
          <span aria-hidden="true">↗</span>
        </Link>
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            const willOpen = !mobileOpen
            setMobileOpen(willOpen)
            if (willOpen) setHeaderHidden(false)
            setServicesOpen(false)
          }}
          className="ml-auto flex h-12 w-12 min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full border border-[#123B66]/10 bg-[#123B66] text-white shadow-md transition-colors hover:bg-[#D4AF37] hover:text-[#123B66] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 lg:hidden"
        >
          {mobileOpen ? (
            <X size={27} strokeWidth={2.5} />
          ) : (
            <Menu size={27} strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="max-h-[75vh] overflow-y-auto border-t border-[#D8CDB8] bg-[#FBFAF7] px-4 py-5 shadow-[0_20px_40px_rgba(18,59,102,0.12)] lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="container-shell grid gap-1">

            {nav.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#123B66] text-[#D4AF37]'
                      : 'text-[#123B66] hover:bg-[#D8CDB8]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            {/* MOBILE SERVICES DROPDOWN */}
            <button
              type="button"
              onClick={() => setServicesOpen(v => !v)}
              aria-expanded={servicesOpen}
              className="flex items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-semibold text-[#123B66] hover:bg-[#D8CDB8]"
            >
              Services

              <ChevronDown
                size={18}
                className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {servicesOpen && (
              <div className="ml-3 grid border-l-2 border-[#D4AF37] pl-3">

                <Link
                  to="/services"
                  onClick={closeMenus}
                  className="rounded-lg px-3 py-3 text-sm font-bold text-[#B89625] hover:bg-[#D8CDB8]"
                >
                  Explore all services →
                </Link>

                {services.map(s => (
                  <Link
                    key={s.path}
                    to={s.path}
                    onClick={closeMenus}
                    className="rounded-lg px-3 py-3 text-sm text-[#123B66] hover:bg-[#D8CDB8]"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/book-appointment"
              onClick={closeMenus}
              className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#123B66] transition-colors hover:bg-[#123B66] hover:text-white"
            >
              Book an appointment
            </Link>

            {/* MOBILE CALL BUTTON */}
            <a
              href={`tel:${phoneNumber}`}
              className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#123B66] px-5 py-3 text-sm font-bold text-[#F3EFE5] transition-colors hover:bg-[#D4AF37] hover:text-[#123B66]"
            >
              <Phone size={17} />
              Call the practice
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
