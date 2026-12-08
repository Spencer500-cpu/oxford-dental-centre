import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ContentPage from './pages/ContentPage'
import Services from './pages/Services'
import BookAppointment from './pages/BookAppointment'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    })
  }, [pathname])

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(element => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' })

    revealElements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])

  return <div className="min-h-screen bg-white">
    <Header/>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <main id="main-content" tabIndex="-1"><Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/book-appointment" element={<BookAppointment/>}/>
      <Route path="*" element={<ContentPage/>}/>
    </Routes></main>
    <Footer/>
  </div>
}