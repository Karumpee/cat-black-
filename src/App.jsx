import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import DoctorsSection from './sections/DoctorsSection'
import StemCellSection from './sections/StemCellSection'
import ScreeningSection from './sections/ScreeningSection'
import TestimonialsSection from './sections/TestimonialsSection'
import BookingSection from './sections/BookingSection'
import ArticlesSection from './sections/ArticlesSection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  return (
    <div className="min-h-screen bg-white dark:bg-[#1A1A17] font-kanit transition-colors duration-500">
      <Navbar onBook={() => setBookingOpen(true)} />
      <HeroSection onBook={() => setBookingOpen(true)} />
      <AboutSection />
      <ServicesSection />
      <DoctorsSection />
      <StemCellSection />
      <ScreeningSection />
      <TestimonialsSection />
      <BookingSection onBook={() => setBookingOpen(true)} />
      <ArticlesSection />
      <ContactSection />
      <Footer />
      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </div>
  )
}
