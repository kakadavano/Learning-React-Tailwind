
import './App.css'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import CompanyLogo from './components/CompanyLogo.jsx'
import PurposeSection from './components/PurposeSection.jsx'
import FeaturesSection from './components/FeaturesSection.jsx'
import ScheduleSection from './components/ScheduleSection.jsx'
import MonitorSection from './components/MonitorSection.jsx'
import PricingSection from './components/PricingSection.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import TestimonialSection from './components/TestimonialSection.jsx'
import NewsletterSection from './components/NewsletterSection.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <main className='reletive min-h-screen overflow-x-hidden'>
      <div className="absolute -top-28 -left-28 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] -z-10"></div>
      <div className='overflow-hidden'>
        <Navbar/>
        <Hero/>
        <CompanyLogo/>
        <PurposeSection/>
        <FeaturesSection/>
        <ScheduleSection/>
        <MonitorSection/>
        <PricingSection/>
        <ServicesSection/>
        <TestimonialSection/>
        <NewsletterSection/>
        <Footer/>
      </div>
      
    </main>
  )
}

export default App;