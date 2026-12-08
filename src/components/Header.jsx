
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

  const closeMenus = () => {
    setMobileOpen(false)
    setServicesOpen(false)
  }

  const phoneNumber = practice.phone.replaceAll(' ', '')

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/30 bg-[#F3EFE5]/95 shadow-sm backdrop-blur">

      {/* TOP CONTACT BAR */}
      <div className="bg-[#123B66] text-[#F3EFE5]">
        <div className="container-shell flex min-h-[36px] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 text-[11px] sm:text-xs">
          <span>Personalised dental care in Oxford</span>

          <a
            href={`tel:${phoneNumber}`}
            className="inline-flex items-center gap-2 font-semibold hover:text-[#D4AF37]"
          >
            <Phone size={13} />
            {practice.phone}
          </a>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="container-shell flex min-h-[76px] items-center justify-between gap-3 py-3 sm:min-h-[82px] sm:gap-5">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#123B66] sm:h-12 sm:w-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="h-6 w-6 sm:h-7 sm:w-7"
            >
              <path
                d="M17 17c5-5 12-2 15 1 3-3 10-6 15-1 7 7-1 17-4 25-2 5-4 9-8 9-3 0-3-7-5-7s-2 7-5 7c-4 0-6-4-8-9-3-8-11-18-4-25Z"
                fill="#D4AF37"
              />
            </svg>
          </span>

          <span className="min-w-0 leading-tight">
            <strong className="block truncate font-display text-base text-[#123B66] sm:text-xl lg:text-2xl">
              Oxford Dental Centre
            </strong>

            <small className="block text-[8px] uppercase tracking-[0.16em] text-[#B89625] sm:text-[10px] sm:tracking-[0.24em]">
              Personalised quality care
            </small>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-6"
          aria-label="Main navigation"
        >
          {nav.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `nav-link whitespace-nowrap ${isActive ? 'nav-active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}

          {/* DESKTOP SERVICES DROPDOWN */}
          <div className="relative">
            <button
              type="button"
              className="nav-link inline-flex items-center gap-1 whitespace-nowrap"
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
                className="absolute right-0 top-full z-50 mt-3 max-h-[70vh] w-72 overflow-y-auto rounded-xl border border-[#D8CDB8] bg-[#F3EFE5] p-2 shadow-xl"
              >
                <Link
                  to="/services"
                  onClick={closeMenus}
                  className="mb-1 block rounded-lg bg-[#123B66] px-3 py-2.5 text-sm font-bold text-[#D4AF37] hover:bg-[#0B2948]"
                >
                  Explore all services →
                </Link>

                {services.map(s => (
                  <Link
                    key={s.path}
                    to={s.path}
                    onClick={closeMenus}
                    className="block rounded-lg px-3 py-2 text-sm text-[#123B66] hover:bg-[#D8CDB8]"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* DESKTOP PHONE BUTTON */}
        <a
          href={`tel:${phoneNumber}`}
          className="btn-primary hidden whitespace-nowrap lg:inline-flex"
        >
          Call the practice
        </a>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMobileOpen(v => !v)
            setServicesOpen(false)
          }}
          className="ml-auto flex h-12 w-12 min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37] bg-[#D4AF37] text-[#123B66] shadow-sm transition-colors hover:bg-[#F3EFE5] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 lg:hidden"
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
          className="max-h-[75vh] overflow-y-auto border-t border-[#D8CDB8] bg-[#F3EFE5] px-4 py-4 shadow-lg lg:hidden"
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
