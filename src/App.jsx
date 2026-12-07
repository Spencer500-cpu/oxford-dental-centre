import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ContentPage from './pages/ContentPage'
import Services from './pages/Services'
import BookAppointment from './pages/BookAppointment'

export default function App() {
  return <div className="min-h-screen bg-white">
    <Header/>
    <main><Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/book-appointment" element={<BookAppointment/>}/>
      <Route path="*" element={<ContentPage/>}/>
    </Routes></main>
    <Footer/>
  </div>
}